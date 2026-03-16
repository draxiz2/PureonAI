import { motion } from 'framer-motion';
import { ArrowRight, Droplet, Activity, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div style={{ paddingBottom: '4rem' }}>
      
      {/* Hero Section */}
      <section style={{ 
        minHeight: '90vh', 
        display: 'flex', 
        alignItems: 'center', 
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated Background */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: -1,
          background: 'radial-gradient(circle at 50% 50%, rgba(0, 224, 255, 0.1) 0%, transparent 70%)',
        }}>
          {/* Decorative elements representing servers and water */}
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              opacity: [0.3, 0.6, 0.3]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: 'absolute',
              top: '20%',
              right: '10%',
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, var(--color-cyan) 0%, transparent 70%)',
              filter: 'blur(50px)',
              opacity: 0.3
            }}
          />
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ maxWidth: '800px' }}
          >
            <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', marginBottom: '1.5rem', lineHeight: 1.1 }}>
              Pureon <span className="text-gradient">IA</span><br/>
              Onde Pensar<br/>
              <span style={{ color: 'var(--color-cyan)' }}>Cura o Planeta</span>
            </h1>
            <p style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', color: 'var(--color-light-cyan)', marginBottom: '2rem', maxWidth: '600px' }}>
              Processar dados. Gerar vida. Transformar o futuro.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--color-gray)', marginBottom: '3rem', maxWidth: '600px', lineHeight: 1.8 }}>
              Cada operação de IA resfria processadores com água do mar,
              gera água potável e transforma resíduos em recursos num modelo impulsionado pela IBM.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button className="btn btn-primary" onClick={() => window.scrollTo(0, 800)}>
                Conheça a IA <ArrowRight size={20} />
              </button>
              <Link to="/impact" className="btn btn-secondary">
                Ver o Impacto
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="section" style={{ background: 'var(--color-dark-gray)' }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>A Sede Invisível da <span className="text-gradient">Inteligência Artificial</span></h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--color-gray)', maxWidth: '800px', margin: '0 auto' }}>
              Hoje, cada 20 perguntas em IA consomem cerca de 500ml de água doce
              para resfriar data centers. Milhões de litros evaporam diariamente para manter sistemas funcionando.
              <br/><br/>
              <strong style={{ color: 'var(--color-white)' }}>Nossa solução transfere essa demanda para o oceano.</strong>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section">
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem' 
          }}>
            {[
              {
                icon: <Droplet size={40} color="var(--color-cyan)" />,
                title: "Resfriamento Oceânico",
                desc: "Utiliza água do mar para resfriar data centers, eliminando completamente o consumo de água doce."
              },
              {
                icon: <Activity size={40} color="var(--color-cyan)" />,
                title: "Dessalinização Térmica",
                desc: "O calor do processamento captura e produz água potável para comunidades carentes."
              },
              {
                icon: <Zap size={40} color="var(--color-cyan)" />,
                title: "Smart Salt",
                desc: "O sal da dessalinização torna-se um produto premium sustentável, monetizando o subproduto."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="glass-panel"
                style={{ padding: '2.5rem', textAlign: 'center' }}
              >
                <div className="animate-float" style={{ marginBottom: '1.5rem', display: 'inline-block' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ color: 'var(--color-gray)', lineHeight: 1.6 }}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="section" style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(180deg, transparent 0%, rgba(0, 69, 139, 0.2) 100%)',
          zIndex: -1
        }}/>
        <div className="container">
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '3rem',
            textAlign: 'center'
          }}>
            {[
              { value: "400.000", label: "Litros / dia", sub: "Água potável gerada" },
              { value: "14", label: "Ton / dia", sub: "Produção de Smart Salt" },
              { value: "Negativa", label: "Pegada de Carbono", sub: "Operações regenerativas" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
              >
                <div style={{ 
                  fontSize: '3.5rem', 
                  fontFamily: 'var(--font-heading)', 
                  fontWeight: 900,
                  color: 'var(--color-cyan)',
                  textShadow: 'var(--neon-glow)',
                  marginBottom: '0.5rem'
                }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '0.5rem' }}>{stat.label}</div>
                <div style={{ color: 'var(--color-gray)' }}>{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default LandingPage;
