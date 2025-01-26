import { useState, useEffect } from "react";
import { GoogleAuthProvider, signInWithPopup, type User } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth, db } from "./Utils/Firebase";
import Chat from "./Components/Chat";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleGoogleSignIn = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
    } catch (error) {
      console.error("Error during Google Sign-In:", error);
    }
  };

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        setUser(user);
      } else {
        handleGoogleSignIn();
      }
    });

    return () => unsubscribe();
  }, []);

  const handleSignOut = async () => {
    try {
      await auth.signOut();
      setUser(null);
      navigate("/"); // Redirect to login page after sign out
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  useEffect(() => {
    console.log("User:", user);
  }, [user]);

  return (
    <div className="flex h-screen bg-gray-100">
      {user ? (
        <div className="flex flex-col w-full">
          <div className="flex items-center justify-between px-4 py-2 bg-white border-b border-gray-200">
            <h1 className="text-xl font-bold">Welcome, {user.displayName}</h1>
            <button
              onClick={handleSignOut}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Sign Out
            </button>
          </div>
          <div className="flex flex-grow">
            {/* <RoomList onSelectRoom={setSelectedRoom} /> */}
            {/* {selectedRoom && <ChatRoom roomId={selectedRoom} user={user} />} */}
            {<Chat user={user} />}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-screen">
          <button
            onClick={handleGoogleSignIn}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Sign In with Google
          </button>
          <button
            onClick={handleSignOut}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}