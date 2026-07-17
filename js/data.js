/* ============================================================
   KONEX AGRO — Dados de demonstração (números fictícios)
   Todos os valores são ilustrativos para apresentação comercial.
   ============================================================ */
const DATA = {
  meses: ['Jul','Ago','Set','Out','Nov','Dez','Jan','Fev','Mar','Abr','Mai','Jun'],
  dias7: ['10/07','11/07','12/07','13/07','14/07','15/07','16/07'],

  /* ---------- MÓDULO PECUÁRIA ---------- */
  pecuaria: {
    kpis: [
      {label:'Rebanho Total', value:'2.458', unit:'cabeças', ico:'🐂', accent:'#22c55e', foot:'↑ 2,3% vs mês anterior', trend:'up'},
      {label:'Fêmeas', value:'1.286', unit:'cabeças', ico:'🐄', accent:'#ec4899', foot:'52,3% do total', trend:''},
      {label:'Machos', value:'1.172', unit:'cabeças', ico:'🐃', accent:'#3b82f6', foot:'47,7% do total', trend:''},
      {label:'Bezerros / Bezerras', value:'387', unit:'cabeças', ico:'🐮', accent:'#f59e0b', foot:'15,7% do total', trend:''},
      {label:'Idade Média', value:'4,2', unit:'anos', ico:'📅', accent:'#8b5cf6', foot:'+0,2 vs mês anterior', trend:'up'},
      {label:'Peso Médio', value:'478', unit:'kg', ico:'⚖️', accent:'#22d3ee', foot:'+12 kg vs mês anterior', trend:'up'},
    ],
    categorias: [
      {name:'Vacas', value:1124, pct:'45,7%', color:'#ef4444'},
      {name:'Novilhas', value:482, pct:'19,6%', color:'#8b5cf6'},
      {name:'Bezerros', value:321, pct:'13,1%', color:'#f59e0b'},
      {name:'Touros', value:156, pct:'6,3%', color:'#f97316'},
      {name:'Bezerras', value:196, pct:'8,0%', color:'#a78bfa'},
      {name:'Outros', value:179, pct:'7,3%', color:'#64748b'},
    ],
    movimentacoes: [
      {name:'Entradas', value:128, ico:'⬇️', bg:'rgba(34,197,94,.15)', color:'#22c55e'},
      {name:'Saídas', value:96, ico:'⬆️', bg:'rgba(239,68,68,.15)', color:'#ef4444'},
      {name:'Nascimentos', value:58, ico:'🐣', bg:'rgba(59,130,246,.15)', color:'#3b82f6'},
      {name:'Óbitos', value:12, ico:'⚠️', bg:'rgba(245,158,11,.15)', color:'#f59e0b'},
    ],
    sanidade: [
      {name:'Saudáveis', value:'2.259', pct:'92%', color:'#22c55e'},
      {name:'Em tratamento', value:'142', pct:'5,8%', color:'#f59e0b'},
      {name:'Isolados', value:'32', pct:'1,3%', color:'#f97316'},
      {name:'Óbitos', value:'25', pct:'1,0%', color:'#ef4444'},
    ],
    evolucao: [1820,1910,1975,2040,2088,2140,2205,2258,2310,2372,2420,2458],
    faixaEtaria: [
      {label:'0 – 6 meses', value:387, pct:'15,7%'},
      {label:'6 – 12 meses', value:298, pct:'12,1%'},
      {label:'1 – 2 anos', value:451, pct:'18,4%'},
      {label:'2 – 3 anos', value:381, pct:'15,5%'},
      {label:'3 – 5 anos', value:510, pct:'20,8%'},
      {label:'+ 5 anos', value:429, pct:'17,5%'},
    ],
    pastos: [
      {name:'Pasto 1 · Andorinha', value:563, color:'#f59e0b'},
      {name:'Pasto 2 · Araponga', value:521, color:'#ef4444'},
      {name:'Pasto 3 · Bem-te-vi', value:412, color:'#f97316'},
      {name:'Pasto 4 · Carcará', value:358, color:'#8b5cf6'},
      {name:'Pasto 5 · Curió', value:328, color:'#3b82f6'},
      {name:'Pasto 6 · Garça', value:276, color:'#22c55e'},
    ],
    alerts: [
      {cls:'red', ico:'🐄', title:'Superlotação no Pasto 2 · Araponga', desc:'Capacidade excedida em 23%. Recomenda-se remanejar ~120 cabeças.', time:'Há 2 horas'},
      {cls:'amber', ico:'💉', title:'3 animais com vacinação em atraso', desc:'Verifique o calendário sanitário do lote B-14.', time:'Há 5 horas'},
      {cls:'blue', ico:'🐣', title:'Prenhez confirmada', desc:'27 fêmeas identificadas via ultrassom nesta semana.', time:'Há 8 horas'},
      {cls:'green', ico:'🌾', title:'Consumo de ração acima do esperado', desc:'+18% vs média do período no confinamento norte.', time:'Há 12 horas'},
    ],
    pesoGanho: [412,428,441,449,455,462,468,471,474,478], // ganho de peso médio
  },

  /* ---------- MÓDULO AGRICULTURA ---------- */
  agricultura: {
    kpis: [
      {label:'Área Monitorada', value:'12.540', unit:'ha', ico:'🌾', accent:'#22c55e', foot:'100% da área total', trend:''},
      {label:'Índice NDVI Médio', value:'0,78', unit:'', ico:'🍃', accent:'#84cc16', foot:'↑ 8% vs semana anterior', trend:'up'},
      {label:'Umidade do Solo', value:'26', unit:'%', ico:'💧', accent:'#3b82f6', foot:'↓ 6% vs semana anterior', trend:'down'},
      {label:'Eficiência Irrigação', value:'82', unit:'%', ico:'🚿', accent:'#22d3ee', foot:'Dentro da meta', trend:'up'},
      {label:'Precipitação (7d)', value:'24', unit:'mm', ico:'🌧️', accent:'#60a5fa', foot:'Moderada · hist. 32 mm', trend:''},
      {label:'Temperatura Média', value:'24,6', unit:'°C', ico:'🌡️', accent:'#f59e0b', foot:'Normal · faixa 18–30 °C', trend:''},
    ],
    umidadeSolo: {
      p10:[31,33,32,30,31,33,30],
      p30:[24,26,25,24,23,24,22],
      p60:[15,17,16,15,14,15,13],
    },
    pluviometria:[12,28,15,19,35,22,8],
    ndvi:[0.42,0.46,0.52,0.61,0.68,0.71,0.72,0.74,0.76,0.77,0.78,0.78],
    irrigacao:{executado:[16,9,18,25,0,10,26], programado:13},
    reservatorios:[
      {name:'Represa Principal', pct:72, cap:'145.000 m³', var:'↑ 6%', up:true},
      {name:'Reservatório Norte', pct:58, cap:'85.000 m³', var:'↓ 3%', up:false},
      {name:'Reservatório Sul', pct:64, cap:'120.000 m³', var:'↑ 2%', up:true},
      {name:'Caixa d’Água Central', pct:78, cap:'50.000 m³', var:'↑ 4%', up:true},
    ],
    predicoes:[
      {ico:'💧', bg:'rgba(59,130,246,.15)', color:'#3b82f6', label:'Risco de Estresse Hídrico', desc:'Talhão 12 · Milho — risco alto nos próximos 5 dias', m:'85%', l:'Probabilidade'},
      {ico:'🌱', bg:'rgba(34,197,94,.15)', color:'#22c55e', label:'Produtividade Estimada', desc:'Soja · talhões selecionados — 64,2 sc/ha', m:'↑12%', l:'vs safra anterior'},
      {ico:'🐛', bg:'rgba(245,158,11,.15)', color:'#f59e0b', label:'Risco de Pragas', desc:'Lagarta Helicoverpa — risco moderado (7 dias)', m:'60%', l:'Probabilidade'},
      {ico:'🌧️', bg:'rgba(34,211,238,.15)', color:'#22d3ee', label:'Precipitação Prevista', desc:'Próximos 7 dias · volume acumulado estimado', m:'48mm', l:'Acumulado'},
    ],
    recomendacoes:[
      {ico:'🚿', bg:'rgba(59,130,246,.15)', color:'#3b82f6', desc:'Aumentar irrigação no Talhão 12 em 15% nas próximas 48h.'},
      {ico:'🍃', bg:'rgba(34,197,94,.15)', color:'#22c55e', desc:'Aplicar fungicida preventivo nos Talhões 04, 07 e 09.'},
      {ico:'🧪', bg:'rgba(245,158,11,.15)', color:'#f59e0b', desc:'Recomendação de adubação nitrogenada no Talhão 03 em 5 dias.'},
    ],
    talhoes:[
      {id:'Talhão 01', cultura:'Soja', area:'120,5', ndvi:'0,82', umid:'28%', irr:'80%', prod:'66,5 sc/ha', risco:'low', riscoTxt:'Baixo'},
      {id:'Talhão 02', cultura:'Milho', area:'98,3', ndvi:'0,76', umid:'24%', irr:'76%', prod:'132,0 sc/ha', risco:'mid', riscoTxt:'Médio'},
      {id:'Talhão 03', cultura:'Algodão', area:'150,7', ndvi:'0,71', umid:'22%', irr:'70%', prod:'315 @/ha', risco:'high', riscoTxt:'Alto'},
      {id:'Talhão 04', cultura:'Soja', area:'110,2', ndvi:'0,79', umid:'27%', irr:'82%', prod:'64,8 sc/ha', risco:'low', riscoTxt:'Baixo'},
      {id:'Talhão 05', cultura:'Milho', area:'88,9', ndvi:'0,74', umid:'25%', irr:'78%', prod:'128,4 sc/ha', risco:'mid', riscoTxt:'Médio'},
      {id:'Talhão 06', cultura:'Soja', area:'134,1', ndvi:'0,81', umid:'29%', irr:'84%', prod:'67,1 sc/ha', risco:'low', riscoTxt:'Baixo'},
    ],
    weather:[
      {day:'Hoje', ico:'☁️', t:'24° / 16°', rain:'12 mm'},
      {day:'Qua', ico:'🌧️', t:'26° / 17°', rain:'18 mm'},
      {day:'Qui', ico:'🌧️', t:'25° / 18°', rain:'25 mm'},
      {day:'Sex', ico:'⛅', t:'27° / 17°', rain:'5 mm'},
      {day:'Sáb', ico:'☀️', t:'28° / 16°', rain:'0 mm'},
    ],
    alerts:[
      {cls:'red', ico:'⚠️', title:'Risco alto de estresse hídrico', desc:'Talhão 12 · Milho — ação preventiva recomendada.', time:'Há 15 min'},
      {cls:'amber', ico:'💧', title:'Umidade do solo abaixo do ideal', desc:'Talhão 03 · Algodão — 22% (ideal 25–35%).', time:'Há 45 min'},
      {cls:'blue', ico:'🌦️', title:'Previsão de baixa precipitação', desc:'Região — próximos 5 dias com chuva reduzida.', time:'Há 1 h'},
      {cls:'green', ico:'📡', title:'Falha no sensor de umidade', desc:'Talhão 07 — sensor S-104 sem transmissão.', time:'Há 3 h'},
    ],
    insights:[
      {ico:'🌱', txt:'A umidade do solo está ideal para a cultura de milho na maioria dos talhões monitorados.'},
      {ico:'💧', txt:'Recomendamos manter o plano de irrigação atual para os próximos 2 dias.'},
      {ico:'📈', txt:'O NDVI apresenta tendência positiva, indicando bom desenvolvimento da cultura.'},
    ],
    produtividade:[58.4,60.1,61.8,62.9,63.5,64.2], // safras
    safras:['19/20','20/21','21/22','22/23','23/24','24/25'],
  },
};

/* Menus laterais por módulo */
const MENUS = {
  pecuaria:[
    {id:'visao', ico:'📊', label:'Visão Geral'},
    {id:'rebanho', ico:'🐄', label:'Rebanho'},
    {id:'categorias', ico:'🏷️', label:'Categorias'},
    {id:'movimentacoes', ico:'🔁', label:'Movimentações'},
    {id:'sanidade', ico:'🛡️', label:'Sanidade', badge:'3', badgeCls:'amber'},
    {id:'reproducao', ico:'🧬', label:'Reprodução'},
    {id:'pesagens', ico:'⚖️', label:'Pesagens'},
    {id:'pastagens', ico:'🌿', label:'Pastagens'},
    {id:'alertas', ico:'🔔', label:'Alertas', badge:'5'},
    {id:'relatorios', ico:'📄', label:'Relatórios'},
  ],
  agricultura:[
    {id:'visao', ico:'📊', label:'Visão Geral'},
    {id:'clima', ico:'🌦️', label:'Clima & Solo'},
    {id:'irrigacao', ico:'🚿', label:'Irrigação'},
    {id:'ndvi', ico:'🛰️', label:'Vegetação (NDVI)'},
    {id:'pragas', ico:'🐛', label:'Pragas & Doenças'},
    {id:'colheita', ico:'🌾', label:'Colheita'},
    {id:'predicoes', ico:'🤖', label:'Predições', badge:'IA', badgeCls:'amber'},
    {id:'alertas', ico:'🔔', label:'Alertas', badge:'8'},
    {id:'relatorios', ico:'📄', label:'Relatórios'},
  ],
};
