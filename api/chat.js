export default function handler(req, res) {
  // CORS configuration for Vercel Serverless
  res.setHeader('Access-Control-Allow-Credentials', true)
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  
  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const { message } = req.body;
  if (!message) return res.status(400).json({ error: 'Message is required' });

  const lower = message.toLowerCase();
  let reply = 'Interessante! Cada prompt seu aqui conosco é transformado pela IBM em processamento, que evapora água do mar e gera água pura para quem precisa. Posso explicar mais sobre a tecnologia ou sobre os Drops!';

  if (lower.includes('agua') || lower.includes('água') || lower.includes('impacto')) {
    reply = 'Nossa IA converte o calor do processamento em energia para dessalinizar a água do mar. Geramos cerca de 400.000 litros de água potável por dia para comunidades carentes!';
  } else if (lower.includes('drop') || lower.includes('preço') || lower.includes('preco')) {
    reply = 'Blue Drops são nossa moeda de IA. 500 Drops custam $5, e cada interação consome gotas proporcionais à complexidade, convertendo-se diretamente em impacto hídrico através dos servidores da IBM.';
  } else if (lower.includes('sal') || lower.includes('smart salt')) {
    reply = 'O Smart Salt é nosso subproduto. O puro sal deixado no oceano é filtrado e vendido para indústrias, com uma receita média mensal de 2.1M BRL que sustenta nosso servidor e esfriamento.';
  } else if (lower.includes('tecnologia') || lower.includes('como funciona')) {
    reply = 'Nós unimos infraestrutura de peso da IBM com engenharia térmica marinha. Tiramos o data center da terra, refrigeramos ele com o mar e o vapor da evaporação vira água doce limpa consumível e Smart Salt puro!';
  }

  // Simulate network delay
  setTimeout(() => {
    res.status(200).json({ reply });
  }, 800);
}
