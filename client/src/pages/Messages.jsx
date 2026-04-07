import React, { useState } from "react";
import { dummyConnectionsData, dummyUserData } from "../assets/assets";
import { Send, Image } from "lucide-react";

const Messages = () => {
  const currentUser = dummyUserData;

  const [selectedUser, setSelectedUser] = useState(
    dummyConnectionsData[0]
  );

  const [messages, setMessages] = useState([
    {
      sender: selectedUser._id,
      text: "This is a Samsung Tablet",
      time: "10:11 AM",
      image:
        "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    },
    {
      sender: currentUser._id,
      text: "yo, this tablet is good",
      time: "10:44 AM",
    },
    {
      sender: currentUser._id,
      text: "you can purchase it from amazon",
      time: "10:10 AM",
    },
  ]);

  const [input, setInput] = useState("");
  const [image, setImage] = useState(null);

  const handleSend = () => {
    if (!input && !image) return;

    const newMessage = {
      sender: currentUser._id,
      text: input,
      image: image ? URL.createObjectURL(image) : null,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setImage(null);
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
  };

  return (
    <div className="h-screen flex bg-gray-100">

      {/* LEFT SIDEBAR */}
      <div className="w-72 bg-white border-r p-4">
        <h2 className="font-bold mb-4">Messages</h2>

        {dummyConnectionsData.map((user) => (
          <div
            key={user._id}
            onClick={() => setSelectedUser(user)}
            className={`flex items-center gap-3 p-2 rounded-md cursor-pointer ${
              selectedUser._id === user._id
                ? "bg-gray-100"
                : "hover:bg-gray-50"
            }`}
          >
            <img
              src={user.profile_picture}
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="font-medium">{user.full_name}</p>
              <p className="text-sm text-gray-500">
                @{user.username}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 flex flex-col">

        {/* HEADER */}
        <div className="p-4 border-b bg-white flex items-center gap-3">
          <img
            src={selectedUser.profile_picture}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-semibold">{selectedUser.full_name}</p>
            <p className="text-sm text-gray-500">
              @{selectedUser.username}
            </p>
          </div>
        </div>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${
                msg.sender === currentUser._id
                  ? "justify-end"   // ✅ FIXED
                  : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs p-3 rounded-lg ${
                  msg.sender === currentUser._id
                    ? "bg-indigo-500 text-white" // ✅ SENT
                    : "bg-gray-200"              // ✅ RECEIVED
                }`}
              >
                {msg.text && <p>{msg.text}</p>}

                {msg.image && (
                  <img
                    src={msg.image}
                    className="mt-2 rounded-md"
                  />
                )}

                <p className="text-xs mt-1 opacity-70">
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* INPUT */}
        <div className="p-4 border-t bg-white flex items-center gap-2">

          {/* Image Upload */}
          <label className="cursor-pointer">
            <Image className="w-5 h-5 text-gray-500" />
            <input
              type="file"
              hidden
              onChange={handleImage}
            />
          </label>

          {/* Input */}
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border rounded-md px-3 py-2 outline-none"
          />

          {/* Send */}
          <button
            onClick={handleSend}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-2 rounded-full"
          >
            <Send className="w-4 h-4" />
          </button>

        </div>

      </div>
    </div>
  );
};

export default Messages;