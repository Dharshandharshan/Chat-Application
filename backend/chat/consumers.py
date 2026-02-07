import json
from channels.generic.websocket import AsyncJsonWebsocketConsumer,AsyncWebsocketConsumer
from .models import Room,Message
from channels.db import database_sync_to_async


class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_name=self.scope['url_route']['kwargs']['room_name']
        self.group_name=f"chat_{self.room_name}"

        await self.channel_layer.group_add(
            self.group_name,
            self.channel_name
        )
        await self.accept()
    
    async def receive(self,text_data):
        data=json.loads(text_data)
        username=data["username"]
        message=data["message"]


        room = await self.get_room()
        await self.create_message(room, username, message)



        await self.channel_layer.group_send(
            self.group_name,{
                "type":"chat_message",
                "username":username,
                "message":message
            }
        )
    
    async def chat_message(self,event):
        await self.send(text_data=json.dumps({
            "username": event["username"],
            "message": event["message"]
        }))

    @database_sync_to_async
    def get_room(self):
        return Room.objects.get(name=self.room_name)

    @database_sync_to_async
    def create_message(self, room, username, message):
        Message.objects.create(room=room, username=username, text=message)
        