import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Droplet, Bot } from 'lucide-react';

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Olá! Sou seu assistente Water IA. Como posso ajudar você a entender nosso impacto regenerativo hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Fallback local responses in case API is unavailable
  const getSimulatedResponse = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes('agua') || lower.includes('água') || lower.includes('impacto')) {
      return 'Nossa IA converte o calor do processamento em energia para dessalinizar a água do mar. Geramos cerca de 400.000 litros de água potável por dia para comunidades carentes!';
    }
    if (lower.includes('drop') || lower.includes('preço') || lower.includes('preco')) {
      return 'Blue Drops são nossa moeda de IA. 500 Drops custam $5, e cada interação consome gotas proporcionais à complexidade, convertendo-se diretamente em água gerada.';
    }
    if (lower.includes('sal') || lower.includes('smart salt')) {
      return 'O Smart Salt é nosso subproduto: sal marinho sustentável restante da dessalinização (14 Ton/dia), certificado e vendido para indústrias, bancando nosso resfriamento.';
    }
    if (lower.includes('ibm')) {
      return 'Nossa infraestrutura baseia-se nos poderosos servidores da IBM Cloud. Eles fornecem a capacidade de IA, e nós transformamos o calor deles em vida!';
    }
    return 'Interessante! Cada pergunta sua aqui através da nossa plataforma consome Blue Drops e garante que mais água pura seja gerada. Gostaria de saber mais sobre nossa tecnologia ou preços?';
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsTyping(true);

    try {
      // Try to hit the Vercel API
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      
      if (!res.ok) throw new Error('API route not available');
      
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      // Fallback if running simply through Vite 'npm run dev' without vercel CLI
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: getSimulatedResponse(userMsg) }]);
        setIsTyping(false);
      }, 1000);
      return;
    }
    setIsTyping(false);
  };

  return (
    <div style={{ paddingBottom: '4rem', paddingTop: '6rem', minHeight: '85vh', display: 'flex', flexDirection: 'column' }}>
      <section className="container" style={{ flex: 1, display: 'flex', flexDirection: 'column', maxWidth: '900px', width: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Fale com a <span className="text-gradient">Water IA</span></h1>
          <p style={{ color: 'var(--color-gray)' }}>A infraestrutura IBM conectada à inteligência regenerativa.</p>
        </div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           className="glass-panel"
           style={{
             flex: 1,
             display: 'flex',
             flexDirection: 'column',
             overflow: 'hidden',
             border: '1px solid var(--color-cyan)',
             minHeight: '500px',
             maxHeight: '600px'
           }}
        >
          {/* Header */}
          <div style={{ 
             padding: '1.5rem', 
             background: 'rgba(0, 224, 255, 0.1)', 
             display: 'flex', 
             justifyContent: 'center',
             alignItems: 'center',
             borderBottom: 'var(--glass-border)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bot size={24} color="var(--color-cyan)" />
              <span style={{ fontWeight: 600, fontSize: '1.2rem' }}>Water IA Assistant</span>
            </div>
          </div>

          {/* Messages Area */}
          <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ 
                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%'
              }}>
                <div style={{ 
                  padding: '1rem 1.2rem', 
                  borderRadius: '16px',
                  borderBottomRightRadius: msg.role === 'user' ? '0' : '16px',
                  borderBottomLeftRadius: msg.role === 'assistant' ? '0' : '16px',
                  background: msg.role === 'user' ? 'var(--color-cyan)' : 'var(--color-dark-gray)',
                  color: msg.role === 'user' ? 'var(--color-dark-gray)' : 'var(--color-white)',
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  border: msg.role === 'assistant' ? '1px solid rgba(255,255,255,0.1)' : 'none'
                }}>
                  {msg.content}
                </div>
                {msg.role === 'assistant' && (
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-cyan)', marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Droplet size={12} /> -3 Drops por resposta processada
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div style={{ alignSelf: 'flex-start', padding: '1rem 1.2rem', background: 'var(--color-dark-gray)', borderRadius: '16px', borderBottomLeftRadius: '0' }}>
                <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.5 }} style={{ fontSize: '0.9rem', color: 'var(--color-gray)' }}>
                  Processando via IBM Cloud...
                </motion.div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} style={{ 
            padding: '1.5rem', 
            borderTop: 'var(--glass-border)',
            display: 'flex',
            gap: '1rem',
            background: 'rgba(0,0,0,0.2)'
          }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Como a dessalinização funciona?" 
              style={{
                flex: 1,
                padding: '1rem',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'var(--color-dark-gray)',
                color: 'var(--color-white)',
                outline: 'none',
                fontFamily: 'var(--font-sans)',
                fontSize: '1rem'
              }}
            />
            <button 
              type="submit"
              disabled={!input.trim()}
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '8px',
                background: input.trim() ? 'var(--color-cyan)' : 'var(--color-dark-gray)',
                color: input.trim() ? 'var(--color-dark-gray)' : 'var(--color-gray)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: input.trim() ? 'pointer' : 'default',
                transition: 'all 0.3s'
              }}
            >
              <Send size={24} />
            </button>
          </form>
        </motion.div>
      </section>
    </div>
  );
};

export default ChatbotPage;
