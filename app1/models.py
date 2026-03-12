from django.db import models
from django.contrib.auth.models import User
from decimal import Decimal
from django.utils import timezone


def get_discount_rate(order_amount: Decimal) -> Decimal:
    """Tier-based discount rule.

    - >= 2000: 30%
    - >= 1000: 20%
    - else: 0%
    """
    amount = Decimal(order_amount or 0)
    if amount >= Decimal("2000"):
        return Decimal("0.30")
    if amount >= Decimal("1000"):
        return Decimal("0.20")
    return Decimal("0.00")

class Restaurant(models.Model):
    name = models.CharField(max_length=150)
    location = models.CharField(max_length=200)
    latitude = models.DecimalField(max_digits=9, decimal_places=6, default=Decimal("23.022500"))
    longitude = models.DecimalField(max_digits=9, decimal_places=6, default=Decimal("72.571400"))
    description = models.TextField(blank=True)
    is_open = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class MenuItem(models.Model):
    restaurant = models.ForeignKey(Restaurant, on_delete=models.CASCADE, related_name="menu_items")
    name = models.CharField(max_length=150)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    category = models.CharField(max_length=100)
    is_available = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} ({self.restaurant.name})"


class TableBooking(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    restaurant = models.ForeignKey(Restaurant, on_delete=models.CASCADE)
    date = models.DateField()
    time = models.TimeField()
    persons = models.IntegerField()

    def __str__(self):
        return f"{self.user.username} - {self.restaurant.name} on {self.date}"


class PromoCode(models.Model):
    DISCOUNT_TYPE_CHOICES = [
        ("percentage", "Percentage"),
        ("fixed", "Fixed"),
    ]

    code = models.CharField(max_length=40, unique=True)
    discount_type = models.CharField(max_length=12, choices=DISCOUNT_TYPE_CHOICES)
    discount_value = models.DecimalField(max_digits=8, decimal_places=2)
    min_order_amount = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal("0.00"))
    max_discount_amount = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    is_active = models.BooleanField(default=True)
    valid_from = models.DateTimeField(null=True, blank=True)
    valid_to = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return self.code

    def is_valid_now(self) -> bool:
        now = timezone.now()
        if not self.is_active:
            return False
        if self.valid_from and now < self.valid_from:
            return False
        if self.valid_to and now > self.valid_to:
            return False
        return True

    def calculate_discount(self, subtotal: Decimal) -> Decimal:
        subtotal = Decimal(subtotal or 0)
        if subtotal < self.min_order_amount:
            return Decimal("0.00")

        if self.discount_type == "percentage":
            discount = subtotal * (self.discount_value / Decimal("100"))
        else:
            discount = self.discount_value

        if self.max_discount_amount is not None:
            discount = min(discount, self.max_discount_amount)
        if discount > subtotal:
            discount = subtotal
        return discount.quantize(Decimal("0.01"))


class Order(models.Model):
    STATUS_CHOICES = [
        ("pending", "Pending"),
        ("confirmed", "Confirmed"),
        ("delivered", "Delivered"),
        ("cancelled", "Cancelled"),
    ]

    user = models.ForeignKey(User, on_delete=models.CASCADE)
    restaurant = models.ForeignKey(Restaurant, on_delete=models.CASCADE)
    promo_code = models.ForeignKey("PromoCode", null=True, blank=True, on_delete=models.SET_NULL)
    promo_discount = models.DecimalField(max_digits=10, decimal_places=2, default=Decimal("0.00"))
    delivery_lat = models.DecimalField(max_digits=9, decimal_places=6, default=Decimal("23.022500"))
    delivery_lng = models.DecimalField(max_digits=9, decimal_places=6, default=Decimal("72.571400"))
    rider_lat = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    rider_lng = models.DecimalField(max_digits=9, decimal_places=6, null=True, blank=True)
    tracking_updated_at = models.DateTimeField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")

    def __str__(self):
        return f"Order #{self.id} - {self.user.username}"

    def subtotal_amount(self) -> Decimal:
        return sum(
            (item.menu_item.price * item.quantity for item in self.items.select_related("menu_item")),
            Decimal("0.00"),
        )

    def discount_rate(self) -> Decimal:
        return get_discount_rate(self.subtotal_amount())

    def discount_amount(self) -> Decimal:
        subtotal = self.subtotal_amount()
        return (subtotal * self.discount_rate()).quantize(Decimal("0.01"))


    def total_after_discount(self) -> Decimal:
        subtotal = self.subtotal_amount()
        return (subtotal - self.discount_amount()).quantize(Decimal("0.01"))

    def total_after_all_discounts(self) -> Decimal:
        subtotal = self.subtotal_amount()
        auto_discount = self.discount_amount()
        promo_discount = Decimal(self.promo_discount or 0)
        total = subtotal - auto_discount - promo_discount
        return max(total, Decimal("0.00")).quantize(Decimal("0.01"))
    
       

class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="items")
    menu_item = models.ForeignKey(MenuItem, on_delete=models.CASCADE)
    quantity = models.IntegerField(default=1)

    def __str__(self):
        return f"{self.menu_item.name} x {self.quantity}"
    
