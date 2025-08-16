"use client";
import { Button } from "@/app/components/button";
import { ChatBubble } from "@/app/components/chatBubble";
import { TextInput } from "@/app/components/input";
import { useParams ,useSearchParams} from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function ChatRoom(){
    const [messages,setMessages]=useState("");
    const [messageArray,setMessageArray]=useState<{sender: string, message: string}[]>([]);
    const wsRef=useRef<WebSocket|null>(null);
    const bottomRef=useRef<HTMLDivElement | null>(null);
    const params=useParams();
    const slug= params.roomId as string;
    const searchParams = useSearchParams();
    const name = searchParams.get("name");


    useEffect(()=>{
        const ws=new WebSocket("ws://localhost:8080");

        ws.onmessage=(ev)=>{
            const [sender,content]=ev.data.split("=>");
            setMessageArray((m)=>[...m,{ sender , message:content}])
        }
        wsRef.current=ws;

        ws.onopen = () => {
            ws.send(
            JSON.stringify({
                type: "join",
                payload: {
                    name,
                    roomId: slug,
                },
            })
        );
    };


        return()=>{
            ws.close();
        }

    },[]);

    useEffect(()=>{
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    },[messageArray]);

    const sendMessage=() =>{
        if(!messages.trim())return;

        wsRef.current?.send(
            JSON.stringify({
                type:"chat",
                payload:{
                    message: messages,
                    roomId:slug,
                    name:name
                }
            })
        );
        setMessages(""); //clear after sending
    }

    return <div style={{
        width:"100vw",height:"100vh",background: "linear-gradient(#ebfef7,#a4f6da)",
        color:"white",
        display:"flex",justifyContent:"space-between",flexDirection:"column"
    }}>
        <div style={{
            color:"#026354"
        }}>
            <h2>Chat Room: {slug}</h2>
        </div>
            
        <div 
            style={{
                flex:1,
                overflowY:"auto",
                display:"flex",
                flexDirection: "column",
                padding: "10px"
            }}>
            {messageArray.map((msg, index) => (
  <div key={index} style={{ display: "flex", flexDirection: "column", alignItems: msg.sender === name ? "flex-end" : "flex-start", marginBottom: "10px" }}>
    <span style={{ fontSize: "12px", color: "#026354"}}>
      {msg.sender === name ? "You" : msg.sender}
    </span>
    <ChatBubble sender={msg.sender === name ? "me" : "else"} message={msg.message} />
  </div>
))}
<div ref={bottomRef}/>

        </div>
        
          
        <div>
            <TextInput placeholder="Write a message" size="small" 
            value={messages}
            onKeyDown={(e)=>{
                if(e.key==="Enter"){
                    e.preventDefault();
                    sendMessage();
                }
            }}
            onChange={(e)=>
                setMessages(e.target.value)
            }></TextInput>
            <Button onclick={sendMessage} variance="primary" size="medium" children="Send"></Button>
        </div>
    </div>
}