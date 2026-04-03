import express from 'express';
import {Server} from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import {createServer} from 'node:http';
import dotenv from 'dotenv/config';
import connectToSocket from './controllers/socketManager.js';
import userRouter from './routes/users.routes.js';

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.use(cors());
app.use(express.json({limit:'40kb'}));
app.use(express.urlencoded({limit:'40kb',extended:true}));

app.use('/api/v1/users',userRouter);

const PORT = process.env.PORT || 8000;
app.set('port',PORT);
const start = async()=>{
    try {
        const connectionDB = await mongoose.connect(process.env.MONGODB_URI);
        console.log("Databse connected successfully");
        server.listen(PORT, ()=>{
            console.log(`sever is running on PORT ${PORT}`);
        })
    } catch (error) {
        console.log('Database connection failed',error);
    }
    
}

start();

