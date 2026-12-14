/* Caixa de sugestões de A Bíblia em Desenhos (Cloudflare Worker).
   Recebe o formulário do site e cria um aviso (issue) num repositório PRIVADO do GitHub.
   Assim ninguém precisa de conta no GitHub e o e-mail de quem escreveu fica só com o dono do site.

   Configuração (ver LEIA.md):
     segredo GITHUB_TOKEN  token "fine-grained" só com permissão Issues: leitura e escrita no repositório dos avisos
     variável REPO         dono/nome do repositório privado, ex.: The-Marquin/a-biblia-em-desenhos-avisos
     variável ORIGENS      endereços que podem enviar, separados por vírgula
     LIMITE (opcional)     limite de envios por pessoa, configurado no wrangler.toml */

const ASSUNTOS = { 'Sugestão': 'sugestao', 'Melhoria': 'melhoria', 'Denúncia de conteúdo': 'denuncia', 'Algo não funciona': 'problema', 'Outro assunto': 'contato' };
const AREAS = ['O site em geral', 'Crianças', 'Louvores', 'Atividades e jogos', 'Ler a Bíblia', 'Devocional', 'Filmes e séries', 'Professores'];

function cors(origem, env) {
  const ok = (env.ORIGENS || '').split(',').map((s) => s.trim()).filter(Boolean);
  return {
    'Access-Control-Allow-Origin': ok.includes(origem) ? origem : ok[0] || '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}
const resposta = (dados, status, h) => new Response(JSON.stringify(dados), { status, headers: { ...h, 'Content-Type': 'application/json; charset=utf-8' } });
const limpa = (s, max) => String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, max);
/* evita que o texto vire menção (@alguém) ou referência (#123) no GitHub */
const neutro = (s) => s.replace(/@/g, '@​').replace(/#(\d)/g, '#​$1');

export default {
  async fetch(req, env) {
    const origem = req.headers.get('Origin') || '';
    const h = cors(origem, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    const url = new URL(req.url);
    if (req.method !== 'POST' || url.pathname !== '/aviso') return resposta({ ok: false, erro: 'caminho' }, 404, h);

    const permitidas = (env.ORIGENS || '').split(',').map((s) => s.trim()).filter(Boolean);
    if (permitidas.length && !permitidas.includes(origem)) return resposta({ ok: false, erro: 'origem' }, 403, h);

    if (env.LIMITE) {
      const ip = req.headers.get('CF-Connecting-IP') || 'sem-ip';
      const { success } = await env.LIMITE.limit({ key: ip });
      if (!success) return resposta({ ok: false, erro: 'muitos' }, 429, h);
    }

    let d;
    try { d = await req.json(); } catch (e) { return resposta({ ok: false, erro: 'dados' }, 400, h); }

    /* armadilha para robôs: campo escondido que pessoas não preenchem, e envio rápido demais */
    if (d.site || (d.tempo && +d.tempo < 3000)) return resposta({ ok: true }, 200, h);

    const nome = limpa(d.nome, 60), email = limpa(d.email, 120), msg = limpa(d.msg, 3000);
    const assunto = ASSUNTOS[d.assunto] ? d.assunto : 'Outro assunto';
    const area = AREAS.includes(d.area) ? d.area : 'O site em geral';
    const pagina = limpa(d.pagina, 300), lingua = limpa(d.lingua, 5);
    if (!nome || msg.length < 3) return resposta({ ok: false, erro: 'faltando' }, 400, h);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return resposta({ ok: false, erro: 'email' }, 400, h);

    const titulo = `${assunto} (${area}): ${msg.replace(/\s+/g, ' ').slice(0, 60)}`;
    const corpo = [
      `**Nome:** ${neutro(nome)}`,
      `**E-mail:** ${email || '(não informado)'}`,
      `**Assunto:** ${assunto}`,
      `**Parte do site:** ${area}`,
      `**Página:** ${pagina || '(não informada)'}`,
      `**Idioma:** ${lingua || 'pt'}`,
      '',
      '---',
      '',
      neutro(msg)
    ].join('\n');

    const r = await fetch(`https://api.github.com/repos/${env.REPO}/issues`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.GITHUB_TOKEN}`,
        'Accept': 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'caixa-sugestoes-biblia-em-desenhos',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title: neutro(titulo), body: corpo, labels: [ASSUNTOS[assunto]] })
    });
    if (!r.ok) {
      console.log('GitHub respondeu', r.status, (await r.text()).slice(0, 300));
      return resposta({ ok: false, erro: 'github' }, 502, h);
    }
    return resposta({ ok: true }, 200, h);
  }
};
