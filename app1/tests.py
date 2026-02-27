from decimal import Decimal
from django.test import TestCase
from django.contrib.auth.models import User
from .models import Restaurant, MenuItem, Order, OrderItem, get_discount_rate


class DiscountRuleTests(TestCase):
    def test_discount_rate_tiers(self):
        self.assertEqual(get_discount_rate(Decimal("2500")), Decimal("0.30"))
        self.assertEqual(get_discount_rate(Decimal("1500")), Decimal("0.20"))
        self.assertEqual(get_discount_rate(Decimal("999.99")), Decimal("0.00"))

    def test_order_30_percent_discount(self):
        user = User.objects.create_user(username="u1", password="test12345")
        restaurant = Restaurant.objects.create(name="R1", location="L1")
        item = MenuItem.objects.create(
            restaurant=restaurant,
            name="Item A",
            price=Decimal("1000.00"),
            category="Main",
        )
        order = Order.objects.create(user=user, restaurant=restaurant)
        OrderItem.objects.create(order=order, menu_item=item, quantity=2)  # 2000

        self.assertEqual(order.subtotal_amount(), Decimal("2000.00"))
        self.assertEqual(order.discount_amount(), Decimal("600.00"))
        self.assertEqual(order.total_after_discount(), Decimal("1400.00"))

    def test_order_20_percent_discount(self):
        user = User.objects.create_user(username="u2", password="test12345")
        restaurant = Restaurant.objects.create(name="R2", location="L2")
        item = MenuItem.objects.create(
            restaurant=restaurant,
            name="Item B",
            price=Decimal("500.00"),
            category="Main",
        )
        order = Order.objects.create(user=user, restaurant=restaurant)
        OrderItem.objects.create(order=order, menu_item=item, quantity=3)  # 1500

        self.assertEqual(order.subtotal_amount(), Decimal("1500.00"))
        self.assertEqual(order.discount_amount(), Decimal("300.00"))
        self.assertEqual(order.total_after_discount(), Decimal("1200.00"))
