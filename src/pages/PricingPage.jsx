import { motion } from 'framer-motion';
import { Droplet, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PricingPage = () => {
  return (
    <div style={{ paddingBottom: '4rem', paddingTop: '6rem' }}>
      
      {/* Header */}
      <section className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem' }}
        >
          O Sistema <span className="text-gradient">Blue Drops</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ fontSize: '1.2rem', color: 'var(--color-gray)', maxWidth: '800px', margin: '0 auto' }}
        >
          A cada interação com a Pureon IA, você contribui com a hidratação do planeta. 
          Use Drops como créditos computacionais baseados em regeneração ambiental.
        </motion.p>
      </section>

      {/* Pricing Cards */}
      <section className="section" style={{ background: 'var(--color-dark-gray)' }}>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem',
            alignItems: 'center'
          }}>
            
            {/* Free Tier */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel"
              style={{ padding: '3rem 2rem', borderTop: '4px solid var(--color-gray)' }}
            >
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Trial Sustentável</h3>
              <p style={{ color: 'var(--color-gray)', marginBottom: '2rem', minHeight: '48px' }}>Experimente a inteligência regenerativa grátis.</p>
              <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '2rem', color: 'var(--color-white)' }}>
                $0
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--color-light-cyan)' }}>
                  <Check size={18} color="var(--color-cyan)" /> 6 perguntas diárias (Grátis)
                </li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--color-gray)' }}>
                  <Check size={18} color="var(--color-cyan)" /> Painel basal de impacto
                </li>
              </ul>
              <button className="btn btn-secondary" style={{ width: '100%' }}>Começar Grátis</button>
            </motion.div>

            {/* Popular Tier (Drops) */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="glass-panel"
              style={{ 
                padding: '3rem 2rem', 
                borderTop: '4px solid var(--color-cyan)',
                transform: 'scale(1.05)',
                boxShadow: 'var(--neon-glow)',
                position: 'relative',
                zIndex: 10
              }}
            >
              <div style={{ position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', background: 'var(--color-cyan)', color: 'var(--color-dark-gray)', padding: '0.2rem 1rem', borderRadius: '20px', fontWeight: 700, fontSize: '0.8rem' }}>
                RECOMENDADO
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Blue Drops</h3>
              <p style={{ color: 'var(--color-gray)', marginBottom: '2rem', minHeight: '48px' }}>500 Drops para uso flexível. ~30 Drops por interação complexa.</p>
              <div style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '2rem', color: 'var(--color-white)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                $5 <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--color-gray)' }}>/ 500 Gotas</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--color-light-cyan)' }}>
                  <Check size={18} color="var(--color-cyan)" /> Acesso completo à IA IBM
                </li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--color-light-cyan)' }}>
                  <Check size={18} color="var(--color-cyan)" /> ~16 interações completas
                </li>
                <li style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--color-light-cyan)' }}>
                  <Check size={18} color="var(--color-cyan)" /> Tracking social (painel avançado)
                </li>
              </ul>
              <button className="btn btn-primary" style={{ width: '100%' }}>Adquirir Drops</button>
            </motion.div>

          </div>
        </div>
      </section>
      
      {/* Detail */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
           <h3 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Como a Matemática Funciona?</h3>
           <p style={{ color: 'var(--color-gray)', maxWidth: '750px', margin: '0 auto 2rem auto', lineHeight: 1.8 }}>
             Diferente de sistemas convencionais, 1 Drop da Pureon = X ml de água cristalina garantida. 
             Ao pagar pelos Drops, você não apenas compra poder computacional provido pela IBM Cloud, 
             mas financia as despesas de bombeamento e tratamento que transformam calor cibernético em saúde humana.
           </p>
           <Link to="/dashboard" className="btn btn-secondary">
             Veja a Simulação do Dashboard <ArrowRight size={20} />
           </Link>
        </div>
      </section>

    </div>
  );
};

export default PricingPage;
