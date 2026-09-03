"use client";
import { useState } from "react";
import ChatWindow from "./ChatWindow";
import { MessageCircle, X } from "lucide-react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Chat Window */}
      {open && (
        <div style={{
          position: "fixed",
          bottom: "90px",
          right: "24px",
          width: "380px",
          height: "550px",
          borderRadius: "24px",
          overflow: "hidden",
          zIndex: 1000,
          display: "flex",
          flexDirection: "column",
          background: "#080810",
          border: "1px solid rgba(108,99,255,0.2)",
          boxShadow: "0 25px 80px rgba(0,0,0,0.6), 0 0 40px rgba(108,99,255,0.15)",
          animation: "widgetOpen 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        }}>
          <ChatWindow />
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          width: "56px",
          height: "56px",
          borderRadius: "18px",
          background: "linear-gradient(135deg, #6C63FF, #00D4FF)",
          border: "none",
          cursor: "pointer",
          zIndex: 1001,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 30px rgba(108,99,255,0.5)",
          transition: "all 0.3s ease",
        }}
      >
        {open ? <X size={22} color="white" /> : <MessageCircle size={22} color="white" />}
      </button>

      <style>{`
        @keyframes widgetOpen {
          from { opacity: 0; transform: scale(0.8) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </>
  );
}