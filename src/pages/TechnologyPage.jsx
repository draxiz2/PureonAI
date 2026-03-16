import { motion } from 'framer-motion';
import { Droplet, Activity, ArrowRight, CloudRain, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const TechnologyPage = () => {
  return (
    <div style={{ paddingBottom: '4rem', paddingTop: '6rem' }}>
      
      {/* Header */}
      <section className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem' }}
        >
          A Tecnologia <span className="text-gradient">Pureon IA</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ fontSize: '1.2rem', color: 'var(--color-gray)', maxWidth: '800px', margin: '0 auto' }}
        >
          Desenvolvida em parceria com a infraestrutura da IBM, nossa tecnologia transforma o maior gargalo da IA—o resfriamento—em uma fonte inesgotável de impacto positivo.
        </motion.p>
      </section>

      {/* Feature 1: Ocean Cooling */}
      <section className="section" style={{ background: 'var(--color-dark-gray)' }}>
        <div className="container" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '4rem',
          alignItems: 'center'
        }}>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ marginBottom: '1.5rem' }}>
              <Droplet size={48} color="var(--color-cyan)" />
            </div>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Resfriamento Oceânico Sustentável</h2>
            <p style={{ color: 'var(--color-gray)', marginBottom: '1.5rem', lineHeight: 1.8 }}>
              Data centers tradicionais consomem milhões de litros de água doce tratada diariamente. O processo Pureon IA capta água do mar em áreas oceânicas designadas, circulando-a em circuitos fechados para extrair o calor intenso gerado pelos servidores Watson da IBM.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {[
                "Zero consumo de água doce",
                "Eficiência térmica 40% superior",
                "Operação sustentada por correntes marítimas"
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-light-cyan)' }}>
                  <Shield size={18} /> {item}
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-panel" 
            style={{ 
              height: '400px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              background: 'radial-gradient(circle at 50% 50%, rgba(0, 224, 255, 0.2) 0%, transparent 60%)',
              zIndex: 0
            }}/>
            <Activity size={100} color="var(--color-cyan)" style={{ opacity: 0.8, zIndex: 1 }} className="animate-float" />
          </motion.div>
        </div>
      </section>

      {/* Feature 2: Desalination */}
      <section className="section">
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
               display: 'flex', 
               alignItems: 'center', 
               justifyContent: 'center',
               background: 'linear-gradient(135deg, var(--color-dark-gray) 0%, rgba(0, 69, 139, 0.4) 100%)'
            }}
          >
            <CloudRain size={100} color="var(--color-white)" style={{ filter: 'drop-shadow(0 0 10px rgba(255,255,255,0.5))' }} className="animate-float" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
             <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Dessalinização Térmica em Tempo Real</h2>
             <p style={{ color: 'var(--color-gray)', marginBottom: '1.5rem', lineHeight: 1.8 }}>
               Em vez de dissipar o calor na atmosfera, a tecnologia Pureon utiliza esse excesso térmico para ferver a água do mar. O vapor resultante é condensado e coletado como água potável 100% pura, direcionada imediatamente para comunidades com escassez hídrica.
             </p>
             <Link to="/impact" className="btn btn-secondary" style={{ marginTop: '1rem' }}>
                Ver Métricas de Impacto <ArrowRight size={20} />
             </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default TechnologyPage;
