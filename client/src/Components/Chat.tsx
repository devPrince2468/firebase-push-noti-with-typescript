// src/components/Chat.tsx
import React, { useState, useEffect, useRef } from 'react';
import { ref, onValue, push, remove, set } from 'firebase/database';
import { db } from '../Utils/Firebase';
import { User } from 'firebase/auth';

interface Message {
    id?: string;
    text: string;
    createdAt: number;
    user: string;
}

interface ChatProps {
    user: User;
}
const Chat: React.FC<ChatProps> = ({ user }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Fetch messages on component mount
    useEffect(() => {
        const messagesRef = ref(db, 'messages');
        const unsubscribe = onValue(messagesRef, (snapshot) => {
            const updatedMessages: Message[] = [];
            snapshot.forEach((childSnapshot) => {
                updatedMessages.push({
                    id: childSnapshot.key,
                    ...childSnapshot.val(),
                });
            });
            setMessages(updatedMessages);
        });

        return () => unsubscribe();
    }, []);

    const handleSendMessage = async () => {
        if (newMessage.trim() === '') return;

        try {
            const messagesRef = ref(db, 'messages');
            const newMessageRef = push(messagesRef);
            await set(newMessageRef, {
                text: newMessage,
                createdAt: Date.now(),
                user: user.displayName || user.email,
            });
            setNewMessage('');
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    const handleDeleteMessage = async (messageId: string) => {
        try {
            const messageRef = ref(db, `messages/${messageId}`);
            await remove(messageRef);
        } catch (error) {
            console.error('Error deleting message:', error);
        }
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <div>
            <h1>Chat</h1>
            <div>
                <ul>
                    {messages.map((message) => (
                        <li key={message.id}>
                            <b>{message.user}:</b> {message.text}
                            {message.id && <button onClick={() => handleDeleteMessage(message.id!)}>Delete</button>}
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                />
                <button onClick={handleSendMessage}>Send</button>
            </div>
            <div ref={messagesEndRef} />
        </div>
    );
};

export default Chat;