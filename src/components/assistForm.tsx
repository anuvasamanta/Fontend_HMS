

"use client";


import React, { useState, useEffect, useRef } from 'react';
import io, { Socket } from 'socket.io-client';
import { Button, Form } from "react-bootstrap";
import Image from "next/image";
import { FcAssistant } from "react-icons/fc";
import "../style/assist.css";

interface Message {
  sender: string;
  message: string;
  timestamp: Date;
  isSent: boolean;
}

interface RoomInfo {
  name: string;
  clients: number;
}

const AssistForm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [patientId, setPatientId] = useState('001');
  const [patientName, setPatientName] = useState('Patient');
  const [staffId, setStaffId] = useState('69249283c80346fb3fb236f0');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const toggleChat = () => setIsOpen(!isOpen);

  useEffect(() => {
    if (!isOpen) return;

    // Connect to Socket.IO server
    const newSocket = io('http://localhost:8400', {
      withCredentials: true,
      transports: ['websocket', 'polling']
    });
    
    setSocket(newSocket);
    
    // Connection events
    newSocket.on('connect', () => {
      console.log('✅ Connected to server:', newSocket.id);
      setIsConnected(true);
      
      // Join as patient
      newSocket.emit('patient-join', {
        patientId: patientId,
        name: patientName
      });
    });
    
    newSocket.on('disconnect', () => {
      console.log('❌ Disconnected from server');
      setIsConnected(false);
    });
    
    newSocket.on('connect_error', (error) => {
      console.error('❌ Connection error:', error);
      setIsConnected(false);
    });
    
    newSocket.on('connected', (data) => {
      console.log('🔌 Server connected:', data);
    });
    
    newSocket.on('patient-joined', (data) => {
      console.log('✅ Patient joined:', data);
    });
    
    // Listen for messages from staff
    newSocket.on('message-from-staff', (data: any) => {
      console.log('📩 Message from staff:', data);
      setMessages(prev => [...prev, {
        sender: data.staffName || `Staff ${data.staffId}`,
        message: data.message,
        timestamp: new Date(data.timestamp),
        isSent: false
      }]);
    });
    
    newSocket.on('message-sent', (data: any) => {
      console.log('📤 Message sent confirmation:', data);
    });
    
    newSocket.on('user-typing', (data: any) => {
      if (data.userId === staffId) {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 1000);
      }
    });
    
    newSocket.on('error', (data: any) => {
      console.error('❌ Socket error:', data);
      alert('Error: ' + data.message);
    });
    
    // Clean up on unmount or when chat closes
    return () => {
      if (newSocket) {
        newSocket.close();
      }
    };
  }, [isOpen, patientId, patientName, staffId]);
  
  useEffect(() => {
    // Scroll to bottom when new message arrives
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
  
  const sendMessage = () => {
    if (!socket || !inputMessage.trim()) return;
    
    if (!staffId) {
      alert('Please enter a staff ID');
      return;
    }
    
    if (!isConnected) {
      alert('Not connected to server');
      return;
    }
    
    // Clean staff ID before sending
    const cleanStaffId = staffId.replace('staff-', '').trim();
    
    console.log('📤 Sending to staff:', cleanStaffId);
    
    // Send message to staff
    socket.emit('patient-to-staff', {
      staffId: cleanStaffId,
      patientId: patientId,
      patientName: patientName,
      message: inputMessage
    });
    
    // Add to local messages
    setMessages(prev => [...prev, {
      sender: 'You',
      message: inputMessage,
      timestamp: new Date(),
      isSent: true
    }]);
    
    setInputMessage('');
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage();
      e.preventDefault();
    } else if (socket && staffId) {
      // Clean staff ID for room target
      const cleanStaffId = staffId.replace('staff-', '').trim();
      // Send typing indicator
      socket.emit('typing', {
        target: `staff-${cleanStaffId}`,
        isTyping: true,
        userId: patientId
      });
    }
  };

  const handleQuickOption = (option: string) => {
    setInputMessage(option);
  };

  return (
    <>
      {/* Floating Circular Button */}
      <div className="floating-btn" onClick={toggleChat}>
        <FcAssistant className="assistant-icon" />
        {messages.length > 0 && (
          <span className="message-notification">{messages.length}</span>
        )}
      </div>

      {/* Slide-in Chat Window */}
      <div className={`chat-window ${isOpen ? "open" : ""}`}>
        <div className="chat-header">
          <div className="d-flex align-items-center gap-2">
            <Image
              src="/asserts/apollo-logo-white.svg"
              alt="Apollo Assist"
              width={35}
              height={35}
            />
            <div>
              <h5 className="m-0 text-white">Medical Chat Support</h5>
              <div className="connection-status">
                <span className={`status-dot ${isConnected ? 'connected' : 'disconnected'}`}></span>
                <small className="text-white">
                  {isConnected ? 'Connected' : 'Disconnected'}
                </small>
              </div>
            </div>
          </div>
          <button className="close-btn" onClick={toggleChat}>
            ✕
          </button>
        </div>

        <div className="chat-body">
          {messages.length === 0 ? (
            <>
              <p className="intro">
                Hi, I'm <strong>Medical Support</strong>, your personal support for all
                medical needs. How can I help you?
              </p>

              <div className="chat-options">
                <button 
                  className="chat-option-btn"
                  onClick={() => handleQuickOption("I need to speak with a doctor")}
                >
                  Speak with a doctor
                </button>
                <button 
                  className="chat-option-btn"
                  onClick={() => handleQuickOption("I want to book an appointment")}
                >
                  Book appointment
                </button>
                <button 
                  className="chat-option-btn"
                  onClick={() => handleQuickOption("I have a medical question")}
                >
                  Medical question
                </button>
                <button 
                  className="chat-option-btn"
                  onClick={() => handleQuickOption("Emergency assistance")}
                >
                  Emergency
                </button>
              </div>
            </>
          ) : (
            <div className="messages-container">
              {messages.map((msg, index) => (
                <div 
                  key={index} 
                  className={`message ${msg.isSent ? 'sent' : 'received'}`}
                >
                  <div className="message-header">
                    <strong>{msg.sender}</strong>
                    <span>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="message-content">{msg.message}</div>
                </div>
              ))}
              {isTyping && (
                <div className="typing-indicator">
                  Staff is typing...
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}

          <Form className="chat-input" onSubmit={(e) => { e.preventDefault(); sendMessage(); }}>
            <div className="staff-id-input" style={{ marginBottom: '10px' }}>
              <small className="text-muted">Staff ID:</small>
              <Form.Control
                type="text"
                value={staffId}
                onChange={(e) => {
                  const input = e.target.value;
                  const cleaned = input.replace('staff-', '').trim();
                  setStaffId(cleaned);
                }}
                size="sm"
                placeholder="Staff ID"
                className="mb-1"
              />
            </div>
            <div className="input-group">
              <Form.Control
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="input-box"
                disabled={!isConnected}
              />
              <Button 
                variant="primary" 
                className="send-btn"
                onClick={sendMessage}
                disabled={!isConnected || !inputMessage.trim()}
              >
                ➤
              </Button>
            </div>
          </Form>
        </div>

        <div className="chat-footer">
          <small>
            Patient ID: <strong>{patientId}</strong> • 
            Status: <strong className={isConnected ? 'text-success' : 'text-danger'}>
              {isConnected ? 'Online' : 'Offline'}
            </strong>
          </small>
        </div>
      </div>

      <style jsx>{`
        .floating-btn {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 15px rgba(0,0,0,0.2);
          z-index: 1000;
          transition: transform 0.3s;
        }
        
        .floating-btn:hover {
          transform: scale(1.1);
        }
        
        .assistant-icon {
          font-size: 30px;
          color: white;
        }
        
        .message-notification {
          position: absolute;
          top: -5px;
          right: -5px;
          background: #f44336;
          color: white;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          font-size: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .chat-window {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 350px;
          height: 500px;
          background: white;
          border-radius: 15px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.2);
          display: flex;
          flex-direction: column;
          z-index: 999;
          transform: translateX(400px);
          transition: transform 0.3s ease-in-out;
          overflow: hidden;
        }
        
        .chat-window.open {
          transform: translateX(0);
        }
        
        .chat-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-radius: 15px 15px 0 0;
        }
        
        .close-btn {
          background: none;
          border: none;
          color: white;
          font-size: 20px;
          cursor: pointer;
          padding: 0;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: background 0.3s;
        }
        
        .close-btn:hover {
          background: rgba(255,255,255,0.2);
        }
        
        .connection-status {
          display: flex;
          align-items: center;
          gap: 5px;
          margin-top: 2px;
        }
        
        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        
        .status-dot.connected {
          background: #4CAF50;
        }
        
        .status-dot.disconnected {
          background: #f44336;
        }
        
        .chat-body {
          flex: 1;
          padding: 20px;
          overflow-y: auto;
          background: #f8f9fa;
        }
        
        .intro {
          color: #666;
          font-size: 14px;
          margin-bottom: 20px;
          line-height: 1.5;
        }
        
        .chat-options {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 20px;
        }
        
        .chat-option-btn {
          background: white;
          border: 1px solid #e9ecef;
          border-radius: 8px;
          padding: 12px;
          text-align: left;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 14px;
          color: #333;
        }
        
        .chat-option-btn:hover {
          background: #f1f3f4;
          border-color: #667eea;
          transform: translateY(-2px);
        }
        
        .messages-container {
          height: 300px;
          overflow-y: auto;
          margin-bottom: 15px;
          padding-right: 5px;
        }
        
        .message {
          margin-bottom: 10px;
          padding: 10px;
          border-radius: 10px;
          max-width: 80%;
          word-wrap: break-word;
        }
        
        .message.sent {
          background: #4CAF50;
          color: white;
          margin-left: auto;
          border-bottom-right-radius: 0;
        }
        
        .message.received {
          background: white;
          color: #333;
          border: 1px solid #e9ecef;
          margin-right: auto;
          border-bottom-left-radius: 0;
        }
        
        .message-header {
          font-size: 11px;
          opacity: 0.8;
          margin-bottom: 5px;
          display: flex;
          justify-content: space-between;
        }
        
        .message-content {
          font-size: 14px;
          line-height: 1.4;
        }
        
        .typing-indicator {
          font-style: italic;
          color: #666;
          font-size: 12px;
          padding: 5px 0;
          animation: pulse 1.5s infinite;
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        
        .chat-input {
          margin-top: auto;
        }
        
        .input-group {
          display: flex;
          gap: 5px;
        }
        
        .input-box {
          flex: 1;
          border: 1px solid #ddd;
          border-radius: 20px;
          padding: 10px 15px;
          font-size: 14px;
        }
        
        .input-box:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
        }
        
        .send-btn {
          border-radius: 50%;
          width: 40px;
          height: 40px;
          padding: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
        }
        
        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        
        .staff-id-input {
          background: #f8f9fa;
          padding: 8px;
          border-radius: 8px;
          border: 1px solid #e9ecef;
        }
        
        .staff-id-input input {
          background: white;
          border: 1px solid #ddd;
          font-size: 12px;
        }
        
        .chat-footer {
          padding: 10px 15px;
          background: #f8f9fa;
          border-top: 1px solid #e9ecef;
          text-align: center;
          font-size: 12px;
          color: #666;
          border-radius: 0 0 15px 15px;
        }
        
        @media (max-width: 768px) {
          .chat-window {
            width: 100%;
            height: 100%;
            bottom: 0;
            right: 0;
            border-radius: 0;
          }
          
          .floating-btn {
            bottom: 10px;
            right: 10px;
          }
        }
      `}</style>
    </>
  );
};

export default AssistForm;