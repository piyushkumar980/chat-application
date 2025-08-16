'use client';
import { useRouter } from "next/navigation";
import { useState } from "react";
import { TextInput } from "./components/input";
import { Button } from "./components/button";

export default function Home() {
  const [val,setVal]=useState("");
  const [name,setName] = useState("");
  const router= useRouter();

  const generateRoomId = () => {
    return Math.random().toString(36).substring(2, 8); // e.g., "k9d1x2"
  };

  const handleGenerateRoom = () => {
    if (!name.trim()) {
      alert("Please enter your name first.");
      return;
    }

    const newRoomId = generateRoomId();
    router.push(`/chat/${newRoomId}?name=${encodeURIComponent(name)}`);
  };

  return (
  <div style={{
      height:"100vh",width: "100vw",background: "#ebfef7",background: "linear-gradient(#ebfef7,#a4f6da)"
      ,display: "flex",flexDirection:"column" ,justifyContent: "center",alignItems: "center"
    }}>
      <div style={{
      display: "flex",flexDirection:"column" ,justifyContent: "center",alignItems: "center"
    }}>
          <h1 style={{
        color:"#026354",
        fontSize:"1.2rem"
    }}>Welcome to</h1>
    <h1 style={{
       fontSize: "3rem",fontWeight:"bold", marginBottom: "0.5rem", color:"#002e28",
       fontFamily:'Poppins'}}>
        QuickChat</h1> 
    </div>

       <div style={{
      display: "flex",flexDirection:"column" ,justifyContent: "center",alignItems: "center",
      borderColor: "#69ecc8" ,borderWidth: "1px", padding:"24px", borderRadius: "12px",
      width:"90vw",maxWidth:"350px",backgroundColor:"#ffffff60",boxShadow:"0 8px 24px rgba(0,0,0,0.1)"
    }}>   
          <div style={{
            color:"#026354",
            fontSize: "0.7rem"
          }}>
            Enter a room code to join or generate a room </div> 
           <TextInput placeholder="Your Name" size="small" 
           onChange={(ev)=>{
            setName(ev.target.value);
           }}></TextInput>
            
           <TextInput onChange={(e)=>{
             setVal(e.target.value);
           }
           } placeholder="Room Code" size="small"></TextInput>
           <Button  
           onclick={()=>{
            if (!val.trim() || !name.trim()) {
              alert("Please enter both room code and name.");
              return;
            }

            router.push(`/chat/${val}?name=${encodeURIComponent(name)}`)
           }} children="Join room" size="medium" variance="primary"></Button>
           <div style={{
            color:"#009c7e"
           }}>
            Or
           </div>
           <Button variance="secondary" size="small" children="Create Room" onclick={handleGenerateRoom}/>
           
    </div>
  </div>
   
  );
}
