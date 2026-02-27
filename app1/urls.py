from django.urls import path
from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path("home/", views.home, name="home"),
    path("signup/", views.signup_view, name="signup"),
    path("login/", views.login_view, name="login"),
    path("logout/", views.logout_view, name="logout"),

    path("restaurants/", views.restaurants, name="restaurants"),
    path("restaurant/", views.restaurants, name="restaurant"),

    path("table-booking/", views.table_booking_page, name="table-booking"),
    path("menu/", views.menu_page, name="menu"),
    path("api/voice/menu-item/", views.voice_menu_item_api, name="voice_menu_item_api"),
    path("ordering/", views.ordering_page, name="ordering"),
    path("user-account/", views.user_account_page, name="user-account"),

    path("restaurants/<int:restaurant_id>/", views.restaurant_menu, name="restaurant_menu"),
    path("restaurant/<int:restaurant_id>/book/", views.book_table, name="book_table"),
    path("restaurant/<int:restaurant_id>/order/", views.create_order, name="create_order"),
    path("my-orders/", views.user_orders, name="user_orders"),
    path("api/live-location/", views.live_location_api, name="live_location_api"),
    path("api/live-location/update/", views.update_live_location_api, name="update_live_location_api"),
    path("api/promo/validate/", views.validate_promo_code_api, name="validate_promo_code_api"),

    # Legacy .html compatibility routes (keeps old links/bookmarks working)
    path("index.html", views.index),
    path("restaurants.html", views.restaurants),
    path("table-booking.html", views.table_booking_page),
    path("menu.html", views.menu_page),
    path("ordering.html", views.ordering_page),
    path("user-account.html", views.user_account_page),

    # Legacy nested paths seen in cached/old JS links
    path("restaurants/table-booking.html", views.table_booking_page),
    path("restaurants/menu.html", views.menu_page),
    path("restaurants/ordering.html", views.ordering_page),
    path("restaurants/user-account.html", views.user_account_page),

    path("restaurant/table-booking.html", views.table_booking_page),
    path("restaurant/menu.html", views.menu_page),
    path("restaurant/ordering.html", views.ordering_page),
    path("restaurant/user-account.html", views.user_account_page),

    # Common typo compatibility: "restuarant"
    path("restuarant/table-booking.html", views.table_booking_page),
    path("restuarant/menu.html", views.menu_page),
    path("restuarant/ordering.html", views.ordering_page),
    path("restuarant/user-account.html", views.user_account_page),
]
