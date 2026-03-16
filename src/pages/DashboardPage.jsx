import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Droplet, Activity, Wind, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', drops: 400, water: 12000 },
  { time: '04:00', drops: 300, water: 15000 },
  { time: '08:00', drops: 550, water: 22000 },
  { time: '12:00', drops: 800, water: 34000 },
  { time: '16:00', drops: 750, water: 31000 },
  { time: '20:00', drops: 600, water: 28000 },
];

const DashboardPage = () => {
  const [liveDrops, setLiveDrops] = useState(2450);
  const [liveWater, setLiveWater] = useState(142050);

  // Simulate live data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveDrops(prev => prev + Math.floor(Math.random() * 5));
      setLiveWater(prev => prev + Math.floor(Math.random() * 10));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ paddingBottom: '4rem', paddingTop: '6rem' }}>
      <section className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Painel Global <span className="text-gradient">Pureon IA</span></h1>
            <p style={{ color: 'var(--color-gray)' }}>Monitoramento em tempo real do processamento IBM Cloud.</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-dark-gray)', padding: '0.5rem 1rem', borderRadius: '20px' }}>
             <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--color-cyan)', boxShadow: 'var(--neon-glow)' }}></span>
             <span style={{ color: 'var(--color-white)', fontSize: '0.9rem', fontWeight: 600 }}>Servidores IBM Online</span>
          </div>
        </div>

        {/* Live Counters */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {[
            { label: "Drops Consumidos (Hoje)", val: liveDrops.toLocaleString(), icon: <Activity size={24} color="var(--color-cyan)" /> },
            { label: "Água Gerada (Litros)", val: liveWater.toLocaleString(), icon: <Droplet size={24} color="var(--color-cyan)" /> },
            { label: "Resfriamento (%)", val: "99.8%", icon: <Wind size={24} color="var(--color-cyan)" /> },
            { label: "Comunidades Abastecidas", val: "14", icon: <TrendingUp size={24} color="var(--color-cyan)" /> }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel"
              style={{ padding: '1.5rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: 'var(--color-gray)', fontSize: '0.9rem' }}>{stat.label}</span>
                {stat.icon}
              </div>
              <div style={{ fontSize: '2rem', fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--color-white)' }}>
                {stat.val}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>Correlação: Uso de IA vs Geração de Água</h3>
          <div style={{ height: '400px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="var(--color-gray)" />
                <YAxis yAxisId="left" stroke="var(--color-cyan)" />
                <YAxis yAxisId="right" orientation="right" stroke="var(--color-white)" />
                <Tooltip contentStyle={{ background: 'var(--color-dark-gray)', border: 'var(--glass-border)' }} />
                <Line yAxisId="left" type="monotone" dataKey="drops" stroke="var(--color-cyan)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                <Line yAxisId="right" type="monotone" dataKey="water" stroke="var(--color-white)" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </section>
    </div>
  );
};

export default DashboardPage;
