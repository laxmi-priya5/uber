const express = require ("express");
const http = require("http");
const {Server} =  require("socket.io");

const userRoutes = require("./routes/userRoute")
const rideRoutes =  require("./routes/rideRoute")

const app = express();
const server = http.createServer(app);

const PORT = 3030;


// socket server

const io = new Server(server , {
    cors:{
        origin:"*"
    }
})

// middleware
app.use(express.json());




// REST APIs
app.use("/user" , userRoutes)
app.use("/ride" , rideRoutes)

// socket logic
io.on("connection" , (socket)=>{

    console.log("socket connected:" , socket.id);

    // driver sends live location
    socket.on("location:update",(data)=>{
        console.log("Location received:", data);

        socket.broadcast.emit("driver:location", data)

    })
    
    socket.on("disconnect", () => {
        console.log("Socket disconnected:", socket.id);
    });
})
app.get("/" , (req,res)=>{
    res.send("Mini uber backend is running")

    // Send location to all riders (for now)
    // socket.broadcast.emit("driver:location", data);
})

server.listen(PORT , ()=>{
    console.log(`Server running on http://localhost:${PORT}`)
})