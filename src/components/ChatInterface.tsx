'use client';
import { useState, useRef, useEffect } from 'react';
import styles from './ChatInterface.module.css';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  confidence?: string;
  followups?: string[];
}

interface ChatInterfaceProps {
  initialContext?: string;
}

const STARTER_CHIPS = [
  { en: 'How do I register to vote?', hi: 'वोटर रजिस्ट्रेशन कैसे करें?' },
  { en: 'What is an EVM?', hi: 'ईवीएम क्या है?' },
  { en: 'Election phases kya hoti hain?', hi: 'चुनाव चरण क्या होते हैं?' },
  { en: 'What is NOTA?', hi: 'NOTA क्या है?' },
];

export default function ChatInterface({ initialContext }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showStarters, setShowStarters] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (initialContext) {
      sendMessage(initialContext);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function sendMessage(text: string) {
    if (!text.trim() || isLoading) return;
    setShowStarters(false);

    const userMessage: Message = { role: 'user', content: text.trim() };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok) throw new Error('Failed to get response');
      const data = await res.json();

      const assistantMessage: Message = {
        role: 'assistant',
        content: data.message,
        confidence: data.confidence,
        followups: data.followups,
      };
      setMessages([...updatedMessages, assistantMessage]);
    } catch {
      setMessages([
        ...updatedMessages,
        {
          role: 'assistant',
          content: 'I apologize, I encountered an error. Please try again. If the issue persists, you can reach the ECI Voter Helpline at 1950.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  function handleShare(text: string) {
    const shareText = `📋 Chunav Mitra AI:\n\n${text}\n\n🇮🇳 Har Vote Maayne Rakhta Hai`;
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  }

  const confidenceBadgeClass = (c?: string) => {
    if (c === 'Confirmed by ECI') return styles.badgeEci;
    if (c === 'Varies by State') return styles.badgeState;
    return styles.badgeGeneral;
  };

  return (
    <div className={styles.chatContainer}>
      <div className={styles.messagesArea}>
        {/* Welcome */}
        {messages.length === 0 && (
          <div className={styles.welcome}>
            <div className={styles.welcomeIcon}>🇮🇳</div>
            <h2 className={styles.welcomeTitle}>Namaste! Welcome to Chunav Mitra</h2>
            <p className={styles.welcomeSubtitle}>
              Your trusted guide to understanding Indian elections. Ask me anything about voter registration,
              EVMs, polling day procedures, and more!
            </p>
            <p className={styles.welcomeHindi}>
              भारतीय चुनाव प्रक्रिया के बारे में कुछ भी पूछें — हिंदी या अंग्रेज़ी में!
            </p>
          </div>
        )}

        {/* Starter chips */}
        {showStarters && messages.length === 0 && (
          <div className={styles.starterChips}>
            {STARTER_CHIPS.map((chip, i) => (
              <button key={i} className="chip" onClick={() => sendMessage(chip.en)} style={{ animationDelay: `${i * 0.1}s` }}>
                {chip.en}
              </button>
            ))}
          </div>
        )}

        {/* Messages */}
        {messages.map((msg, i) => (
          <div key={i} className={`${styles.message} ${msg.role === 'user' ? styles.userMessage : styles.assistantMessage} animate-fade-in-up`}>
            {msg.role === 'assistant' && (
              <div className={styles.avatarRow}>
                <span className={styles.avatar}>🤖</span>
                <span className={styles.botName}>Chunav Mitra</span>
                {msg.confidence && (
                  <span className={`${styles.confidenceBadge} ${confidenceBadgeClass(msg.confidence)}`}>
                    {msg.confidence === 'Confirmed by ECI' && '✅ '}
                    {msg.confidence === 'Varies by State' && '📍 '}
                    {msg.confidence}
                  </span>
                )}
              </div>
            )}
            <div className={styles.messageContent}>
              {msg.content.split('\n').map((line, j) => (
                <p key={j}>{line}</p>
              ))}
            </div>
            {msg.role === 'assistant' && (
              <div className={styles.messageActions}>
                <button className={styles.actionBtn} onClick={() => handleShare(msg.content)} title="Share on WhatsApp">
                  📤 Share
                </button>
              </div>
            )}
            {/* Follow-up chips */}
            {msg.role === 'assistant' && msg.followups && msg.followups.length > 0 && (
              <div className={styles.followupChips}>
                {msg.followups.map((f, k) => (
                  <button key={k} className="chip" onClick={() => sendMessage(f)}>{f}</button>
                ))}
              </div>
            )}
          </div>
        ))}

        {/* Typing indicator */}
        {isLoading && (
          <div className={`${styles.message} ${styles.assistantMessage}`}>
            <div className={styles.avatarRow}>
              <span className={styles.avatar}>🤖</span>
              <span className={styles.botName}>Chunav Mitra</span>
            </div>
            <div className={styles.typingIndicator}>
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className={styles.inputArea}>
        <div className={styles.inputWrapper}>
          <textarea
            ref={inputRef}
            className={styles.textInput}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Indian elections... (Hindi ya English)"
            rows={1}
            disabled={isLoading}
          />
          <button
            className={`${styles.sendBtn} ${input.trim() ? styles.sendBtnActive : ''}`}
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
            aria-label="Send message"
          >
            ➤
          </button>
        </div>
        <p className={styles.disclaimer}>Chunav Mitra provides educational info only. For official services, visit <a href="https://nvsp.in" target="_blank" rel="noopener">nvsp.in</a> or call 1950.</p>
      </div>
    </div>
  );
}
