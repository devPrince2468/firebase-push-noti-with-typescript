"use client"

import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { Database, getDatabase } from "firebase/database"


const firebaseConfig = {
    apiKey: "AIzaSyAO2cSIjsnRHNQOZjDf--Sttg3AGpSvqR4",
    authDomain: "push-noti-demo-74429.firebaseapp.com",
    databaseURL: "https://push-noti-demo-74429-default-rtdb.firebaseio.com",
    projectId: "push-noti-demo-74429",
    storageBucket: "push-noti-demo-74429.firebasestorage.app",
    messagingSenderId: "93761845626",
    appId: "1:93761845626:web:5aae0f85c437d083cbfec3",
    measurementId: "G-Z0RKFN91QP"
}


export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db: Database = getDatabase(app);


