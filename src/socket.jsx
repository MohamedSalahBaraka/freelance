import { io } from "socket.io-client";
import { BaseUrl } from "./config";


const socket = io(BaseUrl, { autoConnect: false });

socket.onAny((event, ...args) => {
    console.log(event, args);
});


export default socket;
