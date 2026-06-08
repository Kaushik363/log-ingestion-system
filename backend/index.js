const express=require("express")
const http=require("http")
const {Server} = require("socket.io")
const cors=require("cors")
const logsRouter=require("./src/routes/logs")

const app=express()
const httpServer=http.createServer(app)

//socket.io
const io=new Server(httpServer,{
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET","POST"],
    },
});

//middleware
app.use(cors({origin: "http://localhost:5173"}));
app.use(express.json());

app.set("io",io);

//routes
app.use("/logs",logsRouter);

//socket.io connection
io.on("connection",(socket)=>{
    console.log(`Client connected: ${socket.id}`);
    socket.on("disconnect",()=>{
        console.log(`Client disconnected: ${socket.id}`);
    });
});

const PORT=process.env.PORT||3000;
httpServer.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
})