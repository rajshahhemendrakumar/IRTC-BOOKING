from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.contrib.auth import login as auth_login, logout as auth_logout
from django.http import JsonResponse
from django.views.decorators.http import require_POST
from decimal import Decimal, InvalidOperation
from math import radians, sin, cos, atan2, sqrt
from django.utils import timezone
import json
import time
import re
from difflib import SequenceMatcher
from .models import Restaurant, MenuItem, TableBooking, Order, OrderItem, PromoCode


AHMEDABAD_DEFAULT = {"lat": 23.0225, "lng": 72.5714}
DELIVERY_PARTNERS = ["Ravi Sharma", "Anita Patel", "Kabir Singh", "Nisha Verma"]


def _haversine_km(point_a, point_b):
    earth_radius_km = 6371.0
    dlat = radians(point_b["lat"] - point_a["lat"])
    dlng = radians(point_b["lng"] - point_a["lng"])
    lat1 = radians(point_a["lat"])
    lat2 = radians(point_b["lat"])

    h = sin(dlat / 2) ** 2 + cos(lat1) * cos(lat2) * (sin(dlng / 2) ** 2)
    return earth_radius_km * (2 * atan2(sqrt(h), sqrt(1 - h)))


def _build_tracking_map_context():
    restaurant = {"lat": 23.0300, "lng": 72.5800, "name": "Spice Garden"}
    destination = {"lat": AHMEDABAD_DEFAULT["lat"], "lng": AHMEDABAD_DEFAULT["lng"], "name": "Ahmedabad"}
    return {
        "default_center": AHMEDABAD_DEFAULT,
        "restaurant": restaurant,
        "destination": destination,
    }


def _default_delivery_partner(order):
    if not order:
        return DELIVERY_PARTNERS[0]
    return DELIVERY_PARTNERS[(order.id - 1) % len(DELIVERY_PARTNERS)]


def _default_receiving_partner(user):
    full_name = (user.get_full_name() or "").strip()
    if full_name:
        return full_name
    username = (user.username or "").strip()
    return username or "Customer"


def _serialize_order(order):
    items = []
    for item in order.items.select_related("menu_item").all():
        items.append(
            {
                "name": item.menu_item.name,
                "quantity": item.quantity,
                "price": float(item.menu_item.price),
            }
        )

    return {
        "id": f"ORD-{order.id}",
        "order_pk": order.id,
        "restaurantName": order.restaurant.name,
        "date": order.created_at.date().isoformat(),
        "items": items,
        "subtotal": float(order.subtotal_amount()),
        "delivery": 0.0,
        "tax": 0.0,
        "total": float(order.total_after_all_discounts()),
        "status": order.status,
        "deliveryType": "delivery",
        "deliveryAddress": f"{order.restaurant.location}, Ahmedabad",
        "destinationLabel": f"{order.restaurant.location}, Ahmedabad",
        "deliveryPartner": _default_delivery_partner(order),
        "receivingPartner": _default_receiving_partner(order.user),
    }


def _parse_order_pk(order_id_raw):
    value = (order_id_raw or "").strip()
    if not value:
        return None
    if value.isdigit():
        return int(value)
    if value.upper().startswith("ORD-"):
        tail = value.split("-")[-1]
        if tail.isdigit():
            return int(tail)
    return None


def _extract_quantity_from_text(text):
    number_match = re.search(r"\b(\d{1,2})\b", text)
    if number_match:
        return max(1, int(number_match.group(1)))

    words_to_numbers = {
        "one": 1,
        "two": 2,
        "three": 3,
        "four": 4,
        "five": 5,
        "six": 6,
        "seven": 7,
        "eight": 8,
        "nine": 9,
        "ten": 10,
    }
    for word, value in words_to_numbers.items():
        if re.search(rf"\b{word}\b", text):
            return value
    return 1


def _voice_menu_candidates():
    static_candidates = [
        {"id": 101, "name": "Bruschetta Italiana"},
        {"id": 102, "name": "Calamari Fritti"},
        {"id": 201, "name": "Black Truffle Pasta"},
        {"id": 202, "name": "Spaghetti Carbonara"},
        {"id": 301, "name": "Wood-fired Margherita"},
        {"id": 401, "name": "Grilled Salmon"},
        {"id": 501, "name": "Tiramisu Classico"},
        {"id": 601, "name": "Italian Sangria"},
    ]

    db_candidates = [
        {"id": item.id, "name": item.name}
        for item in MenuItem.objects.filter(is_available=True).only("id", "name")
    ]
    return db_candidates if db_candidates else static_candidates


def _best_voice_match(command_text, candidates):
    best_candidate = None
    best_score = 0.0

    for candidate in candidates:
        name = (candidate.get("name") or "").lower()
        ratio = SequenceMatcher(None, command_text, name).ratio()

        name_tokens = set(name.split())
        text_tokens = set(command_text.split())
        overlap = len(name_tokens & text_tokens) / max(1, len(name_tokens))

        score = (ratio * 0.65) + (overlap * 0.35)
        if score > best_score:
            best_score = score
            best_candidate = candidate

    return best_candidate, best_score


def index(request):
    return render(request, "index.html")


def home(request):
    return render(request, "index.html")


def restaurants(request):
    restaurants_qs = Restaurant.objects.all()
    return render(request, "restaurants.html", {"restaurants": restaurants_qs})


@login_required
def menu_page(request):
    return render(request, "menu.html")


@login_required
@require_POST
def voice_menu_item_api(request):
    try:
        payload = json.loads(request.body.decode("utf-8"))
    except Exception:
        return JsonResponse({"ok": False, "message": "Invalid request body."}, status=400)

    text = (payload.get("text") or "").strip().lower()
    if not text:
        return JsonResponse({"ok": False, "message": "No voice text received."}, status=400)

    quantity = _extract_quantity_from_text(text)
    cleaned_text = re.sub(r"\b(add|to|cart|please|order|want|i|would|like|a|an)\b", " ", text)
    cleaned_text = re.sub(r"\s+", " ", cleaned_text).strip()
    if not cleaned_text:
        cleaned_text = text

    candidates = _voice_menu_candidates()
    match, score = _best_voice_match(cleaned_text, candidates)

    if not match or score < 0.32:
        return JsonResponse(
            {
                "ok": False,
                "message": "I could not identify that menu item. Please try again.",
                "spoken_response": "Sorry, I could not identify that menu item. Please try again.",
            },
            status=404,
        )

    item_name = match.get("name")
    spoken = f"Added {quantity} {item_name} to your cart."
    return JsonResponse(
        {
            "ok": True,
            "item_id": match.get("id"),
            "item_name": item_name,
            "quantity": quantity,
            "spoken_response": spoken,
        }
    )


@login_required
def ordering_page(request):
    return render(request, "ordering.html")


def table_booking_page(request):
    return render(request, "table-booking.html")


def user_account_page(request):
    orders = []
    serialized_orders = []
    if request.user.is_authenticated:
        orders = Order.objects.filter(user=request.user).select_related("restaurant").prefetch_related("items__menu_item").order_by("-created_at")
        serialized_orders = [_serialize_order(order) for order in orders]
    tracking_map = _build_tracking_map_context()
    return render(
        request,
        "user-account.html",
        {
            "orders": orders,
            "tracking_map_json": json.dumps(tracking_map),
            "orders_json": json.dumps(serialized_orders),
        },
    )


@login_required
def restaurant_menu(request, restaurant_id):
    restaurant = get_object_or_404(Restaurant, id=restaurant_id)
    menu_items = MenuItem.objects.filter(restaurant=restaurant, is_available=True)
    return render(request, "menu.html", {"restaurant": restaurant, "menu_items": menu_items})


@login_required
def book_table(request, restaurant_id):
    restaurant = get_object_or_404(Restaurant, id=restaurant_id)

    if request.method == "POST":
        date = request.POST.get("date")
        time = request.POST.get("time")
        persons = request.POST.get("persons")

        TableBooking.objects.create(
            user=request.user,
            restaurant=restaurant,
            date=date,
            time=time,
            persons=persons,
        )
        return redirect("home")

    return render(request, "table-booking.html", {"restaurant": restaurant})


@login_required
def create_order(request, restaurant_id):
    restaurant = get_object_or_404(Restaurant, id=restaurant_id)

    if request.method == "POST":
        delivery_lat_raw = (request.POST.get("delivery_lat") or "").strip()
        delivery_lng_raw = (request.POST.get("delivery_lng") or "").strip()

        try:
            delivery_lat = Decimal(delivery_lat_raw)
            delivery_lng = Decimal(delivery_lng_raw)
        except Exception:
            delivery_lat = Decimal("23.022500")
            delivery_lng = Decimal("72.571400")

        order = Order.objects.create(
            user=request.user,
            restaurant=restaurant,
            delivery_lat=delivery_lat,
            delivery_lng=delivery_lng,
            rider_lat=restaurant.latitude,
            rider_lng=restaurant.longitude,
            tracking_updated_at=timezone.now(),
        )

        for key, value in request.POST.items():
            if key.startswith("item_"):
                item_id = key.split("_")[1]
                quantity = int(value)
                if quantity > 0:
                    menu_item = MenuItem.objects.get(id=item_id)
                    OrderItem.objects.create(order=order, menu_item=menu_item, quantity=quantity)

        promo_code_value = (request.POST.get("promo_code") or "").strip().upper()
        if promo_code_value:
            promo = PromoCode.objects.filter(code=promo_code_value).first()
            if promo and promo.is_valid_now():
                subtotal = order.subtotal_amount()
                promo_discount = promo.calculate_discount(subtotal)
                if promo_discount > Decimal("0.00"):
                    order.promo_code = promo
                    order.promo_discount = promo_discount
                    order.save(update_fields=["promo_code", "promo_discount"])

        return redirect("user_orders")

    menu_items = MenuItem.objects.filter(restaurant=restaurant, is_available=True)
    return render(request, "ordering.html", {"restaurant": restaurant, "menu_items": menu_items})


@login_required
def user_orders(request):
    orders = Order.objects.filter(user=request.user).select_related("restaurant").prefetch_related("items__menu_item").order_by("-created_at")
    serialized_orders = [_serialize_order(order) for order in orders]
    tracking_map = _build_tracking_map_context()
    return render(
        request,
        "user-account.html",
        {
            "orders": orders,
            "tracking_map_json": json.dumps(tracking_map),
            "orders_json": json.dumps(serialized_orders),
        },
    )


@login_required
def live_location_api(request):
    order_id = (request.GET.get("order_id") or "").strip() or "ORD-LOCAL-001"
    order_pk = _parse_order_pk(order_id)

    if order_pk is not None:
        order = Order.objects.filter(id=order_pk, user=request.user).select_related("restaurant").first()
    else:
        order = None

    if order:
        start = {"lat": float(order.restaurant.latitude), "lng": float(order.restaurant.longitude)}
        end = {"lat": float(order.delivery_lat), "lng": float(order.delivery_lng)}
        rider = {
            "lat": float(order.rider_lat if order.rider_lat is not None else order.restaurant.latitude),
            "lng": float(order.rider_lng if order.rider_lng is not None else order.restaurant.longitude),
        }

        if order.status not in ("delivered", "cancelled"):
            step = 0.18
            rider["lat"] = rider["lat"] + ((end["lat"] - rider["lat"]) * step)
            rider["lng"] = rider["lng"] + ((end["lng"] - rider["lng"]) * step)

            order.rider_lat = Decimal(str(rider["lat"]))
            order.rider_lng = Decimal(str(rider["lng"]))
            order.tracking_updated_at = timezone.now()

            if _haversine_km(rider, end) < 0.10:
                order.status = "delivered"
                order.rider_lat = order.delivery_lat
                order.rider_lng = order.delivery_lng
                rider = {"lat": float(order.delivery_lat), "lng": float(order.delivery_lng)}

            order.save(update_fields=["rider_lat", "rider_lng", "tracking_updated_at", "status"])

        total_km = max(_haversine_km(start, end), 0.001)
        remaining_km = _haversine_km(rider, end)
        progress = max(0.0, min(1.0, 1 - (remaining_km / total_km)))
    else:
        tracking_map = _build_tracking_map_context()
        start = {
            "lat": tracking_map["restaurant"]["lat"],
            "lng": tracking_map["restaurant"]["lng"],
        }
        end = {
            "lat": tracking_map["destination"]["lat"],
            "lng": tracking_map["destination"]["lng"],
        }
        seed = sum(ord(ch) for ch in order_id) % 97
        phase = ((time.time() / 5.0) + seed) % 100
        progress = min(max(phase / 100.0, 0.0), 1.0)
        rider = {
            "lat": start["lat"] + ((end["lat"] - start["lat"]) * progress),
            "lng": start["lng"] + ((end["lng"] - start["lng"]) * progress),
        }
        remaining_km = _haversine_km(rider, end)

    eta_minutes = max(1, int((1 - progress) * 28))

    stage = "Order Confirmed"
    if progress >= 0.2:
        stage = "Preparing Food"
    if progress >= 0.45:
        stage = "Picked Up"
    if progress >= 0.7:
        stage = "Out For Delivery"
    if progress >= 1:
        stage = "Delivered"

    return JsonResponse(
        {
            "order_id": order_id,
            "restaurant": start,
            "destination": end,
            "rider": rider,
            "progress": round(progress, 4),
            "distance_km": round(remaining_km, 2),
            "eta_minutes": eta_minutes,
            "stage": stage,
            "delivery_partner": _default_delivery_partner(order),
            "receiving_partner": _default_receiving_partner(request.user),
            "destination_name": f"{order.restaurant.location}, Ahmedabad" if order else "Ahmedabad",
            "updated_at": int(time.time()),
            "persisted": bool(order),
        }
    )


@login_required
def update_live_location_api(request):
    if request.method != "POST":
        return JsonResponse({"ok": False, "message": "Use POST."}, status=405)

    order_pk = _parse_order_pk(request.POST.get("order_id"))
    if order_pk is None:
        return JsonResponse({"ok": False, "message": "Invalid order_id."}, status=400)

    order = Order.objects.filter(id=order_pk, user=request.user).first()
    if not order:
        return JsonResponse({"ok": False, "message": "Order not found."}, status=404)

    try:
        rider_lat = Decimal((request.POST.get("rider_lat") or "").strip())
        rider_lng = Decimal((request.POST.get("rider_lng") or "").strip())
    except Exception:
        return JsonResponse({"ok": False, "message": "Invalid rider coordinates."}, status=400)

    new_status = (request.POST.get("status") or "").strip().lower()
    if new_status and new_status in dict(Order.STATUS_CHOICES):
        order.status = new_status

    order.rider_lat = rider_lat
    order.rider_lng = rider_lng
    order.tracking_updated_at = timezone.now()
    order.save(update_fields=["rider_lat", "rider_lng", "tracking_updated_at", "status"])

    return JsonResponse(
        {
            "ok": True,
            "order_id": f"ORD-{order.id}",
            "rider": {"lat": float(order.rider_lat), "lng": float(order.rider_lng)},
            "status": order.status,
            "updated_at": int(time.time()),
        }
    )


def signup_view(request):
    if request.user.is_authenticated:
        return redirect("menu")

    if request.method == "POST":
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            auth_login(request, user)
            return redirect("menu")
    else:
        form = UserCreationForm()

    return render(request, "signup.html", {"form": form})


def login_view(request):
    if request.user.is_authenticated:
        return redirect("menu")

    next_url = request.GET.get("next") or request.POST.get("next") or "menu"

    if request.method == "POST":
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            auth_login(request, form.get_user())
            return redirect(next_url)
    else:
        form = AuthenticationForm(request)

    return render(request, "login.html", {"form": form, "next": next_url})


def logout_view(request):
    auth_logout(request)
    return redirect("index")


@login_required
def validate_promo_code_api(request):
    code = (request.GET.get("code") or "").strip().upper()
    subtotal_raw = request.GET.get("subtotal") or "0"

    try:
        subtotal = Decimal(subtotal_raw)
    except (InvalidOperation, TypeError):
        subtotal = Decimal("0.00")

    if not code:
        return JsonResponse({"valid": False, "message": "Promo code is required."}, status=400)

    promo = PromoCode.objects.filter(code=code).first()
    if not promo:
        return JsonResponse({"valid": False, "message": "Invalid promo code."}, status=404)

    if not promo.is_valid_now():
        return JsonResponse({"valid": False, "message": "Promo code is inactive or expired."}, status=400)

    discount_amount = promo.calculate_discount(subtotal)
    if discount_amount <= Decimal("0.00"):
        return JsonResponse(
            {
                "valid": False,
                "message": f"Minimum order must be \u20b9{promo.min_order_amount:.2f} for this promo.",
            },
            status=400,
        )

    return JsonResponse(
        {
            "valid": True,
            "code": promo.code,
            "discount_type": promo.discount_type,
            "discount_value": float(promo.discount_value),
            "discount_amount": float(discount_amount),
            "message": "Promo code applied successfully.",
        }
    )
