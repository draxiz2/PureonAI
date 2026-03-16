import { motion } from 'framer-motion';
import { Mail, MapPin, Building } from 'lucide-react';

const ContactPage = () => {
  return (
    <div style={{ paddingBottom: '4rem', paddingTop: '6rem' }}>
      <section className="container">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}
        >
          Entre em <span className="text-gradient">Contato</span>
        </motion.h1>
        <motion.p
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           style={{ color: 'var(--color-gray)', textAlign: 'center', marginBottom: '4rem' }}
        >
          Participe da Era da Inteligência Regenerativa.
        </motion.p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', maxWidth: '1000px', margin: '0 auto' }}>
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Informações Corporativas</h3>
            <p style={{ color: 'var(--color-gray)', marginBottom: '2rem' }}>
              Estamos abertos para parcerias com indústrias que desejam utilizar o Smart Salt, bem como investidores focados em ESG.
            </p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'var(--color-dark-gray)', borderRadius: '12px', color: 'var(--color-cyan)' }}>
                   <Building size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--color-white)' }}>Parceria IBM</h4>
                  <span style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>Operações Globais</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'var(--color-dark-gray)', borderRadius: '12px', color: 'var(--color-cyan)' }}>
                   <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--color-white)' }}>E-mail</h4>
                  <span style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>contact@pureonia.com</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'var(--color-dark-gray)', borderRadius: '12px', color: 'var(--color-cyan)' }}>
                   <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--color-white)' }}>Sede Piloto</h4>
                  <span style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>São Paulo & Costa do Brasil</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, x: 30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.3 }}
             className="glass-panel"
             style={{ padding: '2rem' }}
          >
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                 <div style={{ flex: 1 }}>
                   <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-gray)' }}>Nome</label>
                   <input type="text" placeholder="Seu nome" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'var(--color-dark-gray)', color: 'var(--color-white)',  fontFamily: 'var(--font-sans)' }} />
                 </div>
                 <div style={{ flex: 1 }}>
                   <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-gray)' }}>Empresa</label>
                   <input type="text" placeholder="Sua empresa" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'var(--color-dark-gray)', color: 'var(--color-white)', fontFamily: 'var(--font-sans)' }} />
                 </div>
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-gray)' }}>E-mail Corporativo</label>
                <input type="email" placeholder="email@empresa.com" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'var(--color-dark-gray)', color: 'var(--color-white)', fontFamily: 'var(--font-sans)' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-gray)' }}>Interesse</label>
                <select style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'var(--color-dark-gray)', color: 'var(--color-white)', fontFamily: 'var(--font-sans)' }}>
                  <option>Parceria B2B (Smart Salt)</option>
                  <option>Investimento ESG</option>
                  <option>API & Integração de Drops</option>
                  <option>Outros</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--color-gray)' }}>Mensagem</label>
                <textarea rows="4" placeholder="Como podemos transformar o futuro juntos?" style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: 'var(--color-dark-gray)', color: 'var(--color-white)', fontFamily: 'var(--font-sans)', resize: 'vertical' }}></textarea>
              </div>

              <button type="button" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                Enviar Mensagem
              </button>
            </form>
          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default ContactPage;
