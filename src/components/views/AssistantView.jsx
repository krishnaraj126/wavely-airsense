import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  RotateCcw, 
  Copy, 
  Check, 
  ShieldCheck, 
  HelpCircle,
  Cpu,
  User
} from 'lucide-react';
import { generateAssistantResponse } from '../../services/aiAssistantEngine';

export default function AssistantView({ data, currentLocation }) {
  const [messages, setMessages] = useState([
    {
      id: 'init-1',
      sender: 'assistant',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      badge: 'GROUNDED IN LIVE DATA',
      text: `Hello! I am **Aria**, your Clean Air Copilot by Wavely Technologies.\n\n` +
        `I am continuously analyzing the live air quality data for **${currentLocation?.name || 'your area'}**.\n` +
        `Current US AQI is **${data?.usAQI ?? '--'} (${data?.aqiCategory?.name || 'Good'})**, with primary driver **${data?.dominantPollutant || 'PM2.5'}**.\n\n` +
        `How can I assist you with outdoor exercise, home ventilation, family protection, or understanding today's atmospheric readings?`
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const chatBottomRef = useRef(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const quickPrompts = [
    'Can I go for an outdoor run right now?',
    'Should I open my windows today?',
    'What mask should I wear outside?',
    'How do I protect my asthmatic family member?',
    'How can I lower my exposure during commute?',
    'Explain PM2.5 vs PM10 in simple language'
  ];

  const handleSend = (textToSend) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: query
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate smart local inference thinking for 400ms
    setTimeout(() => {
      const context = {
        locationName: currentLocation?.name || 'your area',
        country: currentLocation?.country || '',
        usAQI: data?.usAQI || 45,
        categoryName: data?.aqiCategory?.name || 'Good',
        dominantPollutant: data?.dominantPollutant || 'PM2.5',
        pollutants: data?.pollutants || {},
        weather: data?.weather || {},
        cleanestHour: data?.cleanestHour || null,
        peakHour: data?.peakHour || null
      };

      const resp = generateAssistantResponse(query, context);

      const botMsg = {
        id: `a-${Date.now()}`,
        sender: 'assistant',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        badge: resp.badge,
        text: resp.text
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleCopy = async (id, text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (e) {
      console.warn('Copy fallback:', e);
    }
  };

  const handleClear = () => {
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: 'assistant',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        badge: 'ACTIVE TELEMETRY',
        text: `Conversation cleared. I am grounded in live air quality data for **${currentLocation?.name}** (AQI: ${data?.usAQI}). How can I help?`
      }
    ]);
  };

  // Helper to format basic markdown (bold, headers, lists)
  const renderFormatted = (text) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      if (line.startsWith('### ')) {
        return <h4 key={idx} style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0.6rem 0 0.3rem' }}>{line.slice(4)}</h4>;
      }
      if (line.startsWith('- ')) {
        const parts = line.slice(2).split('**');
        return (
          <li key={idx} style={{ marginLeft: '1.25rem', marginBottom: '0.25rem' }}>
            {parts.map((p, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} style={{ color: 'var(--text-primary)' }}>{p}</strong> : p)}
          </li>
        );
      }
      if (line.trim().length === 0) {
        return <div key={idx} style={{ height: '0.4rem' }} />;
      }
      // General paragraph with bold handling
      const parts = line.split('**');
      return (
        <p key={idx} style={{ margin: '0.2rem 0', lineHeight: 1.5 }}>
          {parts.map((p, pIdx) => pIdx % 2 === 1 ? <strong key={pIdx} style={{ color: 'var(--text-primary)' }}>{p}</strong> : p)}
        </p>
      );
    });
  };

  return (
    <div className="fade-in" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 150px)', minHeight: '600px' }}>
      {/* Top Copilot Bar */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: '1.25rem 1.75rem', 
          borderBottom: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #0D9488 0%, #14B8A6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(20, 184, 166, 0.35)'
          }}>
            <Bot size={22} style={{ color: '#FFFFFF' }} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Aria Clean Air Assistant
              </h2>
              <span className="badge" style={{ background: 'rgba(20, 184, 166, 0.15)', color: 'var(--teal-400)', fontSize: '0.68rem' }}>
                Local Engine
              </span>
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
              Context-grounded in {currentLocation?.name} (AQI {data?.usAQI}) • No external API keys required
            </div>
          </div>
        </div>

        {/* Clear Button */}
        <button
          onClick={handleClear}
          className="btn btn-secondary"
          style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem' }}
          title="Reset conversation"
        >
          <RotateCcw size={14} />
          <span>Reset Chat</span>
        </button>
      </div>

      {/* Architecture Transparency Banner */}
      <div style={{
        padding: '0.55rem 1.5rem',
        background: 'rgba(10, 16, 29, 0.95)',
        borderBottom: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.73rem',
        color: 'var(--text-muted)',
        flexShrink: 0
      }}>
        <Cpu size={14} style={{ color: 'var(--teal-400)', flexShrink: 0 }} />
        <span>
          <strong>Wavely Neural Engine (Client-Side Local Contextual Inference):</strong> Zero external cloud LLM dependency. Answers are calculated in real time using EPA and WHO air quality domain models.
        </span>
      </div>

      {/* Chat Messages Scrollable Area */}
      <div 
        style={{ 
          flex: 1, 
          overflowY: 'auto', 
          padding: '1.5rem', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '1.25rem',
          backgroundColor: '#090E1A'
        }}
      >
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';

          return (
            <div 
              key={msg.id}
              style={{
                display: 'flex',
                gap: '0.75rem',
                alignSelf: isUser ? 'flex-end' : 'flex-start',
                maxWidth: isUser ? '80%' : '88%'
              }}
            >
              {!isUser && (
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--teal-400)',
                  flexShrink: 0
                }}>
                  <Sparkles size={16} />
                </div>
              )}

              <div style={{
                background: isUser ? 'linear-gradient(135deg, #0D9488 0%, #14B8A6 100%)' : 'var(--bg-card)',
                border: isUser ? 'none' : '1px solid var(--border-subtle)',
                borderRadius: isUser ? '16px 16px 4px 16px' : '4px 16px 16px 16px',
                padding: '1rem 1.25rem',
                color: isUser ? '#FFFFFF' : 'var(--text-secondary)',
                fontSize: '0.86rem',
                boxShadow: isUser ? '0 4px 14px rgba(20, 184, 166, 0.25)' : 'var(--shadow-sm)',
                position: 'relative'
              }}>
                {/* Assistant Badge & Controls */}
                {!isUser && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    {msg.badge && (
                      <span className="tag-pill" style={{ fontSize: '0.68rem', padding: '0.1rem 0.5rem' }}>
                        {msg.badge}
                      </span>
                    )}
                    <button
                      onClick={() => handleCopy(msg.id, msg.text)}
                      style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.2rem' }}
                      title="Copy response"
                    >
                      {copiedId === msg.id ? <Check size={14} style={{ color: '#10B981' }} /> : <Copy size={14} />}
                    </button>
                  </div>
                )}

                <div>
                  {isUser ? msg.text : renderFormatted(msg.text)}
                </div>

                <div style={{
                  fontSize: '0.68rem',
                  color: isUser ? 'rgba(255, 255, 255, 0.7)' : 'var(--text-muted)',
                  textAlign: 'right',
                  marginTop: '0.4rem'
                }}>
                  {msg.time}
                </div>
              </div>

              {isUser && (
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'var(--bg-elevated)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-primary)',
                  flexShrink: 0
                }}>
                  <User size={16} />
                </div>
              )}
            </div>
          );
        })}

        {isTyping && (
          <div style={{ display: 'flex', gap: '0.75rem', alignSelf: 'flex-start' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'var(--bg-card)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--teal-400)'
            }}>
              <Sparkles size={16} />
            </div>
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '4px 16px 16px 16px',
              padding: '0.75rem 1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Aria is evaluating atmospheric data</span>
              <span className="pulse-indicator" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--teal-400)' }} />
            </div>
          </div>
        )}

        <div ref={chatBottomRef} />
      </div>

      {/* Suggested Prompt Chips */}
      <div style={{
        padding: '0.6rem 1.5rem',
        background: '#0B111E',
        borderTop: '1px solid var(--border-subtle)',
        display: 'flex',
        gap: '0.5rem',
        overflowX: 'auto',
        whiteSpace: 'nowrap',
        flexShrink: 0
      }}>
        {quickPrompts.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 'var(--radius-full)',
              padding: '0.3rem 0.75rem',
              color: 'var(--text-secondary)',
              fontSize: '0.74rem',
              cursor: 'pointer',
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--teal-400)';
              e.currentTarget.style.color = 'var(--text-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.color = 'var(--text-secondary)';
            }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Box Form */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
        style={{
          padding: '1rem 1.5rem',
          background: '#0D1527',
          borderTop: '1px solid var(--border-subtle)',
          borderRadius: '0 0 var(--radius-lg) var(--radius-lg)',
          display: 'flex',
          gap: '0.75rem',
          alignItems: 'center',
          flexShrink: 0
        }}
      >
        <input
          type="text"
          placeholder={`Ask Aria anything about air quality in ${currentLocation?.name || 'your area'}...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{
            flex: 1,
            padding: '0.75rem 1rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-primary)',
            fontSize: '0.88rem',
            outline: 'none',
            fontFamily: 'var(--font-sans)',
            transition: 'border-color 0.2s ease'
          }}
          onFocus={(e) => { e.target.style.borderColor = 'var(--teal-400)'; }}
          onBlur={(e) => { e.target.style.borderColor = 'var(--border-light)'; }}
        />

        <button
          type="submit"
          disabled={!input.trim()}
          className="btn btn-primary"
          style={{
            padding: '0.75rem 1.25rem',
            opacity: input.trim() ? 1 : 0.5,
            cursor: input.trim() ? 'pointer' : 'not-allowed'
          }}
        >
          <span>Send</span>
          <Send size={15} />
        </button>
      </form>
    </div>
  );
}
