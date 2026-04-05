import React, { useEffect, useRef, useState } from 'react';
import { askAssistant } from '../services/api';
import uiConfig from '../config/uiConfig';
import { CHAT_TITLE } from '../constants/appConstants';
import ChatMessage from './ChatMessage';

const initialMessages = [
  {
    id: 1,
    sender: 'bot',
    text: 'Hello! I am your company assistant. Ask me anything about our services.',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  },
];

function ChatWidget() {
  const [messages, setMessages] = useState(initialMessages);
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const chatBodyRef = useRef(null);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, isOpen, isLoading]);

  const toggleChat = () => {
    setIsOpen((prev) => !prev);
    setError('');
  };

  const addMessage = (message) => {
    setMessages((prev) => [...prev, message]);
  };

  const handleSend = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError('Please enter a message before sending.');
      return;
    }

    setError('');
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    addMessage(userMessage);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await askAssistant(trimmed);
      addMessage({
        id: Date.now() + 1,
        sender: 'bot',
        text: response.answer || 'Sorry, I could not generate a response right now.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } catch (e) {
      setError('Unable to contact the assistant. Please try again later.');
      addMessage({
        id: Date.now() + 2,
        sender: 'bot',
        text: 'An error occurred while fetching the response.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  const chatWindowStyle = {
    width: `${uiConfig.width}px`,
    height: `${uiConfig.height}px`,
    transition: 'transform 0.25s ease, opacity 0.25s ease',
    transform: isOpen ? 'translateY(0)' : 'translateY(20px)',
    opacity: isOpen ? 1 : 0,
    pointerEvents: isOpen ? 'auto' : 'none',
  };

  const wrapperStyle = {
    position: 'fixed',
    zIndex: 1050,
    bottom: '24px',
    right: '24px',
  };

  return (
    <div style={wrapperStyle}>
      <div className="card shadow" style={chatWindowStyle}>
        <div className="card-header d-flex justify-content-between align-items-center bg-primary text-white">
          <div>
            <strong>{CHAT_TITLE}</strong>
            <div className="small opacity-75">AI Assistant</div>
          </div>
          <button type="button" className="btn btn-sm btn-light" onClick={toggleChat} aria-label="Close chat">
            {isOpen ? '×' : '+'}
          </button>
        </div>

        <div className="card-body d-flex flex-column p-2" style={{ flex: 1, overflow: 'hidden' }}>
          <div
            ref={chatBodyRef}
            className="d-flex flex-column gap-2 overflow-auto px-1"
            style={{ flex: 1, minHeight: 0 }}
          >
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}
            {isLoading && (
              <div className="d-flex align-items-center gap-2 text-muted small">
                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                Typing...
              </div>
            )}
          </div>
        </div>

        <div className="card-footer p-2">
          {error && <div className="alert alert-danger py-2 mb-2">{error}</div>}
          <div className="input-group">
            <textarea
              className="form-control"
              placeholder="Ask your assistant..."
              rows={1}
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isLoading}
            />
            <button className="btn btn-success" type="button" onClick={handleSend} disabled={isLoading}>
              Send
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="btn btn-primary btn-lg rounded-circle shadow-lg mt-2"
        onClick={toggleChat}
        aria-label="Open chat"
        style={{ width: 56, height: 56 }}
      >
        {isOpen ? '−' : '💬'}
      </button>
    </div>
  );
}

export default ChatWidget;
