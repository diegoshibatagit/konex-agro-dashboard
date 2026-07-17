/* ============================================================
   KONEX AGRO — App / rendering / charts
   ============================================================ */
let currentModule = 'pecuaria';
let currentView = 'visao';
let charts = [];

Chart.defaults.color = '#93a2c4';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.borderColor = 'rgba(30,43,69,.6)';

const $ = (s, r=document) => r.querySelector(s);
const el = (html) => { const t=document.createElement('template'); t.innerHTML=html.trim(); return t.content.firstChild; };
function destroyCharts(){ charts.forEach(c=>c.destroy()); charts=[]; }

/* ---------- KPI ---------- */
function kpiRow(kpis){
  return `<div class="kpi-row">${kpis.map(k=>`
    <div class="kpi" style="--accent:${k.accent};--accent-soft:${hexA(k.accent,.15)}">
      <div class="kpi-top">
        <div class="kpi-ico">${k.ico}</div>
        <div class="kpi-label">${k.label}</div>
      </div>
      <div class="kpi-value">${k.value}<span class="kpi-unit">${k.unit}</span></div>
      <div class="kpi-foot"><span class="${k.trend==='up'?'trend-up':k.trend==='down'?'trend-down':''}">${k.foot}</span></div>
    </div>`).join('')}</div>`;
}
function hexA(hex,a){const n=hex.replace('#','');const r=parseInt(n.substr(0,2),16),g=parseInt(n.substr(2,2),16),b=parseInt(n.substr(4,2),16);return `rgba(${r},${g},${b},${a})`;}

/* ============================================================
   PECUÁRIA · VISÃO GERAL
   ============================================================ */
function pecuariaVisao(){
  const p = DATA.pecuaria;
  return `
  ${kpiRow(p.kpis)}
  <div class="grid g-3">
    <div class="card">
      <div class="card-head"><span class="card-title">Distribuição por Categoria</span><a class="card-link" onclick="go('categorias')">Ver todas →</a></div>
      <div style="display:grid;grid-template-columns:150px 1fr;gap:14px;align-items:center">
        <div class="donut-wrap" style="height:160px"><canvas id="catDonut"></canvas>
          <div class="donut-center"><div class="big">2.458</div><div class="small">Total</div></div></div>
        <div class="legend">${p.categorias.map(c=>`
          <div class="legend-row"><span class="legend-dot" style="background:${c.color}"></span>
          <span class="legend-name">${c.name}</span><span class="legend-val">${c.value}</span>
          <span class="legend-pct">${c.pct}</span></div>`).join('')}</div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><span class="card-title">Movimentações do Período</span><a class="card-link" onclick="go('movimentacoes')">Ver detalhes →</a></div>
      <div class="mv-list">${p.movimentacoes.map(m=>`
        <div class="mv-item"><div class="mv-ico" style="background:${m.bg};color:${m.color}">${m.ico}</div>
        <span class="mv-name">${m.name}</span><span class="mv-val">${m.value}<span class="mv-unit">cabeças</span></span></div>`).join('')}</div>
    </div>
    <div class="card">
      <div class="card-head"><span class="card-title">Situação Sanitária</span><a class="card-link" onclick="go('sanidade')">Ver sanidade →</a></div>
      <div style="display:grid;grid-template-columns:140px 1fr;gap:14px;align-items:center">
        <div class="donut-wrap" style="height:150px"><canvas id="healthDonut"></canvas>
          <div class="donut-center"><div class="big" style="color:#22c55e">92%</div><div class="small">Saudável</div></div></div>
        <div class="legend">${p.sanidade.map(s=>`
          <div class="legend-row"><span class="legend-dot" style="background:${s.color}"></span>
          <span class="legend-name">${s.name}</span><span class="legend-val">${s.value}</span>
          <span class="legend-pct">${s.pct}</span></div>`).join('')}</div>
      </div>
    </div>
  </div>

  <div class="grid g-3">
    <div class="card">
      <div class="card-head"><span class="card-title">Evolução do Rebanho</span><span class="card-link" style="cursor:default">Últimos 12 meses</span></div>
      <div class="chart-box"><canvas id="evolChart"></canvas></div>
    </div>
    <div class="card">
      <div class="card-head"><span class="card-title">Rebanho por Faixa Etária</span></div>
      <div class="hbar">${p.faixaEtaria.map(f=>`
        <div class="hbar-row"><span class="hbar-label">${f.label}</span>
        <div class="hbar-track"><div class="hbar-fill" style="width:0" data-w="${(f.value/560*100).toFixed(0)}%"></div></div>
        <span class="hbar-val">${f.value}</span></div>`).join('')}</div>
    </div>
    <div class="card">
      <div class="card-head"><span class="card-title">Rebanho por Pasto</span><a class="card-link" onclick="go('pastagens')">Ver no mapa →</a></div>
      <div class="map-box" style="height:150px;margin-bottom:12px">${farmMapSvg(p.pastos)}</div>
      <div class="pasto-list">${p.pastos.map(pt=>`
        <div class="pasto-row"><span class="legend-dot" style="background:${pt.color}"></span>
        <span class="legend-name">${pt.name}</span><span class="pasto-val">${pt.value}</span></div>`).join('')}</div>
    </div>
  </div>

  <div class="section-title">Alertas Importantes</div>
  <div class="alerts-row">${p.alerts.map(a=>alertCard(a)).join('')}</div>`;
}

/* ============================================================
   AGRICULTURA · VISÃO GERAL
   ============================================================ */
function agriculturaVisao(){
  const a = DATA.agricultura;
  return `
  ${kpiRow(a.kpis)}
  <div class="grid g-2-1">
    <div class="card">
      <div class="card-head"><span class="card-title">Mapa de Índice de Vegetação (NDVI)</span><a class="card-link" onclick="go('ndvi')">Tela cheia →</a></div>
      <div class="map-box">${ndviMapSvg()}
        <div class="map-legend"><h5>Índice NDVI</h5>
          <div class="ml-row"><span class="ml-sw" style="background:#15803d"></span>0,90–1,00 Excelente</div>
          <div class="ml-row"><span class="ml-sw" style="background:#4ade80"></span>0,70–0,90 Bom</div>
          <div class="ml-row"><span class="ml-sw" style="background:#facc15"></span>0,50–0,70 Médio</div>
          <div class="ml-row"><span class="ml-sw" style="background:#f97316"></span>0,30–0,50 Baixo</div>
          <div class="ml-row"><span class="ml-sw" style="background:#dc2626"></span>0,00–0,30 Muito baixo</div>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-head"><span class="card-title">Predições Inteligentes · IA</span></div>
      ${a.predicoes.map(pr=>`
        <div class="ai-card"><div class="ai-ico" style="background:${pr.bg};color:${pr.color}">${pr.ico}</div>
          <div class="ai-body"><div class="ai-label" style="color:${pr.color}">${pr.label}</div>
          <div class="ai-desc">${pr.desc}</div></div>
          <div class="ai-metric"><div class="m" style="color:${pr.color}">${pr.m}</div><div class="l">${pr.l}</div></div>
        </div>`).join('')}
    </div>
  </div>

  <div class="grid g-3">
    <div class="card"><div class="card-head"><span class="card-title">Umidade do Solo (%)</span></div>
      <div class="chart-box sm"><canvas id="soilChart"></canvas></div></div>
    <div class="card"><div class="card-head"><span class="card-title">Evolução do NDVI</span></div>
      <div class="chart-box sm"><canvas id="ndviChart"></canvas></div></div>
    <div class="card"><div class="card-head"><span class="card-title">Precipitação (mm)</span></div>
      <div class="chart-box sm"><canvas id="rainChart"></canvas></div></div>
  </div>

  <div class="grid g-2-1">
    <div class="card">
      <div class="card-head"><span class="card-title">Resumo por Talhão</span><a class="card-link" onclick="go('colheita')">Ver todos →</a></div>
      <table class="tbl"><thead><tr>
        <th>Talhão</th><th>Cultura</th><th>Área (ha)</th><th>NDVI</th><th>Umidade</th><th>Irrigação</th><th>Produtividade</th><th>Risco</th>
      </tr></thead><tbody>
      ${a.talhoes.map(t=>`<tr>
        <td><strong>${t.id}</strong></td><td>${t.cultura}</td><td>${t.area}</td>
        <td class="${parseFloat(t.ndvi.replace(',','.'))>=0.78?'ndvi-good':'ndvi-mid'}">${t.ndvi}</td>
        <td>${t.umid}</td><td>${t.irr}</td><td class="num">${t.prod}</td>
        <td><span class="pill ${t.risco}">${t.riscoTxt}</span></td></tr>`).join('')}
      </tbody></table>
    </div>
    <div class="card">
      <div class="card-head"><span class="card-title">Recomendações da IA</span></div>
      ${a.recomendacoes.map(r=>`
        <div class="ai-card"><div class="ai-ico" style="background:${r.bg};color:${r.color}">${r.ico}</div>
          <div class="ai-body"><div class="ai-desc" style="font-size:13px;color:var(--txt)">${r.desc}</div></div>
          <button class="rec-action" onclick="toast('Ação registrada ✓')">Ação</button></div>`).join('')}
      <div class="card-head" style="margin:18px 0 12px"><span class="card-title">Insights Inteligentes</span></div>
      ${a.insights.map(i=>`<div class="insight"><span class="i-ico">${i.ico}</span><span>${i.txt}</span></div>`).join('')}
    </div>
  </div>

  <div class="grid g-1-2">
    <div class="card">
      <div class="card-head"><span class="card-title">Situação dos Reservatórios</span></div>
      ${a.reservatorios.map(r=>`
        <div class="res-row"><span class="res-name">💧 ${r.name}</span>
        <div class="res-track"><div class="res-fill" style="width:${r.pct}%"></div></div>
        <span style="color:var(--txt-2)">${r.cap}</span>
        <span class="${r.up?'trend-up':'trend-down'}">${r.var}</span></div>`).join('')}
    </div>
    <div class="card">
      <div class="card-head"><span class="card-title">Irrigação — Últimos 7 dias</span></div>
      <div class="chart-box sm"><canvas id="irrChart"></canvas></div>
    </div>
  </div>

  <div class="grid g-1-2">
    <div class="card">
      <div class="card-head"><span class="card-title">Previsão do Tempo</span></div>
      <div class="weather-row">${a.weather.map(w=>`
        <div class="wx"><div class="wx-day">${w.day}</div><div class="wx-ico">${w.ico}</div>
        <div class="wx-temp">${w.t}</div><div class="wx-rain">${w.rain}</div></div>`).join('')}</div>
    </div>
    <div class="card">
      <div class="card-head"><span class="card-title">Alertas Ativos</span><a class="card-link" onclick="go('alertas')">Ver todos →</a></div>
      <div class="alerts-row" style="grid-template-columns:repeat(2,1fr)">${a.alerts.map(al=>alertCard(al)).join('')}</div>
    </div>
  </div>`;
}

function alertCard(a){
  return `<div class="alert-card ${a.cls}"><div class="alert-ico">${a.ico}</div>
    <div><div class="alert-title">${a.title}</div><div class="alert-desc">${a.desc}</div>
    <div class="alert-time">${a.time}</div></div></div>`;
}

/* ============================================================
   SUB-VIEWS (secundárias, reaproveitam componentes)
   ============================================================ */
function subView(title, chartsHtml){ return chartsHtml; }

function pecRebanho(){
  const p=DATA.pecuaria;
  return `${kpiRow(p.kpis.slice(0,6))}
  <div class="grid g-2-1">
    <div class="card"><div class="card-head"><span class="card-title">Evolução do Efetivo (12 meses)</span></div>
      <div class="chart-box lg"><canvas id="evolChart"></canvas></div></div>
    <div class="card"><div class="card-head"><span class="card-title">Composição por Categoria</span></div>
      <div class="donut-wrap" style="height:220px"><canvas id="catDonut"></canvas>
        <div class="donut-center"><div class="big">2.458</div><div class="small">Total</div></div></div>
      <div class="legend" style="margin-top:14px">${p.categorias.map(c=>`
        <div class="legend-row"><span class="legend-dot" style="background:${c.color}"></span>
        <span class="legend-name">${c.name}</span><span class="legend-val">${c.value}</span>
        <span class="legend-pct">${c.pct}</span></div>`).join('')}</div>
    </div>
  </div>
  <div class="grid g-2">
    <div class="card"><div class="card-head"><span class="card-title">Rebanho por Faixa Etária</span></div>
      <div class="hbar">${p.faixaEtaria.map(f=>`
        <div class="hbar-row"><span class="hbar-label">${f.label}</span>
        <div class="hbar-track"><div class="hbar-fill" style="width:0" data-w="${(f.value/560*100).toFixed(0)}%"></div></div>
        <span class="hbar-val">${f.value}</span></div>`).join('')}</div></div>
    <div class="card"><div class="card-head"><span class="card-title">Ganho de Peso Médio (kg)</span></div>
      <div class="chart-box"><canvas id="weightChart"></canvas></div></div>
  </div>`;
}

function pecCategorias(){
  const p=DATA.pecuaria;
  return `<div class="grid g-2">
    <div class="card"><div class="card-head"><span class="card-title">Distribuição por Categoria</span></div>
      <div class="chart-box lg"><canvas id="catBar"></canvas></div></div>
    <div class="card"><div class="card-head"><span class="card-title">Participação (%)</span></div>
      <div class="donut-wrap" style="height:240px"><canvas id="catDonut"></canvas>
        <div class="donut-center"><div class="big">2.458</div><div class="small">Total</div></div></div></div>
  </div>
  <div class="card"><div class="card-head"><span class="card-title">Detalhamento</span></div>
    <table class="tbl"><thead><tr><th>Categoria</th><th>Cabeças</th><th>Participação</th><th>Peso médio</th><th>Tendência</th></tr></thead><tbody>
    ${p.categorias.map((c,i)=>`<tr><td><span class="legend-dot" style="background:${c.color};display:inline-block;margin-right:8px"></span><strong>${c.name}</strong></td>
      <td class="num">${c.value}</td><td>${c.pct}</td><td>${[520,410,180,690,175,340][i]} kg</td>
      <td class="${i%2?'trend-up':'trend-down'}">${i%2?'↑ '+(2+i)+'%':'↓ '+(1+i)+'%'}</td></tr>`).join('')}
    </tbody></table></div>`;
}

function pecMovimentacoes(){
  const p=DATA.pecuaria;
  return `<div class="grid g-3">${p.movimentacoes.map(m=>`
    <div class="kpi" style="--accent:${m.color};--accent-soft:${m.bg}">
      <div class="kpi-top"><div class="kpi-ico">${m.ico}</div><div class="kpi-label">${m.name}</div></div>
      <div class="kpi-value">${m.value}<span class="kpi-unit">cabeças</span></div></div>`).join('')}
    <div class="kpi" style="--accent:#22c55e"><div class="kpi-top"><div class="kpi-ico">📈</div><div class="kpi-label">Saldo do Período</div></div>
      <div class="kpi-value">+78<span class="kpi-unit">cabeças</span></div></div>
    <div class="kpi" style="--accent:#8b5cf6"><div class="kpi-top"><div class="kpi-ico">💰</div><div class="kpi-label">Valor Movimentado</div></div>
      <div class="kpi-value">R$ 1,2<span class="kpi-unit">mi</span></div></div></div>
  <div class="card"><div class="card-head"><span class="card-title">Fluxo de Movimentações (12 meses)</span></div>
    <div class="chart-box lg"><canvas id="movChart"></canvas></div></div>`;
}

function pecSanidade(){
  const p=DATA.pecuaria;
  return `<div class="grid g-2-1">
    <div class="card"><div class="card-head"><span class="card-title">Situação Sanitária do Rebanho</span></div>
      <div style="display:grid;grid-template-columns:220px 1fr;gap:20px;align-items:center">
      <div class="donut-wrap" style="height:220px"><canvas id="healthDonut"></canvas>
        <div class="donut-center"><div class="big" style="color:#22c55e">92%</div><div class="small">Saudável</div></div></div>
      <div class="legend">${p.sanidade.map(s=>`
        <div class="legend-row"><span class="legend-dot" style="background:${s.color}"></span>
        <span class="legend-name">${s.name}</span><span class="legend-val">${s.value}</span>
        <span class="legend-pct">${s.pct}</span></div>`).join('')}</div></div></div>
    <div class="card"><div class="card-head"><span class="card-title">Calendário Sanitário</span></div>
      <div class="mv-list">
        <div class="mv-item"><div class="mv-ico" style="background:rgba(239,68,68,.15);color:#ef4444">💉</div><span class="mv-name">Vacinações em atraso</span><span class="mv-val" style="font-size:16px">3</span></div>
        <div class="mv-item"><div class="mv-ico" style="background:rgba(245,158,11,.15);color:#f59e0b">📅</div><span class="mv-name">Próximas 7 dias</span><span class="mv-val" style="font-size:16px">42</span></div>
        <div class="mv-item"><div class="mv-ico" style="background:rgba(34,197,94,.15);color:#22c55e">✅</div><span class="mv-name">Concluídas no mês</span><span class="mv-val" style="font-size:16px">318</span></div>
        <div class="mv-item"><div class="mv-ico" style="background:rgba(59,130,246,.15);color:#3b82f6">🧪</div><span class="mv-name">Exames pendentes</span><span class="mv-val" style="font-size:16px">17</span></div>
      </div></div></div>
  <div class="section-title">Alertas Sanitários</div>
  <div class="alerts-row">${p.alerts.map(a=>alertCard(a)).join('')}</div>`;
}

function pecPastagens(){
  const p=DATA.pecuaria;
  return `<div class="grid g-2-1">
    <div class="card"><div class="card-head"><span class="card-title">Mapa de Pastos / Ocupação</span></div>
      <div class="map-box">${farmMapSvg(p.pastos)}</div></div>
    <div class="card"><div class="card-head"><span class="card-title">Lotação por Pasto</span></div>
      <div class="pasto-list">${p.pastos.map(pt=>`
        <div class="pasto-row"><span class="legend-dot" style="background:${pt.color}"></span>
        <span class="legend-name">${pt.name}</span><span class="pasto-val">${pt.value} cab.</span></div>`).join('')}</div>
      <div class="card-head" style="margin-top:18px"><span class="card-title">Capacidade de Suporte</span></div>
      <div class="chart-box sm"><canvas id="pastoBar"></canvas></div></div></div>`;
}

function pecReproducao(){
  return `<div class="grid g-3">
    <div class="kpi" style="--accent:#ec4899"><div class="kpi-top"><div class="kpi-ico">🐣</div><div class="kpi-label">Prenhez Confirmada</div></div><div class="kpi-value">27<span class="kpi-unit">fêmeas</span></div><div class="kpi-foot"><span class="trend-up">↑ esta semana</span></div></div>
    <div class="kpi" style="--accent:#22c55e"><div class="kpi-top"><div class="kpi-ico">📊</div><div class="kpi-label">Taxa de Prenhez</div></div><div class="kpi-value">78<span class="kpi-unit">%</span></div><div class="kpi-foot"><span class="trend-up">+4 p.p. vs safra</span></div></div>
    <div class="kpi" style="--accent:#3b82f6"><div class="kpi-top"><div class="kpi-ico">📅</div><div class="kpi-label">Partos Previstos (30d)</div></div><div class="kpi-value">64<span class="kpi-unit">cabeças</span></div></div>
    <div class="kpi" style="--accent:#f59e0b"><div class="kpi-top"><div class="kpi-ico">🧬</div><div class="kpi-label">IATF Realizadas</div></div><div class="kpi-value">312<span class="kpi-unit">no ano</span></div></div>
    <div class="kpi" style="--accent:#8b5cf6"><div class="kpi-top"><div class="kpi-ico">⏱️</div><div class="kpi-label">Intervalo entre Partos</div></div><div class="kpi-value">14,2<span class="kpi-unit">meses</span></div></div>
    <div class="kpi" style="--accent:#22d3ee"><div class="kpi-top"><div class="kpi-ico">🐮</div><div class="kpi-label">Desmame Médio</div></div><div class="kpi-value">208<span class="kpi-unit">kg</span></div></div></div>
  <div class="card"><div class="card-head"><span class="card-title">Eficiência Reprodutiva (12 meses)</span></div>
    <div class="chart-box lg"><canvas id="reproChart"></canvas></div></div>`;
}

function pecPesagens(){
  return `<div class="grid g-2-1">
    <div class="card"><div class="card-head"><span class="card-title">Evolução do Peso Médio (kg)</span></div>
      <div class="chart-box lg"><canvas id="weightChart"></canvas></div></div>
    <div class="card"><div class="card-head"><span class="card-title">Indicadores</span></div>
      <div class="mv-list">
        <div class="mv-item"><div class="mv-ico" style="background:rgba(34,211,238,.15);color:#22d3ee">⚖️</div><span class="mv-name">Peso médio atual</span><span class="mv-val" style="font-size:18px">478 <span class="mv-unit">kg</span></span></div>
        <div class="mv-item"><div class="mv-ico" style="background:rgba(34,197,94,.15);color:#22c55e">📈</div><span class="mv-name">GMD (ganho médio diário)</span><span class="mv-val" style="font-size:18px">0,92 <span class="mv-unit">kg/dia</span></span></div>
        <div class="mv-item"><div class="mv-ico" style="background:rgba(139,92,246,.15);color:#8b5cf6">🎯</div><span class="mv-name">Meta de abate</span><span class="mv-val" style="font-size:18px">520 <span class="mv-unit">kg</span></span></div>
        <div class="mv-item"><div class="mv-ico" style="background:rgba(245,158,11,.15);color:#f59e0b">📅</div><span class="mv-name">Previsão p/ meta</span><span class="mv-val" style="font-size:18px">46 <span class="mv-unit">dias</span></span></div>
      </div></div></div>`;
}

/* ---- Agricultura sub-views ---- */
function agClima(){
  const a=DATA.agricultura;
  return `${kpiRow(a.kpis)}
  <div class="grid g-2">
    <div class="card"><div class="card-head"><span class="card-title">Umidade do Solo por Profundidade</span></div>
      <div class="chart-box lg"><canvas id="soilChart"></canvas></div></div>
    <div class="card"><div class="card-head"><span class="card-title">Pluviometria Diária (mm)</span></div>
      <div class="chart-box lg"><canvas id="rainChart"></canvas></div></div></div>
  <div class="grid g-1-2">
    <div class="card"><div class="card-head"><span class="card-title">Previsão do Tempo</span></div>
      <div class="weather-row">${a.weather.map(w=>`<div class="wx"><div class="wx-day">${w.day}</div><div class="wx-ico">${w.ico}</div><div class="wx-temp">${w.t}</div><div class="wx-rain">${w.rain}</div></div>`).join('')}</div></div>
    <div class="card"><div class="card-head"><span class="card-title">Reservatórios</span></div>
      ${a.reservatorios.map(r=>`<div class="res-row"><span class="res-name">💧 ${r.name}</span>
        <div class="res-track"><div class="res-fill" style="width:${r.pct}%"></div></div>
        <span style="color:var(--txt-2)">${r.cap}</span><span class="${r.up?'trend-up':'trend-down'}">${r.var}</span></div>`).join('')}</div></div>`;
}

function agIrrigacao(){
  const a=DATA.agricultura;
  return `<div class="grid g-3">
    <div class="kpi" style="--accent:#22d3ee"><div class="kpi-top"><div class="kpi-ico">🚿</div><div class="kpi-label">Eficiência Média</div></div><div class="kpi-value">82<span class="kpi-unit">%</span></div></div>
    <div class="kpi" style="--accent:#3b82f6"><div class="kpi-top"><div class="kpi-ico">💧</div><div class="kpi-label">Aplicado (7 dias)</div></div><div class="kpi-value">104<span class="kpi-unit">mm</span></div></div>
    <div class="kpi" style="--accent:#f59e0b"><div class="kpi-top"><div class="kpi-ico">💡</div><div class="kpi-label">Economia de Água</div></div><div class="kpi-value">18<span class="kpi-unit">%</span></div><div class="kpi-foot"><span class="trend-up">vs manejo convencional</span></div></div></div>
  <div class="card"><div class="card-head"><span class="card-title">Irrigação — Executado × Programado (7 dias)</span></div>
    <div class="chart-box lg"><canvas id="irrChart"></canvas></div></div>`;
}

function agNdvi(){
  return `<div class="grid g-2-1">
    <div class="card"><div class="card-head"><span class="card-title">Mapa NDVI da Propriedade</span></div>
      <div class="map-box" style="height:380px">${ndviMapSvg()}
        <div class="map-legend"><h5>Índice NDVI</h5>
          <div class="ml-row"><span class="ml-sw" style="background:#15803d"></span>0,90–1,00 Excelente</div>
          <div class="ml-row"><span class="ml-sw" style="background:#4ade80"></span>0,70–0,90 Bom</div>
          <div class="ml-row"><span class="ml-sw" style="background:#facc15"></span>0,50–0,70 Médio</div>
          <div class="ml-row"><span class="ml-sw" style="background:#f97316"></span>0,30–0,50 Baixo</div>
          <div class="ml-row"><span class="ml-sw" style="background:#dc2626"></span>0,00–0,30 Muito baixo</div></div></div></div>
    <div class="card"><div class="card-head"><span class="card-title">Evolução do NDVI (12 meses)</span></div>
      <div class="chart-box lg"><canvas id="ndviChart"></canvas></div></div></div>`;
}

function agPragas(){
  return `<div class="grid g-3">
    <div class="kpi" style="--accent:#f59e0b"><div class="kpi-top"><div class="kpi-ico">🐛</div><div class="kpi-label">Risco Lagarta Helicoverpa</div></div><div class="kpi-value">60<span class="kpi-unit">%</span></div><div class="kpi-foot">Risco moderado · 7 dias</div></div>
    <div class="kpi" style="--accent:#ef4444"><div class="kpi-top"><div class="kpi-ico">🍄</div><div class="kpi-label">Risco Ferrugem Asiática</div></div><div class="kpi-value">35<span class="kpi-unit">%</span></div><div class="kpi-foot">Risco baixo</div></div>
    <div class="kpi" style="--accent:#22c55e"><div class="kpi-top"><div class="kpi-ico">🛡️</div><div class="kpi-label">Talhões Monitorados</div></div><div class="kpi-value">24<span class="kpi-unit">/24</span></div></div></div>
  <div class="card"><div class="card-head"><span class="card-title">Nível de Infestação por Talhão</span></div>
    <div class="chart-box lg"><canvas id="pragasBar"></canvas></div></div>
  <div class="section-title">Recomendações Fitossanitárias</div>
  ${DATA.agricultura.recomendacoes.map(r=>`<div class="ai-card"><div class="ai-ico" style="background:${r.bg};color:${r.color}">${r.ico}</div>
    <div class="ai-body"><div class="ai-desc" style="font-size:13px;color:var(--txt)">${r.desc}</div></div>
    <button class="rec-action" onclick="toast('Ação registrada ✓')">Ação</button></div>`).join('')}`;
}

function agColheita(){
  const a=DATA.agricultura;
  return `<div class="grid g-2">
    <div class="card"><div class="card-head"><span class="card-title">Produtividade Estimada por Safra (sc/ha)</span></div>
      <div class="chart-box lg"><canvas id="prodChart"></canvas></div></div>
    <div class="card"><div class="card-head"><span class="card-title">Área por Cultura</span></div>
      <div class="chart-box lg"><canvas id="cultDonut"></canvas></div></div></div>
  <div class="card"><div class="card-head"><span class="card-title">Resumo por Talhão</span></div>
    <table class="tbl"><thead><tr><th>Talhão</th><th>Cultura</th><th>Área (ha)</th><th>NDVI</th><th>Umidade</th><th>Irrigação</th><th>Produtividade</th><th>Risco</th></tr></thead><tbody>
    ${a.talhoes.map(t=>`<tr><td><strong>${t.id}</strong></td><td>${t.cultura}</td><td>${t.area}</td>
      <td class="${parseFloat(t.ndvi.replace(',','.'))>=0.78?'ndvi-good':'ndvi-mid'}">${t.ndvi}</td>
      <td>${t.umid}</td><td>${t.irr}</td><td class="num">${t.prod}</td>
      <td><span class="pill ${t.risco}">${t.riscoTxt}</span></td></tr>`).join('')}</tbody></table></div>`;
}

function agPredicoes(){
  const a=DATA.agricultura;
  return `<div class="grid g-2">
    <div class="card"><div class="card-head"><span class="card-title">Predições Inteligentes · IA</span></div>
      ${a.predicoes.map(pr=>`<div class="ai-card"><div class="ai-ico" style="background:${pr.bg};color:${pr.color}">${pr.ico}</div>
        <div class="ai-body"><div class="ai-label" style="color:${pr.color}">${pr.label}</div><div class="ai-desc">${pr.desc}</div></div>
        <div class="ai-metric"><div class="m" style="color:${pr.color}">${pr.m}</div><div class="l">${pr.l}</div></div></div>`).join('')}</div>
    <div class="card"><div class="card-head"><span class="card-title">Recomendações & Insights</span></div>
      ${a.recomendacoes.map(r=>`<div class="ai-card"><div class="ai-ico" style="background:${r.bg};color:${r.color}">${r.ico}</div>
        <div class="ai-body"><div class="ai-desc" style="font-size:13px;color:var(--txt)">${r.desc}</div></div>
        <button class="rec-action" onclick="toast('Ação registrada ✓')">Ação</button></div>`).join('')}
      <div style="margin-top:12px">${a.insights.map(i=>`<div class="insight"><span class="i-ico">${i.ico}</span><span>${i.txt}</span></div>`).join('')}</div></div></div>`;
}

/* ---- genéricos: alertas / relatórios ---- */
function alertasView(mod){
  const list = DATA[mod].alerts;
  return `<div class="alerts-row" style="grid-template-columns:repeat(2,1fr)">${list.concat(list).map(a=>alertCard(a)).join('')}</div>`;
}
function relatoriosView(mod){
  const items = mod==='pecuaria'
    ? ['Efetivo do rebanho','Movimentações do mês','Relatório sanitário','Índices reprodutivos','Ganho de peso / GMD','Ocupação de pastos']
    : ['Produtividade por talhão','Consumo de água / irrigação','Histórico NDVI','Monitoramento de pragas','Balanço hídrico','Previsão de colheita'];
  return `<div class="grid g-3">${items.map(t=>`
    <div class="card" style="cursor:pointer" onclick="toast('Gerando relatório: ${t}…')">
      <div class="kpi-top"><div class="kpi-ico" style="background:rgba(34,197,94,.15);color:#22c55e">📄</div>
      <div style="font-weight:700;font-size:14px">${t}</div></div>
      <p style="color:var(--txt-2);font-size:12.5px;margin-top:10px;line-height:1.5">Exportação em PDF / Excel · atualizado em tempo real com os dados da operação.</p>
      <button class="rec-action" style="margin-top:14px;margin-left:0">Gerar →</button></div>`).join('')}</div>`;
}

/* ============================================================
   MAPAS 3D (MapLibre GL + terreno real)
   Textura: satélite Esri World Imagery
   Relevo 3D: DEM (terrarium) — AWS Terrain Tiles, sem chave
   ============================================================ */
const ESRI_SAT='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
const DEM_TILES='https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png';
const EXAG=1.7;
let activeMaps = [];
let pendingMaps = [];
let mapSeq = 0;

/* mapa de pastos (satélite 3D + polígonos + contagem) */
function farmMapSvg(pastos){
  const id='map_'+(++mapSeq);
  pendingMaps.push({id, type:'pasture', pastos});
  return `<div id="${id}" class="leaflet-map"></div>`;
}
/* mapa NDVI (satélite 3D + talhões coloridos + sensores) */
function ndviMapSvg(){
  const id='map_'+(++mapSeq);
  pendingMaps.push({id, type:'ndvi'});
  return `<div id="${id}" class="leaflet-map"></div>`;
}

function destroyMaps(){ activeMaps.forEach(m=>{try{m.remove();}catch(e){}}); activeMaps=[]; pendingMaps=[]; }

function terrainStyle(){
  return {version:8,
    sources:{
      sat:{type:'raster',tiles:[ESRI_SAT],tileSize:256,attribution:'Imagery © Esri · Maxar · Earthstar · Terrain © AWS'},
      dem:{type:'raster-dem',tiles:[DEM_TILES],tileSize:256,encoding:'terrarium',maxzoom:14}
    },
    layers:[
      {id:'bg',type:'background',paint:{'background-color':'#0d1a12'}},
      {id:'sat',type:'raster',source:'sat'}
    ],
    terrain:{source:'dem',exaggeration:EXAG}
  };
}

/* monta grade de talhões/pastos como GeoJSON de polígonos */
function buildGrid(baseLng, baseLat, cols, rows, dLng, dLat, gap, meta){
  const feats=[], markers=[]; let i=0;
  for(let r=0;r<rows;r++) for(let c=0;c<cols;c++){
    if(i>=meta.length) break;
    const lng0=baseLng+c*dLng, lat0=baseLat-r*dLat;
    const lng1=lng0+dLng*gap, lat1=lat0-dLat*gap;
    const m=meta[i];
    feats.push({type:'Feature',properties:{color:m.color},geometry:{type:'Polygon',
      coordinates:[[[lng0,lat0],[lng1,lat0],[lng1,lat1],[lng0,lat1],[lng0,lat0]]]}});
    markers.push({lngLat:[(lng0+lng1)/2,(lat0+lat1)/2], html:m.html});
    i++;
  }
  return {fc:{type:'FeatureCollection',features:feats}, markers};
}

function makeMap(id, center, meta, opts){
  const map=new maplibregl.Map({
    container:id, style:terrainStyle(),
    center, zoom:opts.zoom, pitch:opts.pitch, bearing:opts.bearing,
    attributionControl:true, antialias:true, maxPitch:80, cooperativeGestures:false
  });
  map.addControl(new maplibregl.NavigationControl({visualizePitch:true}),'top-left');
  map.addControl(new maplibregl.TerrainControl({source:'dem',exaggeration:EXAG}),'top-left');
  map.scrollZoom.disable();                         // não sequestra o scroll da página
  map.on('load',()=>{
    map.setTerrain({source:'dem',exaggeration:EXAG});
    map.addSource('fields',{type:'geojson',data:meta.fc});
    map.addLayer({id:'fields-fill',type:'fill',source:'fields',
      paint:{'fill-color':['get','color'],'fill-opacity':opts.fillOpacity}});
    map.addLayer({id:'fields-line',type:'line',source:'fields',
      paint:{'line-color':['get','color'],'line-width':opts.lineWidth,'line-opacity':.9}});
    meta.markers.forEach(mk=>{
      const el=document.createElement('div'); el.innerHTML=mk.html;
      new maplibregl.Marker({element:el.firstElementChild,anchor:'center'}).setLngLat(mk.lngLat).addTo(map);
    });
  });
  return map;
}

function initMaps(){
  pendingMaps.forEach(m=>{
    if(!document.getElementById(m.id)) return;
    activeMaps.push(m.type==='ndvi' ? buildNdviMap(m.id) : buildPastureMap(m.id, m.pastos));
  });
  pendingMaps=[];
}

/* Talhões NDVI — relevo real em região de café da Mantiqueira (MG) */
function buildNdviMap(id){
  const baseLng=-46.120, baseLat=-22.220, cols=4, rows=3, dLng=0.017, dLat=0.015, gap=.9;
  const colors=['#15803d','#4ade80','#facc15','#f97316','#22c55e','#65a30d','#eab308','#84cc16','#16a34a','#4ade80','#facc15','#f59e0b'];
  const meta=colors.map((c,i)=>({color:c, html:'<div class="map-sensor">📡</div>'}));
  const grid=buildGrid(baseLng,baseLat,cols,rows,dLng,dLat,gap,meta);
  const center=[baseLng+cols*dLng/2, baseLat-rows*dLat/2];
  return makeMap(id, center, grid, {zoom:12.6, pitch:60, bearing:-22, fillOpacity:.45, lineWidth:1.5});
}

/* Pastos — relevo real em região de pecuária serrana (Sul de Minas) */
function buildPastureMap(id, pastos){
  const baseLng=-44.560, baseLat=-22.360, cols=3, rows=2, dLng=0.024, dLat=0.022, gap=.9;
  const meta=pastos.map(p=>({color:p.color, html:`<div class="map-marker" style="border-color:${p.color}">${p.value}</div>`}));
  const grid=buildGrid(baseLng,baseLat,cols,rows,dLng,dLat,gap,meta);
  const center=[baseLng+cols*dLng/2, baseLat-rows*dLat/2];
  return makeMap(id, center, grid, {zoom:12.4, pitch:62, bearing:-18, fillOpacity:.32, lineWidth:2});
}

/* ============================================================
   CHARTS
   ============================================================ */
const grad = (ctx, c1, c2) => { const g=ctx.createLinearGradient(0,0,0,240); g.addColorStop(0,c1); g.addColorStop(1,c2); return g; };

function initCharts(){
  const P=DATA.pecuaria, A=DATA.agricultura;

  if($('#catDonut')) charts.push(new Chart($('#catDonut'),{type:'doughnut',
    data:{labels:P.categorias.map(c=>c.name),datasets:[{data:P.categorias.map(c=>c.value),backgroundColor:P.categorias.map(c=>c.color),borderWidth:0}]},
    options:{cutout:'72%',plugins:{legend:{display:false}},maintainAspectRatio:false}}));

  if($('#healthDonut')) charts.push(new Chart($('#healthDonut'),{type:'doughnut',
    data:{labels:P.sanidade.map(s=>s.name),datasets:[{data:[2259,142,32,25],backgroundColor:P.sanidade.map(s=>s.color),borderWidth:0}]},
    options:{cutout:'75%',plugins:{legend:{display:false}},maintainAspectRatio:false}}));

  if($('#evolChart')){const cx=$('#evolChart').getContext('2d');
    charts.push(new Chart(cx,{type:'line',
    data:{labels:DATA.meses,datasets:[{data:P.evolucao,borderColor:'#22c55e',backgroundColor:grad(cx,'rgba(34,197,94,.35)','rgba(34,197,94,0)'),fill:true,tension:.4,borderWidth:2.5,pointBackgroundColor:'#22c55e',pointRadius:3}]},
    options:baseLine()}));}

  if($('#weightChart')){const cx=$('#weightChart').getContext('2d');
    charts.push(new Chart(cx,{type:'line',
    data:{labels:DATA.meses.slice(0,10),datasets:[{data:P.pesoGanho,borderColor:'#22d3ee',backgroundColor:grad(cx,'rgba(34,211,238,.3)','rgba(34,211,238,0)'),fill:true,tension:.4,borderWidth:2.5,pointRadius:3,pointBackgroundColor:'#22d3ee'}]},
    options:baseLine()}));}

  if($('#catBar')) charts.push(new Chart($('#catBar'),{type:'bar',
    data:{labels:P.categorias.map(c=>c.name),datasets:[{data:P.categorias.map(c=>c.value),backgroundColor:P.categorias.map(c=>c.color),borderRadius:8}]},
    options:baseBar()}));

  if($('#movChart')) charts.push(new Chart($('#movChart'),{type:'bar',
    data:{labels:DATA.meses,datasets:[
      {label:'Entradas',data:[90,110,95,120,105,128,115,130,122,140,135,128],backgroundColor:'#22c55e',borderRadius:6},
      {label:'Saídas',data:[70,85,60,90,78,96,82,100,88,95,92,96],backgroundColor:'#ef4444',borderRadius:6},
      {label:'Nascimentos',data:[40,52,45,58,50,62,55,68,60,64,58,58],backgroundColor:'#3b82f6',borderRadius:6}]},
    options:baseBar(true)}));

  if($('#pastoBar')) charts.push(new Chart($('#pastoBar'),{type:'bar',indexAxis:'y',
    data:{labels:P.pastos.map(p=>p.name.split('·')[1]),datasets:[{data:P.pastos.map(p=>p.value),backgroundColor:P.pastos.map(p=>p.color),borderRadius:6}]},
    options:baseBar()}));

  if($('#reproChart')) charts.push(new Chart($('#reproChart'),{type:'line',
    data:{labels:DATA.meses,datasets:[
      {label:'Taxa de Prenhez (%)',data:[68,70,71,72,74,73,75,76,77,76,78,78],borderColor:'#ec4899',tension:.4,borderWidth:2.5,pointRadius:3},
      {label:'Taxa de Desmame (%)',data:[60,62,63,65,66,64,67,68,69,70,71,72],borderColor:'#8b5cf6',tension:.4,borderWidth:2.5,pointRadius:3}]},
    options:baseLine(true)}));

  /* --- Agricultura --- */
  if($('#soilChart')) charts.push(new Chart($('#soilChart'),{type:'line',
    data:{labels:DATA.dias7,datasets:[
      {label:'10 cm',data:A.umidadeSolo.p10,borderColor:'#22c55e',tension:.4,borderWidth:2.5,pointRadius:2},
      {label:'30 cm',data:A.umidadeSolo.p30,borderColor:'#3b82f6',tension:.4,borderWidth:2.5,pointRadius:2},
      {label:'60 cm',data:A.umidadeSolo.p60,borderColor:'#f59e0b',tension:.4,borderWidth:2.5,pointRadius:2}]},
    options:baseLine(true)}));

  if($('#ndviChart')){const cx=$('#ndviChart').getContext('2d');
    charts.push(new Chart(cx,{type:'line',
    data:{labels:DATA.meses,datasets:[{data:A.ndvi,borderColor:'#22c55e',backgroundColor:grad(cx,'rgba(34,197,94,.3)','rgba(34,197,94,0)'),fill:true,tension:.4,borderWidth:2.5,pointRadius:3,pointBackgroundColor:'#22c55e'}]},
    options:baseLine(false,{min:0,max:1})}));}

  if($('#rainChart')) charts.push(new Chart($('#rainChart'),{type:'bar',
    data:{labels:DATA.dias7,datasets:[{data:A.pluviometria,backgroundColor:'#3b82f6',borderRadius:8}]},
    options:baseBar()}));

  if($('#irrChart')) charts.push(new Chart($('#irrChart'),{type:'bar',
    data:{labels:DATA.dias7,datasets:[
      {type:'bar',label:'Executado (mm)',data:A.irrigacao.executado,backgroundColor:'#22c55e',borderRadius:8},
      {type:'line',label:'Programado (mm)',data:DATA.dias7.map(()=>A.irrigacao.programado),borderColor:'#3b82f6',borderDash:[6,4],borderWidth:2,pointRadius:0,tension:0}]},
    options:baseBar(true)}));

  if($('#prodChart')) charts.push(new Chart($('#prodChart'),{type:'bar',
    data:{labels:A.safras,datasets:[{data:A.produtividade,backgroundColor:A.safras.map((_,i)=>i===A.safras.length-1?'#22c55e':'#3b82f6'),borderRadius:8}]},
    options:baseBar()}));

  if($('#cultDonut')) charts.push(new Chart($('#cultDonut'),{type:'doughnut',
    data:{labels:['Soja','Milho','Algodão','Pastagem','Outros'],datasets:[{data:[4820,3150,2100,1670,800],backgroundColor:['#22c55e','#f59e0b','#8b5cf6','#3b82f6','#64748b'],borderWidth:0}]},
    options:{cutout:'62%',plugins:{legend:{position:'bottom',labels:{padding:14,usePointStyle:true}}},maintainAspectRatio:false}}));

  if($('#pragasBar')) charts.push(new Chart($('#pragasBar'),{type:'bar',
    data:{labels:['T-01','T-02','T-03','T-04','T-05','T-06','T-07','T-08'],datasets:[
      {label:'Infestação (%)',data:[8,15,32,12,18,9,22,14],backgroundColor:['#22c55e','#f59e0b','#ef4444','#22c55e','#f59e0b','#22c55e','#f59e0b','#22c55e'],borderRadius:6}]},
    options:baseBar()}));
}

function baseLine(legend=false, y={}){
  return {maintainAspectRatio:false,interaction:{mode:'index',intersect:false},
    plugins:{legend:{display:legend,position:'top',labels:{usePointStyle:true,padding:14}}},
    scales:{x:{grid:{display:false}},y:{...y,grid:{color:'rgba(30,43,69,.5)'},beginAtZero:y.min===undefined}}};
}
function baseBar(legend=false){
  return {maintainAspectRatio:false,plugins:{legend:{display:legend,position:'top',labels:{usePointStyle:true,padding:14}}},
    scales:{x:{grid:{display:false},stacked:false},y:{grid:{color:'rgba(30,43,69,.5)'},beginAtZero:true}}};
}

/* ============================================================
   ROUTING / RENDER
   ============================================================ */
const VIEWS = {
  pecuaria:{
    visao:{t:'Visão Geral',s:'Painel consolidado da operação pecuária em tempo real',r:pecuariaVisao},
    rebanho:{t:'Rebanho',s:'Efetivo, composição e evolução do rebanho',r:pecRebanho},
    categorias:{t:'Categorias',s:'Distribuição detalhada por categoria animal',r:pecCategorias},
    movimentacoes:{t:'Movimentações',s:'Entradas, saídas, nascimentos e óbitos',r:pecMovimentacoes},
    sanidade:{t:'Sanidade',s:'Situação sanitária e calendário de manejo',r:pecSanidade},
    reproducao:{t:'Reprodução',s:'Índices reprodutivos e eficiência',r:pecReproducao},
    pesagens:{t:'Pesagens',s:'Ganho de peso, GMD e projeção de abate',r:pecPesagens},
    pastagens:{t:'Pastagens',s:'Ocupação, lotação e capacidade de suporte',r:pecPastagens},
    alertas:{t:'Alertas',s:'Central de alertas da operação',r:()=>alertasView('pecuaria')},
    relatorios:{t:'Relatórios',s:'Exportação de relatórios gerenciais',r:()=>relatoriosView('pecuaria')},
  },
  agricultura:{
    visao:{t:'Visão Geral',s:'Monitoramento inteligente da produção agrícola',r:agriculturaVisao},
    clima:{t:'Clima & Solo',s:'Umidade, pluviometria e condições climáticas',r:agClima},
    irrigacao:{t:'Irrigação',s:'Manejo hídrico e eficiência de aplicação',r:agIrrigacao},
    ndvi:{t:'Vegetação (NDVI)',s:'Índice de vegetação e vigor da cultura',r:agNdvi},
    pragas:{t:'Pragas & Doenças',s:'Monitoramento fitossanitário e risco',r:agPragas},
    colheita:{t:'Colheita',s:'Produtividade estimada e desempenho por talhão',r:agColheita},
    predicoes:{t:'Predições · IA',s:'Modelos preditivos e recomendações inteligentes',r:agPredicoes},
    alertas:{t:'Alertas',s:'Central de alertas da operação',r:()=>alertasView('agricultura')},
    relatorios:{t:'Relatórios',s:'Exportação de relatórios agronômicos',r:()=>relatoriosView('agricultura')},
  },
};

function renderSidebar(){
  const menu=MENUS[currentModule];
  const label = currentModule==='pecuaria' ? 'PECUÁRIA INTELIGENTE' : 'AGRICULTURA DIGITAL';
  $('#sidebar').innerHTML = `
    <div class="nav-group-label">${label}</div>
    ${menu.map(m=>`<div class="nav-item ${m.id===currentView?'active':''}" data-view="${m.id}">
      <span class="ico">${m.ico}</span><span>${m.label}</span>
      ${m.badge?`<span class="nav-badge ${m.badgeCls||''}">${m.badge}</span>`:''}</div>`).join('')}
    <div class="side-cta">
      <h4>🚀 Konex Agro Premium</h4>
      <p>Desbloqueie IA preditiva avançada, integração com balanças e estações, e suporte 24×7.</p>
      <button onclick="toast('Nossa equipe entrará em contato 🤝')">Falar com especialista</button>
    </div>`;
  $$('.nav-item').forEach(n=>n.onclick=()=>go(n.dataset.view));
}
const $$=(s)=>Array.from(document.querySelectorAll(s));

function render(){
  destroyCharts();
  destroyMaps();
  const v=VIEWS[currentModule][currentView];
  $('#viewTitle').textContent=v.t;
  $('#viewSub').textContent=v.s;
  const root=$('#viewRoot');
  root.innerHTML=`<div class="fade">${v.r()}</div>`;
  requestAnimationFrame(()=>{ initCharts(); initMaps(); animateBars(); });
  renderSidebar();
  window.scrollTo({top:0,behavior:'smooth'});
}

function animateBars(){ setTimeout(()=>$$('.hbar-fill').forEach(b=>b.style.width=b.dataset.w),80); }

function go(view){ currentView=view; render(); }
function setModule(mod){
  currentModule=mod; currentView='visao';
  $$('.switch-btn').forEach(b=>b.classList.toggle('active',b.dataset.module===mod));
  render();
}

/* toast */
function toast(msg){
  let t=$('#toast'); if(!t){t=el(`<div id="toast" style="position:fixed;bottom:26px;left:50%;transform:translateX(-50%) translateY(20px);background:linear-gradient(135deg,#16a34a,#22c55e);color:#04140a;padding:12px 22px;border-radius:12px;font-weight:700;font-size:13.5px;box-shadow:0 10px 30px rgba(0,0,0,.4);opacity:0;transition:.3s;z-index:100"></div>`);document.body.appendChild(t);}
  t.textContent=msg; requestAnimationFrame(()=>{t.style.opacity='1';t.style.transform='translateX(-50%) translateY(0)';});
  clearTimeout(t._h); t._h=setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(-50%) translateY(20px)';},2400);
}

/* events */
$$('.switch-btn').forEach(b=>b.onclick=()=>setModule(b.dataset.module));
$('#refreshBtn').onclick=()=>{render();toast('Dados atualizados ✓');};
$('#brandHome').onclick=()=>go('visao');
$('#farmSelect').onchange=()=>{render();toast('Fazenda alterada ✓');};
$('#periodSelect').onchange=()=>{render();toast('Período atualizado ✓');};

/* init */
render();
