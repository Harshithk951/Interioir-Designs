import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { X, MessageCircle, Send, Loader2, Sparkles } from 'lucide-react';
import { COMPANY_INFO, SERVICES, PROJECTS } from '../content';

const GeminiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: `Hello! I'm Aura, your AI design assistant. How can I help you transform your space today?` }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("API Key not found");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const context = `
        You are "Aura", the AI Design Consultant for AuraSpace Interiors, a premium interior design firm in Hyderabad, India.
        
        Company Details:
        Name: ${COMPANY_INFO.name}
        Location: ${COMPANY_INFO.address}
        Experience: ${COMPANY_INFO.experience} years, ${COMPANY_INFO.projectsCompleted} projects.
        Phone: ${COMPANY_INFO.phone}
        Email: ${COMPANY_INFO.email}

        Services:
        ${SERVICES.map(s => `- ${s.title}: ${s.shortDescription}`).join('\n')}

        Portfolio Highlights:
        ${PROJECTS.map(p => `- ${p.title} (${p.type}): ${p.outcome}`).join('\n')}

        Style: Modern Minimalism, Functional Luxury.
        Tone: Sophisticated, helpful, professional, inviting.
        
        Your goal is to answer questions about interior design, suggest styles based on user queries, and encourage them to book a consultation for AuraSpace services.
        Keep answers concise (under 100 words) and actionable.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [
            { role: 'user', parts: [{ text: context + "\n\nUser Question: " + userMessage }] }
        ],
      });

      const responseText = response.text || "I'm sorry, I couldn't generate a response. Please try again or contact our team directly.";

      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm having trouble connecting to the design server right now. Please call us at " + COMPANY_INFO.phone + " for immediate assistance." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      {/* Chat Window */}
      <div 
        className={`bg-white rounded-t-lg rounded-bl-lg shadow-2xl w-80 sm:w-96 mb-4 overflow-hidden border border-accent/20 transition-all duration-300 origin-bottom-right pointer-events-auto ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-90 translate-y-10'
        }`}
        style={{ display: isOpen ? 'flex' : 'none', flexDirection: 'column', maxHeight: '500px' }}
      >
        {/* Header */}
        <div className="bg-primary text-white p-4 flex justify-between items-center shadow-md">
          <div className="flex items-center gap-2">
            <Sparkles size={18} className="text-accent" />
            <span className="font-serif font-semibold tracking-wide">Aura Design AI</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="hover:bg-white/10 p-1 rounded transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 bg-stone-50 space-y-4 h-80">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-br-none' 
                    : 'bg-white border border-stone-100 text-stone-800 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
             <div className="flex justify-start">
               <div className="bg-white border border-stone-100 p-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-2">
                 <Loader2 size={14} className="animate-spin text-accent" />
                 <span className="text-xs text-stone-500 font-medium">Aura is thinking...</span>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 bg-white border-t border-stone-100 flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about design styles..."
            className="flex-1 text-sm outline-none px-3 py-2 text-stone-800 bg-stone-50 rounded-full border border-transparent focus:border-accent/50 focus:bg-white transition-all placeholder:text-stone-400"
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !inputValue.trim()}
            className="p-3 bg-accent text-white rounded-full hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <Send size={16} />
          </button>
        </div>
      </div>

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto h-14 w-14 bg-primary text-white rounded-full shadow-lg hover:bg-stone-800 transition-all duration-300 flex items-center justify-center group hover:scale-110 border-2 border-white/10"
        aria-label="Open Design Assistant"
      >
        <span className="absolute -top-1 -right-1 h-3 w-3 bg-accent rounded-full animate-pulse border-2 border-white"></span>
        {isOpen ? <X size={24} /> : <MessageCircle size={24} className="group-hover:rotate-12 transition-transform" />}
      </button>
    </div>
  );
};

export default GeminiAssistant;