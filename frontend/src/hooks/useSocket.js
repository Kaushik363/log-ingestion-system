import { useEffect } from "react";
import {io} from "socket.io-client";

const SOCKET_URL="http://localhost:3000";

let socket=null;

export const useSocket=(onNewLog)=>{
    useEffect(()=>{
        socket=io(SOCKET_URL,{
            transports: ["websocket"],
        });

        socket.on("connect",()=>{
            console.log("Socket connected:", socket.id);
        });

        socket.on("new_log",(log)=>{
            onNewLog(log);
        });

        socket.on("disconnect",()=>{
            console.log("Socket disconnected");
        });

        return ()=>{
            socket.disconnect();
            socket=null;
        };
    },[]);
};