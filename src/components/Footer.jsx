import { Link } from 'react-router-dom';
import { Droplet, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ 
      background: 'var(--color-dark-gray)', 
      padding: '4rem 0 2rem 0',
      borderTop: '1px solid rgba(0, 224, 255, 0.1)',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <Droplet size={28} color="var(--color-cyan)" />
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700 }}>
                Pureon <span className="text-gradient">IA</span>
              </span>
            </Link>
            <p style={{ color: 'var(--color-gray)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Uma plataforma de Inteligência Regenerativa impulsionada pela IBM. Convertendo o calor dos data centers em água potável dessalinizada e recursos sustentáveis.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ color: 'var(--color-gray)' }}><Twitter size={20} /></a>
              <a href="#" style={{ color: 'var(--color-gray)' }}><Linkedin size={20} /></a>
              <a href="#" style={{ color: 'var(--color-gray)' }}><Github size={20} /></a>
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Plataforma</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Link to="/technology" style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>Tecnologia</Link>
              <Link to="/impact" style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>Impacto Ambiental</Link>
              <Link to="/smart-salt" style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>Smart Salt</Link>
              <Link to="/pricing" style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>Preço Módulo Blue Drops</Link>
              <Link to="/dashboard" style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>Painel de Simulação</Link>
              <Link to="/chat" style={{ color: 'var(--color-cyan)', fontSize: '0.9rem' }}>Chat IA</Link>
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Empresa</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <Link to="/about" style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>Sobre Nós</Link>
              <Link to="/contact" style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>Contato</Link>
              <a href="#" style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>Carreiras na IBM</a>
              <a href="#" style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>Política de Privacidade</a>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{ color: 'var(--color-gray)', fontSize: '0.8rem' }}>
            &copy; {new Date().getFullYear()} Pureon IA. Uma iniciativa IBM. Todos os direitos reservados.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              background: 'var(--color-cyan)',
              boxShadow: 'var(--neon-glow)'
            }}></span>
            <span style={{ color: 'var(--color-cyan)', fontSize: '0.8rem', fontWeight: 600 }}>Status: Online & Regenerando</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
