import { useState } from "react";


function MessageInput({sendMessage}){
    const [text,setText]=useState("")

    const handleSend=()=>{
        const trimmed=text.trim()
        if (!trimmed) return;
        sendMessage(trimmed)
        setText("")

    }
    const handleKeyDown=(e)=>{
        if (e.key==='Enter') handleSend()

    }

    return(
        <div className="message-input slide-up">
            <input 
                className="glass-input  flex-input"
                type="text"
                placeholder="Type your message and press Enter…" 
                value={text}
                onChange={(e)=>setText(e.target.value)}
                onKeyDown={handleKeyDown} 
            />
            <button className="primary-btn pulse" onClick={handleSend}>
                Send
            </button>
            
        </div>
    )

}

export default MessageInput