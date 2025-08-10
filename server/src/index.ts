import express, { Request, Response, NextFunction } from 'express';
import { notificationRouter } from './Routers';
import cors from 'cors';
import http from "http"
import { Server } from "socket.io"
import { applicationDefault, initializeApp } from "firebase-admin/app"
import { getAuth } from "firebase-admin/auth"
import { getDatabase } from "firebase-admin/database"

const app = express();
const port = 8080;


// Middleware
app.use(express.json());
app.use(cors());


const server = http.createServer(app)
const io = new Server(server, {
    cors: {
        origin: process.env.FRONTEND_URL || "http://localhost:5173",
        methods: ["GET", "POST"],
    },
})

initializeApp({
    credential: applicationDefault(),
    databaseURL: "https://push-noti-demo-74429-default-rtdb.firebaseio.com",
})

const auth = getAuth()
const db = getDatabase()

interface User {
    id: string
    name: string
    email: string
}

interface Message {
    id: string
    userId: string
    roomId: string
    content: string
    timestamp: number
}

io.use(async (socket, next) => {
    const token = socket.handshake.auth.token
    if (!token) {
        return next(new Error("Authentication error"))
    }
    try {
        const decodedToken = await auth.verifyIdToken(token)
        socket.data.user = { id: decodedToken.uid, email: decodedToken.email }
        next()
    } catch (error) {
        next(new Error("Authentication error"))
    }
})

io.on("connection", (socket) => {
    console.log("User connected:", socket.data.user.id)

    socket.on("join room", async (roomId: string) => {
        socket.join(roomId)
        console.log(`User ${socket.data.user.id} joined room ${roomId}`)

        // Fetch and send room history
        const messagesRef = db.ref(`rooms/${roomId}/messages`)
        const snapshot = await messagesRef.orderByChild("timestamp").limitToLast(50).once("value")
        const messages: Message[] = []
        snapshot.forEach((childSnapshot) => {
            messages.push({ id: childSnapshot.key, ...childSnapshot.val() })
        })
        socket.emit("room history", messages)
    })

    socket.on("leave room", (roomId: string) => {
        socket.leave(roomId)
        console.log(`User ${socket.data.user.id} left room ${roomId}`)
    })

    socket.on("chat message", async (data: { roomId: string; content: string }) => {
        const { roomId, content } = data
        const message: Omit<Message, "id"> = {
            userId: socket.data.user.id,
            roomId,
            content,
            timestamp: Date.now(),
        }
        const newMessageRef = await db.ref(`rooms/${roomId}/messages`).push(message)
        io.to(roomId).emit("chat message", { id: newMessageRef.key, ...message })
    })

    socket.on("typing", (data: { roomId: string; isTyping: boolean }) => {
        const { roomId, isTyping } = data
        socket.to(roomId).emit("user typing", { userId: socket.data.user.id, isTyping })
    })

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.data.user.id)
    })
})


// Routes
app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Welcome to the Express TypeScript API!' });
});

app.use('/api/notifications', notificationRouter);



app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});


// Start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});