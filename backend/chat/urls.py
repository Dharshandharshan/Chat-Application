from django.urls import path
from .views import get_rooms, create_room, get_messages
urlpatterns = [
    path('rooms/', get_rooms),
    path('rooms/create/', create_room),
    path('<str:room_name>/messages/', get_messages),
]

 