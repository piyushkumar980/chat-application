interface proptype{
    message:string;
    sender?:"else" |"me"
}

export function ChatBubble({
    message,
    sender="else"
}:proptype){
    
    return (
        <div style={{
            backgroundColor: sender=== "me"? "#2ed9af": "#69ecc8",
            alignSelf: sender==="me"? "flex-end" : "flex-start",
            maxWidth: "60%",
            margin: "6px",
            padding: "10px",
            borderColor:"#026354",
            borderStyle:"solid",
            borderRadius: "8px",
            wordWrap: "break-word",
            color:"#005846"
        }}>
            {message}
        </div>

    )
}