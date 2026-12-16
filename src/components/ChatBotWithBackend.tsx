import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Send, Loader2, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { API_CONFIG } from '@/config/api';
import robotLogo from '@/assets/logos/NDXAI_robot.png';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

// Aquesta versió del ChatBot usa un backend per fer les crides a l'API
// Més segur per a producció perquè no exposa la API key al client
const ChatBotWithBackend = () => {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const starterPrompts = t('chatbot.prompts', { returnObjects: true }) as string[];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Missatge de benvinguda segons l'idioma
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        role: 'assistant',
        content: t('chatbot.welcome'),
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, t, messages.length]);

  const sendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || isLoading) return;

    const userMessage: Message = { role: 'user', content: text };
    const nextHistory = [...messages.filter((m, idx) => m.role !== 'assistant' || idx > 0), userMessage];
    setMessages((prev) => [...prev, userMessage]);
    if (!overrideText) setInput('');
    setIsLoading(true);

    try {
      const BACKEND_URL = API_CONFIG.baseURL;

      const response = await fetch(`${BACKEND_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: nextHistory,
          language: i18n.language.split('-')[0], // 'ca', 'es', o 'en'
        }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error('Too many requests');
        }
        throw new Error('Error en la respuesta del servidor');
      }

      const data = await response.json();
      const assistantMessage: Message = {
        role: 'assistant',
        content: data.content,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: Message = {
        role: 'assistant',
        content: t('chatbot.error'),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const showStarters = messages.length <= 1 && !isLoading && Array.isArray(starterPrompts);

  return (
    <>
      {/* Botó flotant redissenyat: càpsula industrial fosca amb halo cian/blau */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={t('chatbot.title')}
          className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex items-center gap-3 rounded-full p-1.5 sm:pr-5 bg-card/95 dark:bg-slate-950/95 text-foreground dark:text-white border border-primary/35 dark:border-cyan-400/40 shadow-[0_12px_36px_-8px_rgba(37,99,235,0.35)] dark:shadow-[0_12px_36px_-8px_rgba(37,99,235,0.55)] backdrop-blur-xl transition-all duration-300 hover:scale-[1.04] hover:border-primary dark:hover:border-cyan-300/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-primary p-[2px] shadow-inner">
            <span className="flex h-full w-full items-center justify-center rounded-full bg-white overflow-hidden">
              <img
                src={robotLogo}
                alt="NDXai ChatBot"
                className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </span>
            <span
              className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-2 ring-card dark:ring-slate-950"
              aria-hidden="true"
            />
          </span>

          <span className="hidden sm:flex flex-col items-start text-left pr-0.5">
            <span className="inline-flex items-center gap-1.5 text-sm font-display font-semibold tracking-tight text-foreground dark:text-white">
              <Sparkles className="h-3.5 w-3.5 text-primary dark:text-cyan-300" aria-hidden="true" />
              {t('chatbot.launcher')}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-primary dark:text-cyan-300/90">
              {t('chatbot.subtitle')}
            </span>
          </span>
        </button>
      )}

      {/* Finestra del xat */}
      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 sm:bottom-7 sm:right-7 sm:inset-x-auto w-full sm:w-[390px] h-[85dvh] sm:h-[580px] sm:max-h-[82vh] bg-card border-t sm:border border-border/90 rounded-t-2xl sm:rounded-2xl shadow-2xl shadow-black/40 flex flex-col z-50 overflow-hidden animate-fade-in">
          {/* Header industrial fosc: clicar qualsevol punt del header tanca el xat */}
          <div
            role="button"
            tabIndex={0}
            aria-label="Close chat"
            onClick={() => setIsOpen(false)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setIsOpen(false);
              }
            }}
            className="bg-slate-950 hover:bg-slate-900 transition-colors text-white px-4 py-3.5 border-b border-slate-800 flex items-center justify-between cursor-pointer select-none"
          >
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-primary p-[1.5px]">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white overflow-hidden">
                  <img src={robotLogo} alt="NDXai" className="h-8 w-8 object-contain" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-slate-950" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold leading-tight">{t('chatbot.title')}</h3>
                <p className="font-mono text-[11px] text-cyan-300">{t('chatbot.subtitle')}</p>
              </div>
            </div>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </span>
          </div>

          {/* Missatges */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-background/50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[88%] sm:max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    message.role === 'user'
                      ? 'bg-gradient-primary text-primary-foreground rounded-br-md shadow-sm'
                      : 'bg-muted/80 text-foreground border border-border/60 rounded-bl-md'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}

            {showStarters && (
              <div className="flex flex-wrap gap-2 pt-1">
                {starterPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                    className="rounded-xl border border-primary/30 bg-primary/5 px-3 py-1.5 text-left text-xs font-medium text-primary hover:bg-primary/15 transition-colors"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted/80 border border-border/60 px-3.5 py-2.5 rounded-2xl rounded-bl-md">
                  <Loader2 className="h-4 w-4 animate-spin text-primary" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3.5 pb-[max(env(safe-area-inset-bottom),0.875rem)] border-t border-border bg-card">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={t('chatbot.placeholder')}
                className="flex-1 px-4 py-2 text-sm rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
                disabled={isLoading}
              />
              <Button
                onClick={() => sendMessage()}
                disabled={!input.trim() || isLoading}
                size="icon"
                className="rounded-xl bg-gradient-primary hover:opacity-95 shrink-0"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBotWithBackend;
