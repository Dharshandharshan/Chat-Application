import axios from 'axios';


const API_BASE='http://127.0.0.1:8000/chat'

export const fetchRoom = () => axios.get(`${API_BASE}/rooms/`);

export const createRoom=(name)=>axios.post(`${API_BASE}/rooms/create/`,{name});

export const fetchMessage = roomName =>
  axios.get(`${API_BASE}/${roomName}/messages/`);



