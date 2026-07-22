import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'bot',
      text: 'Namaste! Welcome to Kanha Collection Support. How can we help you today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presetQuestions = [
    'Track my order',
    'Return policy for clothing',
    'Discount code rules',
    'Contact customer care'
  ];

  const getBotResponse = (input: string): string => {
    const text = input.toLowerCase();
    if (text.includes('track') || text.includes('order')) {
      return 'You can track your order using the tracking ID sent to your email or mobile. Standard delivery takes 3-5 business days across India.';
    }
    if (text.includes('return') || text.includes('exchange') || text.includes('saree')) {
      return 'We offer an easy 7-day hassle-free return and exchange policy on all unworn clothes. Ensure tags are intact. Sarees must not have been draped or customized.';
    }
    if (text.includes('discount') || text.includes('coupon') || text.includes('code')) {
      return 'Use discount code KANHA15 at checkout to receive 15% off on orders above ₹4999. New accounts get free shipping on their first order!';
    }
    if (text.includes('contact') || text.includes('care') || text.includes('phone') || text.includes('support')) {
      return 'You can contact our support team at support@kanhacollection.com or call us at +91 98765 43210 (Mon-Sat, 9 AM - 6 PM).';
    }
    if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
      return 'Hello there! Let me know if you are looking for sizing details, order updates, or custom ethnic wear styling!';
    }
    return "Thank you for reaching out to us. We have received your query. An agent from the Kanha Collection team will connect with you shortly.";
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const newMsg: ChatMessage = {
      id: `msg-u-${Date.now()}`,
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate bot thinking/typing
    setTimeout(() => {
      const botResponseText = getBotResponse(text);
      const botMsg: ChatMessage = {
        id: `msg-b-${Date.now()}`,
        sender: 'bot',
        text: botResponseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div style={{ position: 'fixed', bottom: '80px', right: '24px', zIndex: 95 }}>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="btn-accent"
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-lg)',
            cursor: 'pointer',
            padding: 0,
            border: 'none'
          }}
        >
          <MessageCircle size={28} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="glass animate-fade-in" 
          style={{
            width: '350px',
            height: '480px',
            borderRadius: 'var(--radius-lg)',
            boxShadow: 'var(--shadow-xl)',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            backgroundColor: 'var(--bg-secondary)'
          }}
        >
          {/* Header */}
          <div style={{
            backgroundColor: 'var(--primary)',
            color: '#fff',
            padding: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Bot size={20} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <h4 style={{ fontSize: '15px', fontWeight: 600 }}>Kanha Assistant</h4>
                <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)' }}>Online • Quick Replies</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              style={{ color: '#fff', padding: '4px' }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Area */}
          <div style={{
            flex: 1,
            padding: '16px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            backgroundColor: 'var(--bg-primary)'
          }}>
            {messages.map((msg) => (
              <div 
                key={msg.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end',
                  flexDirection: msg.sender === 'bot' ? 'row' : 'row-reverse',
                  maxWidth: '80%'
                }}
              >
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: msg.sender === 'bot' ? 'var(--primary-light)' : 'var(--accent)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '10px',
                  flexShrink: 0
                }}>
                  {msg.sender === 'bot' ? <Bot size={14} /> : <User size={14} />}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <div style={{
                    padding: '10px 14px',
                    borderRadius: msg.sender === 'bot' ? '0px 12px 12px 12px' : '12px 0px 12px 12px',
                    backgroundColor: msg.sender === 'bot' ? '#fff' : 'var(--primary)',
                    color: msg.sender === 'bot' ? 'var(--text-primary)' : '#fff',
                    fontSize: '13.5px',
                    boxShadow: 'var(--shadow-sm)',
                    lineHeight: '1.4',
                    border: msg.sender === 'bot' ? '1px solid var(--border-color)' : 'none'
                  }}>
                    {msg.text}
                  </div>
                  <span style={{
                    fontSize: '9px',
                    color: 'var(--text-muted)',
                    alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end'
                  }}>
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', paddingLeft: '36px' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <span className="dot" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-muted)', borderRadius: '50%', animation: 'pulse-soft 1s infinite' }}></span>
                  <span className="dot" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-muted)', borderRadius: '50%', animation: 'pulse-soft 1s infinite 0.2s' }}></span>
                  <span className="dot" style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-muted)', borderRadius: '50%', animation: 'pulse-soft 1s infinite 0.4s' }}></span>
                </div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Assistant is typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick FAQ selection */}
          <div style={{
            padding: '10px',
            display: 'flex',
            gap: '6px',
            overflowX: 'auto',
            borderTop: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-secondary)',
            whiteSpace: 'nowrap'
          }}>
            {presetQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--accent)',
                  fontSize: '11.5px',
                  color: 'var(--accent)',
                  fontWeight: 500,
                  backgroundColor: 'var(--accent-light)',
                  transition: 'var(--transition-fast)'
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Footer Input */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            style={{
              padding: '12px',
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              gap: '8px',
              backgroundColor: 'var(--bg-secondary)'
            }}
          >
            <input
              type="text"
              placeholder="Ask anything..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              style={{
                flex: 1,
                padding: '8px 12px',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                fontSize: '13px'
              }}
            />
            <button 
              type="submit" 
              className="btn btn-accent" 
              style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-md)',
                padding: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
