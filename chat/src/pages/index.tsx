// apps/chat/src/pages/index.tsx
import { useState } from "react";
import { FaPaperPlane, FaFileAlt, FaSearch } from "react-icons/fa";

const contacts = [
  { id: 1, name: "Dr. Harshita", lastMessage: "Hey! How are you doing today?", time: "12:14 PM" },
  { id: 2, name: "Suresh Vuyyala", lastMessage: "Can we meet tomorrow?", time: "11:45 AM" },
  { id: 3, name: "Anil Reddy", lastMessage: "Got your email, thanks!", time: "10:10 AM" },
  { id: 4, name: "Meena", lastMessage: "Let’s catch up soon!", time: "9:22 AM" },
];

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState(contacts[0]);
  const [message, setMessage] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { sender: "them", text: "Hey! How are you doing today?" },
    { sender: "me", text: "I'm doing great, thanks for asking!" },
  ]);

  const handleSend = () => {
    if (!message.trim()) return;
    setChatMessages([...chatMessages, { sender: "me", text: message }]);
    setMessage("");
  };

  return (
    <div className="h-screen w-full flex flex-row bg-gray-100">
      {/* LEFT SIDEBAR */}
      <div className="w-1/3 bg-white border-r shadow-sm flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">Chats</h2>
          <div className="relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search contacts..."
              className="w-full pl-10 pr-3 py-2 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
        </div>

        <div className="overflow-y-auto flex-1">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              onClick={() => setSelectedChat(contact)}
              className={`px-4 py-3 cursor-pointer hover:bg-blue-50 border-b transition ${
                selectedChat.id === contact.id ? "bg-blue-100" : ""
              }`}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-gray-800">{contact.name}</h3>
                <span className="text-xs text-gray-500">{contact.time}</span>
              </div>
              <p className="text-sm text-gray-600 truncate mt-1">
                {contact.lastMessage}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CHAT AREA */}
      <div className=" flex-1 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Header */}
        <div className="p-4 border-b bg-white shadow-sm flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-lg text-gray-800">
              {selectedChat.name}
            </h3>
            <p className="text-xs text-gray-500">Online</p>
          </div>
          <FaFileAlt className="text-gray-500" size={22} />
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col space-y-3">
          {chatMessages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === "me" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl shadow-sm ${
                  msg.sender === "me"
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-white text-gray-800 rounded-bl-none"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t flex items-center gap-3">
          <input
            type="text"
            placeholder="Type your message..."
            className="flex-1 border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            onClick={handleSend}
            className="bg-blue-500 text-white p-3 rounded-full hover:bg-blue-600 transition"
          >
            <FaPaperPlane size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
