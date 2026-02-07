from django.contrib import admin

from  .models import Room,Message

class RoomAdmin(admin.ModelAdmin):
    list_display=('id','name')

class MessageAdmin(admin.ModelAdmin):
    list_display=('id','username','room_name','timestamp')

    def room_name(self, obj):
        return obj.room.name


admin.site.register(Room, RoomAdmin)
admin.site.register(Message, MessageAdmin)