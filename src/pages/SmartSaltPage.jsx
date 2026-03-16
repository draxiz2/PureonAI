import { motion } from 'framer-motion';
import { Award, TrendingUp, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const SmartSaltPage = () => {
  return (
    <div style={{ paddingBottom: '4rem', paddingTop: '6rem' }}>
      
      {/* Header */}
      <section className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem' }}
        >
          O Subproduto <span className="text-gradient">Smart Salt</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ fontSize: '1.2rem', color: 'var(--color-gray)', maxWidth: '800px', margin: '0 auto' }}
        >
          O sal mineral restante da dessalinização ganha nova vida como um ativo industrial e agrícola altamente sustentável.
        </motion.p>
      </section>

      {/* Model Overview */}
      <section className="section" style={{ background: 'var(--color-dark-gray)' }}>
        <div className="container" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '4rem',
          alignItems: 'center'
        }}>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-panel" 
            style={{ 
              height: '400px', 
              padding: '2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              position: 'relative'
            }}
          >
             <h3 style={{ fontSize: '1.5rem', color: 'var(--color-gray)', marginBottom: '1rem' }}>Produção Diária</h3>
             <div style={{ 
               fontSize: '5rem', 
               fontFamily: 'var(--font-heading)', 
               fontWeight: 900,
               color: 'var(--color-white)',
               textShadow: 'var(--neon-glow)',
               lineHeight: 1
             }}>
               14<span style={{ fontSize: '2rem', color: 'var(--color-cyan)' }}> Ton</span>
             </div>
             <p style={{ marginTop: '2rem', color: 'var(--color-light-cyan)', maxWidth: '250px' }}>
               Sal 100% puro e não processado quimicamente, originado pelo calor de nossos servidores.
             </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Eixo de Negócios e Monetização</h2>
            <p style={{ color: 'var(--color-gray)', marginBottom: '2rem', lineHeight: 1.8 }}>
              O Smart Salt funciona como um subsídio natural para o resfriamento ambiental da IA. 
              Indústrias alimentícias, farmacêuticas e agrícolas adquirem esse insumo com um selo 
              exclusivo de pureza e sustentabilidade atestando pegada de carbono negativa.
            </p>
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '2rem' }}>
              <div>
                <b style={{ color: 'var(--color-cyan)', fontSize: '1.2rem', display: 'block' }}><TrendingUp size={20} /> Receita Est.</b>
                R$ 2.1M / mês baseados na operação piloto.
              </div>
              <div>
                <b style={{ color: 'var(--color-cyan)', fontSize: '1.2rem', display: 'block' }}><ShieldCheck size={20} /> Certificação</b>
                Selo "Smart Product Certified" para indústrias clientes.
              </div>
            </div>
            <Link to="/contact" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Seja Parceiro (Investidores & B2B)
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default SmartSaltPage;
