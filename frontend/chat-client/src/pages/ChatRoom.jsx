import React from 'react'
import { useEffect,useState } from 'react'
import { useParams,useNavigate,useSearchParams } from 'react-router-dom'
import { fetchMessage } from '../api'
import ChatWindow from "../components/ChatWindow.jsx";
import MessageInput from '../components/MessageInput.jsx'

function ChatRoom() {
    const {roomName}=useParams();
    const [searchParams]=useSearchParams();
    const username=searchParams.get("username") || "Anonymous";
    const navigate=useNavigate()


    const [messages,setMessages]=useState([])
    const [socket,setSocket] =useState(null)
    
    useEffect(()=>{
        const loadHistory=async ()=>
        {
            try{
                const res=await fetchMessage(roomName); 
                setMessages(res.data)
            }catch (err){
                console.error("Error loading messages", err);
            }

        };
        loadHistory()  
    },[roomName]);


    // websocket connection
    useEffect(()=>{
        
        const ws =new WebSocket(`ws://127.0.0.1:8000/ws/chat/${roomName}/`);
        ws.onopen=()=>{
            console.log('websocket connected')
        };
        ws.onmessage=(event)=>{
            const data=JSON.parse(event.data)
            // shape: { username, message }
            setMessages((prev)=>[
            ...prev,
            {
                username:data.username,
                text:data.message,
                timestamp:new Date().toISOString()
            },
        ]);
        };
        ws.onclose=()=>{
            console.log('websocket closed')
        }

        setSocket(ws);

        return()=>{
            ws.close()
        }

        },[roomName]);
    
    const sendMessage=(msgtext)=>{
        if(!socket||socket.readyState !==WebSocket.OPEN) return;
        socket.send(
            JSON.stringify({
                username,
                message:msgtext,
            })
        )
    }
    const goback=()=>navigate('/');



    return (
        <div className='app-bg'>
            <div className='glass-card chat-layout fade-in'>
                <header className='chat-header'>
                    <button className='back-btn' onClick={goback}>
                         ◀ Rooms

                    </button>
                    <div>
                        <h2 className='room-title'>#{roomName}</h2>
                        <p className='room-subtitle'>You are chatting as {username} </p>
                    </div>

                </header>
                <ChatWindow messages={messages} username={username}/>
                <MessageInput sendMessage={sendMessage}/>
            </div>

        </div>
    )

}


  


export default ChatRoom