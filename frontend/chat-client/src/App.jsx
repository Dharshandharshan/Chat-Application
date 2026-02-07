import { useState } from 'react'
import {BrowserRouter,Route,Routes} from "react-router-dom";
import Home from "./pages/Home.jsx";
import ChatRoom from "./pages/ChatRoom.jsx";
import './App.css'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/'  element={<Home/>} />
        <Route path='/room/:roomName' element={<ChatRoom />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App
