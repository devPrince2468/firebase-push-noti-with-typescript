"use client"

import type React from "react"
import { useEffect, useState, useRef } from "react"
import { initializeApp } from "firebase/app"
import { getMessaging, getToken, onMessage } from "firebase/messaging"
import axios from "axios"
import { app } from "../Utils/Firebase"

const PushNotificationComponent: React.FC = () => {
    const [notification, setNotification] = useState<{ title: string; body: string } | null>(null)
    const requestPermissionCalled = useRef(false)

    useEffect(() => {
        const messaging = getMessaging(app);

        const requestPermission = async () => {
            if (requestPermissionCalled.current) return
            requestPermissionCalled.current = true

            try {
                const permission = await Notification.requestPermission()
                if (permission === "granted") {
                    const registration = await navigator.serviceWorker.register("/firebase-messaging-sw.js")
                    const token = await getToken(messaging, {
                        vapidKey: "BFe9HjmFJ89tbuyu9T0HJ32GZvFFPXx0hxH0x7XAaOwtLW2x3ZWNr84RzB6BxwE66MCgxnER-85WKJTuM2ZB4dY",
                        serviceWorkerRegistration: registration,
                    })
                    console.log("FCM Token:", token)
                    // Send this token to your server
                    if (token) {
                        try {
                            await axios.post(
                                "http://localhost:8080/api/notifications/send-to-device",
                                {
                                    token: token,
                                    title: "First Push Notification",
                                    body: "First Push Notification Body",
                                    data: { test: "Sample data" },
                                },
                                {
                                    headers: {
                                        "Content-Type": "application/json",
                                        Authorization: "Bearer YOUR_AUTH_TOKEN_HERE",
                                    },
                                },
                            )
                            console.log("Token sent to the server successfully")
                        } catch (error) {
                            console.error("Error sending token to server:", error)
                        }
                    }
                } else {
                    console.warn("Permission not granted for notifications")
                }
            } catch (error) {
                console.error("Error requesting permission:", error)
            }
        }

        requestPermission()

        // Handle foreground notifications
        const unsubscribe = onMessage(messaging, (payload) => {
            console.log("Received foreground message:", payload)
            setNotification({
                title: payload.notification?.title || "New Notification",
                body: payload.notification?.body || "You have a new message",
            })
        })

        return () => {
            unsubscribe()
        }
    }, [])

    return (
        <div>
            <h1>Push Notifications</h1>
            {notification && (
                <div>
                    <h2>{notification.title}</h2>
                    <p>{notification.body}</p>
                </div>
            )}
        </div>
    )
}


export default PushNotificationComponent