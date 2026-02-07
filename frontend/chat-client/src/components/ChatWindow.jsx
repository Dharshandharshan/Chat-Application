import React from 'react'
import { useEffect,useRef } from 'react'


function ChatWindow({messages,username}) {
    const bottomRef=useRef(null)
    useEffect(()=>{
        bottomRef.current?.scrollIntoView({behaviour:'smooth'})
    },[messages])
  return (
    
    <div className='chat-window'>
        {messages.map((msg,index)=>{
            const isOwn=msg.username===username
            return(
                <div key={index} className='{`chat-bubble ${isOwn ? "own" : "other"} bubble-animate`'>
                    <div className='chat-meta'>
                        <span className='chat-username'>
                            {isOwn?'You':msg.username}
                        </span>
                        {msg.timestamp &&(
                            <span className='chat-time'>
                                {new Date(msg.timestamp).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </span>
                        
                        )}
                    </div>
                    <div className='chat-text'>{msg.text}</div>
                </div>
            )
        })}
        <div ref={bottomRef} />
    </div>
  )
}

export default ChatWindow