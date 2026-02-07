from rest_framework.response import Response
from rest_framework.decorators import api_view
from .models import Room,Message

@api_view(['GET'])
def get_rooms(request):
    rooms=Room.objects.all().values()
    return Response(list(rooms))


@api_view(['POST'])
def create_room(request):
    name=request.data.get('name')
    room,created=Room.objects.get_or_create(name=name)
    return Response({"room":room.name})    

@api_view(['GET'])
def get_messages(request,room_name):
    room=Room.objects.get(name=room_name)
    msgs=Message.objects.filter(room=room).order_by('timestamp').values()
    return Response(list(msgs))