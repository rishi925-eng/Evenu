import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { FiSend, FiPaperclip, FiSmile } from 'react-icons/fi';
import EmojiPicker from 'emoji-picker-react';

const ChatWindow = ({ conversationId, receiverId, currentUserId, receiverName }) => {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Initialize socket connection
    const token = localStorage.getItem('token');
    const newSocket = io(process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000', {
      auth: { token }
    });

    newSocket.on('connect', () => {
      setIsConnected(true);
      console.log('Socket connected');
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
      console.log('Socket disconnected');
    });

    newSocket.on('new_message', (message) => {
      if (message.conversationId === conversationId) {
        setMessages((prev) => [...prev, message]);
        markMessagesAsRead();
      }
    });

    newSocket.on('message_sent', (message) => {
      setMessages((prev) => [...prev, message]);
    });

    newSocket.on('user_typing', ({ conversationId: typingConvId }) => {
      if (typingConvId === conversationId) {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 3000);
      }
    });

    newSocket.on('user_stopped_typing', () => {
      setIsTyping(false);
    });

    setSocket(newSocket);

    // Load messages
    loadMessages();

    return () => {
      newSocket.close();
    };
  }, [conversationId]);

  const loadMessages = async () => {
    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/chat/messages/${conversationId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );
      const data = await response.json();
      if (data.success) {
        setMessages(data.messages);
      }
    } catch (error) {
      console.error('Load messages error:', error);
    }
  };

  const sendMessage = (e) => {
    e.preventDefault();
    
    if (!newMessage.trim() || !socket) return;

    socket.emit('send_message', {
      receiverId,
      message: newMessage,
      messageType: 'text'
    });

    setNewMessage('');
    setShowEmojiPicker(false);
  };

  const handleTyping = () => {
    if (socket) {
      socket.emit('typing_start', { receiverId, conversationId });
      
      setTimeout(() => {
        socket.emit('typing_stop', { receiverId, conversationId });
      }, 1000);
    }
  };

  const markMessagesAsRead = () => {
    if (socket) {
      socket.emit('mark_read', { conversationId });
    }
  };

  const onEmojiClick = (emojiObject) => {
    setNewMessage((prev) => prev + emojiObject.emoji);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="p-4 border-b bg-indigo-600 text-white rounded-t-lg flex items-center justify-between">
        <div>
          <h3 className="font-semibold">{receiverName}</h3>
          <p className="text-xs text-indigo-200">
            {isConnected ? (isTyping ? 'Typing...' : 'Online') : 'Offline'}
          </p>
        </div>
        <div className="w-3 h-3 rounded-full bg-green-400" />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.senderId === currentUserId ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                msg.senderId === currentUserId
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-800'
              }`}
            >
              <p className="text-sm">{msg.message}</p>
              <p className="text-xs mt-1 opacity-70">
                {new Date(msg.createdAt).toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={sendMessage} className="p-4 border-t">
        <div className="flex items-center space-x-2">
          <button
            type="button"
            className="p-2 text-gray-500 hover:text-gray-700"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          >
            <FiSmile size={20} />
          </button>
          
          <input
            type="text"
            value={newMessage}
            onChange={(e) => {
              setNewMessage(e.target.value);
              handleTyping();
            }}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          
          <button
            type="button"
            className="p-2 text-gray-500 hover:text-gray-700"
          >
            <FiPaperclip size={20} />
          </button>
          
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiSend size={20} />
          </button>
        </div>

        {showEmojiPicker && (
          <div className="absolute bottom-20 right-4">
            <EmojiPicker onEmojiClick={onEmojiClick} />
          </div>
        )}
      </form>
    </div>
  );
};

export default ChatWindow;
