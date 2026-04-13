import { Server } from "socket.io";

// store data
let rooms = {} // roomId -> [socketIds]
let chatHistory = {} // roomId -> [{sender, message, socketId}]
let userJoinTime = {} // socketId -> time

const connectToSocket = (server)=>{
    const io = new Server(server,{
        cors:{
            origin:"*",
            methods:["GET","POST"],
            allowedHeaders: ["*"],
            creadentials : true
        }
    });

    io.on('connection', (socket)=>{
        console.log("User connected", socket.id);

        // ============
        // JOIN ROOM
        // ============

        socket.on("join-room", (roomId)=>{
            console.log(`User ${socket.id} joined room ${roomId}`);

            // Create room if not exists
            if(rooms[roomId]){
                rooms[roomId] = [];
            }

            // Add user to room
            rooms[roomId].push(socket.id);

            // track join time
            userJoinTime[socket.id] = new Date();

            // Notify others in room
            rooms[roomId].forEach((id) => {
                io.to(id).emit("user-joined", socket.id, rooms[roomId]);
            });

            //send old messages of the room to new user

            if(chatHistory[roomId]){
                chatHistory[roomId].forEach((msg)=>{
                    io.to(socket.id).emit(
                        "chat-message",
                        msg.message,
                        msg.sender,
                        msg.socketId
                    )
                });
            }
        });

        // =======================
        // SEND SIGNAL (WebRTC)
        // =======================

        socket.on("signal", (targetId, data)=>{
            io.to(targetId).emit("signal",socket.id, data);
        });


        // ===============
        // CHAT MESSAGE
        // ===============

        socket.on("chat-message", (message, sender)=>{
            let currentRoom = null;

            // Find which room user belongs to

            for(const roomId in rooms){
                if(rooms[roomId].includes(socket.id)){
                    currentRoom = roomId;
                    break;
                }
            }

            if(!currentRoom) return;

            // Create chat History if not exists
            if(!chatHistory[currentRoom]){
                chatHistory[currentRoom] = [];
            }

            // Save message
            chatHistory[currentRoom].push({
                sender,
                message,
                socketId: socket.id,
            })

            console.log(`[${currentRoom} ${sender}: ${message}]`);

            //send message to all users in room
            rooms[currentRoom].forEach((id)=>{
                io.to(id).emit("chat-message",message, sender, socket.id);
            })
        });


        // =============
        // DISCONNECT
        // =============

        socket.on("disconnect", ()=>{
            console.log("User disconnected: ", socket.id);

            for(const roomId in rooms){
                const index = rooms[roomId].indexOf(socket.id);

                if(index !== -1){
                    // notify others
                    rooms[roomId].forEach((id)=>{
                        io.to(id).emit("user-left", socket.id);
                    });

                    // Remove user
                    rooms[roomId].splice(index,1);

                    // Delete Room if empty
                    if(rooms[roomId].length === 0){
                        delete rooms[roomId];
                    }

                    break;
                }
            }

            delete userJoinTime[socket.id];
        })
    });

    return io;
};

export default connectToSocket;