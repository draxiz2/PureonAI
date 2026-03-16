import { motion } from 'framer-motion';
import { Heart, Droplet, Globe, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const ImpactPage = () => {
  return (
    <div style={{ paddingBottom: '4rem', paddingTop: '6rem' }}>
      
      {/* Header */}
      <section className="container" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginBottom: '1.5rem' }}
        >
          O Impacto <span className="text-gradient">Real</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={{ fontSize: '1.2rem', color: 'var(--color-gray)', maxWidth: '800px', margin: '0 auto' }}
        >
          A Inteligência Artificial deve servir à humanidade e ao planeta.
          Nossos números mostram que cada iteração algorítmica é um passo rumo à regeneração.
        </motion.p>
      </section>

      {/* Main Metrics */}
      <section className="section" style={{ background: 'var(--color-dark-gray)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              { icon: <Droplet size={32} />, val: "400,000L", label: "Água Potável Diária", desc: "Gerada e distribuída" },
              { icon: <Globe size={32} />, val: "-12 Ton", label: "Pegada de Carbono", desc: "CO2 removido por dia (Net Negative)" },
              { icon: <Heart size={32} />, val: "125,000", label: "Vidas Impactadas", desc: "Com acesso direto à nossa água" },
              { icon: <Award size={32} />, val: "14 Ton", label: "Smart Salt", desc: "Sal sustentável produzido diariamente" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel"
                style={{ padding: '2rem', textAlign: 'center' }}
              >
                <div style={{ color: 'var(--color-cyan)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
                  {stat.icon}
                </div>
                <h3 style={{ fontSize: '2.5rem', color: 'var(--color-white)', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>
                  {stat.val}
                </h3>
                <h4 style={{ color: 'var(--color-light-cyan)', marginBottom: '0.5rem' }}>{stat.label}</h4>
                <p style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>{stat.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Communities Component */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Apoiando Comunidades Globais</h2>
          <p style={{ color: 'var(--color-gray)', maxWidth: '700px', margin: '0 auto 3rem auto', lineHeight: 1.8 }}>
            A água limpa gerada a partir dos servidores sustentados pela IBM é canalizada diretamente 
            para regiões litorâneas que enfrentam crise hídrica severa, operando como um ecossistema filantrópico escalável.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
             <Link to="/smart-salt" className="btn btn-secondary">
               Entenda sobre o subproduto (Smart Salt)
             </Link>
             <Link to="/pricing" className="btn btn-primary">
               Ver como você gera impacto (Blue Drops)
             </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ImpactPage;
