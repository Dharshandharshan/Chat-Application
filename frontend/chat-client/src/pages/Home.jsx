import { useEffect,useState } from "react"
import {useNavigate} from 'react-router-dom'
import { fetchRoom,createRoom } from "../api"

function Home() {
    const [username,setUsername]=useState("");
    const [rooms,setRooms]=useState([]);
    const [newRoom,setNewRoom]=useState("");
    const [loading,setLoading]=useState(false);
    const navigate=useNavigate();

    useEffect(()=>{
        loadRooms();
    },[]);

    const loadRooms=async ()=>{
        try{
            const res=await  fetchRoom();
            setRooms(res.data);
        }catch (err){
             console.error("Error loading rooms", err);
        }
        
    }
    const  handleCreateRoom=async ()=>{
        if (!newRoom.trim()) return;
        setLoading(true);
        try{
            await createRoom(newRoom.trim());
            setNewRoom("");
            await loadRooms();
        }catch (err){
             console.error("Error creating room", err);

        }finally{
            setLoading(false);
        }

    };

    const joinRoom=(roomName)=>{
        if(!username.trim()){
            alert("Please enter a username first ")
            return;
        }
        navigate(`/room/${roomName}?username=${encodeURIComponent(username)}`)
        
    };
    return(
        <div className="app-bg">
            <div className=" glass-card fade-in">
                <h1 className="app-title">Realtime Chat Rooms 💬</h1>
                <p className=" app-subtitle">
                     Enter a username, pick a room, and start chatting 
                </p>
                <div className="field-group">
                    <label>Username</label>
                    <input
                    className="glass-input"
                    type='text'
                    placeholder="Type a Nickname"
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                    />
                </div>

                <div className="rooms-section">
                    <div className="rooms-header">
                        <h2>Available  Rooms</h2>
                        <span className="rooms-count">{rooms.length} rooms

                        </span> 
                    </div>
                    <div className="rooms-section">
                        {rooms.map((room)=>(
                            <button key={room.id} className=" room-pill  slide-up" onClick={()=>joinRoom(room.name)}>#{room.name}</button>
                        ))
                        }
                        {rooms.length === 0 &&(
                            <p className="muted-text">No rooms yet. Create the first one!</p>
                        )

                        }
                     </div>
                </div>
                <div className="create-room">
                    <h3>Create New Room</h3>
                    <div className="create-row">
                        <input
                        className="glass-input"
                        value={newRoom}
                        type="text"
                        placeholder="e.g. General, Friends, College"
                        onChange={(e)=>setNewRoom(e.target.value)}
                        onKeyDown={(e)=>e.key==="Enter"&&handleCreateRoom()}
                     />
                     <button className="primary-name" onClick={handleCreateRoom} disabled={loading}>{loading ? "Creating…" : "Create"}</button>
                    </div>
                </div>
            </div>
        </div>
    
    );
}


export default Home