import { useEffect, useState } from "react";
import { io } from "socket.io-client";

export default function Queue() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.on("queueUpdated", (data) => {
      setMessages((prev) => [...prev, JSON.stringify(data)]);
    });
  }, []);

  return (
    <>
      <h2>Live Queue</h2>
      {messages.map((m, i) => (
        <p key={i}>{m}</p>
      ))}
    </>
  );
}
