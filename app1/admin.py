from django.contrib import admin
from .models import Restaurant, MenuItem, TableBooking, Order, OrderItem, PromoCode

@admin.register(Restaurant)
class RestaurantAdmin(admin.ModelAdmin):
    list_display = ("name", "location", "latitude", "longitude", "is_open")
    search_fields = ("name", "location")


@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
    list_display = ("name", "restaurant", "price", "is_available")
    list_filter = ("restaurant", "is_available")
    search_fields = ("name",)


@admin.register(TableBooking)
class TableBookingAdmin(admin.ModelAdmin):
    list_display = ("user", "restaurant", "date", "time", "persons")
    list_filter = ("restaurant", "date")


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 1


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "user",
        "restaurant",
        "status",
        "delivery_lat",
        "delivery_lng",
        "rider_lat",
        "rider_lng",
        "tracking_updated_at",
        "promo_code",
        "promo_discount",
        "created_at",
    )
    list_filter = ("status", "restaurant")
    inlines = [OrderItemInline]


@admin.register(PromoCode)
class PromoCodeAdmin(admin.ModelAdmin):
    list_display = ("code", "discount_type", "discount_value", "min_order_amount", "is_active")
    list_filter = ("discount_type", "is_active")
    search_fields = ("code",)
