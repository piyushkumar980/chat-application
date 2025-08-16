import { WebSocketServer, WebSocket } from "ws";

interface User{
    socket : WebSocket;
    room: String;
    name: String;
}

const wss=new WebSocketServer({port:8080});
let userConnected=0;
let allSockets:User[]= [];

wss.on("connection",(socket)=>{
    userConnected=userConnected+1;
    console.log("Number of Users Connected = "+userConnected);

    socket.on("message",(message)=>{
        //@ts-ignore
        const parsedMessage=JSON.parse(message);
        if(parsedMessage.type=="join"){
            allSockets = allSockets.filter(user => user.socket !== socket);
            allSockets.push({
                socket,
                room:parsedMessage.payload.roomId,
                name:parsedMessage.payload.name
            })
            console.log(parsedMessage.payload.name+" joined room "+ parsedMessage.payload.roomId);

        }
        if(parsedMessage.type=="chat"){
            const user = allSockets.find((u)=> u.socket === socket);

            if(!user){
                socket.send("You must join a room first. ");
                return ;
            }
                
            const currentUserRoom=user.room;

            allSockets.forEach((u)=>{
                if(u.room === currentUserRoom && u.socket.readyState === WebSocket.OPEN){
                    u.socket.send(`${user.name}=> ${parsedMessage.payload.message}`);
                }
            })
        }
    })
})