import React from 'react';
import ReactMarkdown from 'react-markdown';
import './ChatMessage.css';

function ChatMessage({ message }) {
  const isUser = message.sender === 'user';
  const alignment = isUser ? 'justify-content-end' : 'justify-content-start';
  const bgClass = isUser ? 'bg-success text-white' : 'bg-light text-dark';
  const avatar = isUser ? '🧑' : '🤖';

  return (
    <div className={`d-flex ${alignment}`}> 
      <div className={`rounded-3 p-2 shadow-sm ${bgClass}`} style={{ maxWidth: '80%' }}>
        <div className="d-flex align-items-center mb-1 gap-2">
          <span>{avatar}</span>
          <strong className="small mb-0">{isUser ? 'You' : 'Assistant'}</strong>
        </div>
        <div className="markdown-content">
          {isUser ? message.text : <ReactMarkdown>{message.text}</ReactMarkdown>}
        </div>
        <div className="text-end small opacity-75 mt-2">{message.timestamp}</div>
      </div>
    </div>
  );
}

export default ChatMessage;
