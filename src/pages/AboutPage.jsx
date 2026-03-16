import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <div style={{ paddingBottom: '4rem', paddingTop: '6rem' }}>
      <section className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}
          >
            Sobre a <span className="text-gradient">Pureon IA</span>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel"
            style={{ padding: '3rem', lineHeight: 1.8, fontSize: '1.1rem', color: 'var(--color-gray)' }}
          >
            <p style={{ marginBottom: '1.5rem' }}>
              A <strong>Pureon IA</strong> nasceu da necessidade de alinhar o avanço tecnológico à urgência ambiental. 
              Como uma iniciativa impulsionada pela infraestrutura global da <strong>IBM</strong>, não somos apenas mais uma plataforma de IA. 
              Somos o primeiro sistema computacional da "Era da Inteligência Regenerativa".
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              Enquanto a maioria dos modelos foca apenas em velocidade, nós focamos no subproduto da velocidade: o <strong>calor</strong>.
              Em vez de ver o aquecimento dos processadores como um problema a ser dissipado, vimos como energia gratuita para ferver, 
              evaporar e dessalinizar a água do oceano.
            </p>
            <p>
              Nossa missão é simples: garantir que nenhum recurso natural seja desperdiçado em nome do processamento de dados. 
              Cada prompt, cada análise de dados e cada imagem gerada pela nossa plataforma devolve ao mundo algo vital. 
              Ao unir a engenharia marítima e os servidores Watson da IBM, criamos um ciclo perfeito: <strong>Pensar e Curar.</strong>
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
