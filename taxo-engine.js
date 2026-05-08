/* ═══════════════════════════════════════
   TAXONOMY ENGINE — Matrix Generator
═══════════════════════════════════════ */
function generateMatrix() {
  wizState.uitha = parseFloat(document.getElementById('wizUitha').value);
  wizState.period = document.getElementById('wizPeriod').value;
  wizState.sport = document.getElementById('sportSelect').value;
  wizState.zone = document.getElementById('zoneSelect').value;

  document.getElementById('taxoWiz').style.display = 'none';
  document.getElementById('taxoDash').style.display = '';

  const icons = { entrenador: '⌬', atleta: '⎈' };
  const zoneLabels = { baja:'Baja (0–1,000m)', media:'Media (1,000–2,000m)', alta:'Alta (2,000–2,500m)', muyalta:'Muy Alta (2,500–3,000m)', extrema:'Extrema (3,000+m)' };
  const periodLabels = { prep:'A — Preparatorio', comp:'B — Competitivo', trans:'C — Transición' };

  document.getElementById('dIcon').textContent = icons[wizState.role] || '⌬';
  document.getElementById('dRole').textContent = wizState.role === 'entrenador' ? 'Entrenador' : 'Deportista';
  document.getElementById('dName').textContent = wizState.sport;
  document.getElementById('dSport').textContent = wizState.cat.toUpperCase() + ' · ' + zoneLabels[wizState.zone];
  document.getElementById('dIntro').textContent = `Matriz personalizada para ${wizState.role} de ${wizState.sport} en zona ${wizState.zone}. UITHA calibrado al ${wizState.uitha}%.`;
  document.getElementById('dUitha').textContent = wizState.uitha.toFixed(1) + '%';
  document.getElementById('dUitha').style.color = wizState.uitha >= 16 ? 'var(--green-pale)' : wizState.uitha >= 10 ? '#e0a040' : '#e05848';
  document.getElementById('dUithaBa').style.width = ((wizState.uitha / 30) * 100) + '%';
  document.getElementById('dUithaPos').textContent = wizState.uitha.toFixed(1) + '%';
  document.getElementById('dPeriod').textContent = periodLabels[wizState.period];
  document.getElementById('dZoneLabel').textContent = zoneLabels[wizState.zone];

  buildSemaforo();
  buildCrisma();
  buildSession();
  buildTP();
  buildArbol();
  buildProtocols();
  renderMacroModes();
}

/* ─── MODEL I: SEMÁFORO ─── */
function buildSemaforo() {
  const u = wizState.uitha;
  const activeZone = u >= 16 ? 'verde' : u >= 10 ? 'amarillo' : 'rojo';
  const isCoach = wizState.role === 'entrenador';

  const zones = {
    verde: { label: 'VERDE', range: 'UITHA ≥ 16%', items: isCoach
      ? ['Prescribir carga completa dentro del UITHA','Incluir bloques de alta intensidad si el periodo lo permite','Volumen según planificación del mesociclo','Monitorear señales de cruce en tiempo real','Permitir series de tolerancia al lactato en A3/B2']
      : ['Sesión completa según tu plan del día','Puedes incluir series de alta intensidad','Mantén monitoreo de SpO₂ durante la sesión','Hidratación cada 20 min obligatoria','Si la velocidad cae > UITHA% → para la serie'] },
    amarillo: { label: 'AMARILLO', range: 'UITHA 10–15.9%', items: isCoach
      ? ['Reducir volumen 20–30% respecto a la sesión planificada','Eliminar series de alta intensidad. Solo moderada','Acortar la sesión en 15–20 min si hay señales de fatiga','Monitoreo activo de cada atleta cada 10 min','Priorizar técnica sobre carga en todos los ejercicios']
      : ['Sesión modificada: reduce el volumen un 20–30%','Sin sprints ni series máximas hoy','Prioriza técnica perfecta sobre velocidad/peso','Si el RPE sube a 8+/10 en cualquier serie → para','Elongación y movilidad extras al final de la sesión'] },
    rojo: { label: 'ROJO', range: 'UITHA < 10%', items: isCoach
      ? ['Solo recuperación activa: movilidad, foam roller, stretching','Prohibida cualquier carga de entrenamiento estructurado','Evaluación clínica si el atleta lleva 3+ días en rojo','CRI-A cada 6 horas hasta salir de zona roja','Contactar cuerpo médico si hay síntomas adicionales']
      : ['Hoy NO entrenas. Solo recuperación activa suave','Movilidad articular + foam roller + respiración','Mide tu SpO₂ y HRV cada 6 horas','Prioriza sueño, hidratación y nutrición anti-inflamatoria','Si llevas 3 días en rojo → consulta con tu preparador'] }
  };

  let html = '';
  ['verde','amarillo','rojo'].forEach(z => {
    const d = zones[z]; const active = z === activeZone;
    const dotIcon = z === 'verde' ? '✓' : z === 'amarillo' ? '⊚' : '✕';
    html += `<div class="sem-col sem-${z}${active?' active-sem':''}"><div class="sem-head"><div class="sem-dot">${dotIcon}</div><div><div class="sem-label">${d.label}</div><div class="sem-range">${d.range}</div></div></div>${active?`<div class="sem-active-pill" style="background:rgba(200,164,74,.1);color:var(--gold);">◉ TU ESTADO ACTUAL</div>`:''}<ul class="sem-items">${d.items.map(i=>`<li>${i}</li>`).join('')}</ul></div>`;
  });
  document.getElementById('semGrid').innerHTML = html;

  const activeData = zones[activeZone];
  document.getElementById('sem-active-block').innerHTML = `<div class="ib-t">Estado actual: ${activeData.label} — ${activeData.range}</div><p>Tu UITHA de ${wizState.uitha.toFixed(1)}% te ubica en zona ${activeData.label}. ${activeZone === 'verde' ? 'Tienes margen para carga completa.' : activeZone === 'amarillo' ? 'Reduce la carga y prioriza la técnica.' : 'Solo recuperación hoy. Tu cuerpo necesita restaurarse.'}</p>`;
}

/* ─── MODEL II: CRISMA ─── */
function buildCrisma() {
  const criLevels = ['CRI ≥ 0.70\nÓptimo','CRI 0.50–0.69\nModerado','CRI 0.30–0.49\nBajo','CRI < 0.30\nCrítico'];
  const spo2Levels = ['SpO₂ ≥ 95%\nBaja alt.','SpO₂ 91–94%\nMedia','SpO₂ 89–91%\nAlta','SpO₂ 87–89%\nMuy alta','SpO₂ < 87%\nExtrema'];

  const matrix = [
    [{c:'A1',p:'22–25%',t:'MÁXIMO',bg:'#1a5030'},{c:'A2',p:'18–22%',t:'ALTO',bg:'#245838'},{c:'B1',p:'15–18%',t:'MODERADO+',bg:'#2e6640'},{c:'B2',p:'12–15%',t:'MODERADO',bg:'#3a7048'},{c:'C1',p:'8–12%',t:'BAJO',bg:'#446838'}],
    [{c:'A2',p:'16–20%',t:'ALTO',bg:'#245838'},{c:'B1',p:'13–17%',t:'MODERADO+',bg:'#2e6640'},{c:'B2',p:'10–14%',t:'MODERADO',bg:'#4a6838'},{c:'C1',p:'7–10%',t:'BAJO',bg:'#5a6830'},{c:'C2',p:'5–7%',t:'MÍNIMO',bg:'#685828'}],
    [{c:'B2',p:'10–14%',t:'MODERADO',bg:'#4a6838'},{c:'C1',p:'7–10%',t:'BAJO',bg:'#5a6830'},{c:'C2',p:'5–7%',t:'MÍNIMO',bg:'#685828'},{c:'D1',p:'3–5%',t:'RECUPER.',bg:'#6a4020'},{c:'D2',p:'0–3%',t:'PARAR',bg:'#802818'}],
    [{c:'C2',p:'5–7%',t:'MÍNIMO',bg:'#685828'},{c:'D1',p:'3–5%',t:'RECUPER.',bg:'#6a4020'},{c:'D2',p:'0–3%',t:'PARAR',bg:'#802818'},{c:'D2',p:'0%',t:'PARAR',bg:'#901818'},{c:'X',p:'0%',t:'EMERGENCIA',bg:'#a01010'}]
  ];

  let grid = '<div class="crisma-header"><span></span></div>';
  spo2Levels.forEach(s => { grid += `<div class="crisma-header"><span>${s}</span></div>`; });

  const userCriRow = wizState.uitha >= 16 ? 0 : wizState.uitha >= 10 ? 1 : wizState.uitha >= 5 ? 2 : 3;
  const zoneMap = { baja:0, media:1, alta:2, muyalta:3, extrema:4 };
  const userCol = zoneMap[wizState.zone] || 3;

  matrix.forEach((row, ri) => {
    grid += `<div class="crisma-row-label"><span>${criLevels[ri]}</span></div>`;
    row.forEach((cell, ci) => {
      const hl = ri === userCriRow && ci === userCol ? ' highlighted' : '';
      grid += `<div class="crisma-cell${hl}" style="background:${cell.bg};" onclick="showCrismaTooltip('${cell.c}','${cell.p}','${cell.t}','${cell.bg}')"><span class="cell-code">${cell.c}</span><span class="cell-pct">${cell.p}</span><span class="cell-tag">${cell.t}</span></div>`;
    });
  });

  document.getElementById('crismaGrid').innerHTML = grid;

  const legendColors = [{l:'Máximo',c:'#1a5030'},{l:'Alto',c:'#245838'},{l:'Moderado+',c:'#2e6640'},{l:'Moderado',c:'#4a6838'},{l:'Bajo',c:'#5a6830'},{l:'Mínimo',c:'#685828'},{l:'Recuperación',c:'#6a4020'},{l:'Parar',c:'#802818'},{l:'Emergencia',c:'#a01010'}];
  document.getElementById('crismaLegend').innerHTML = legendColors.map(l=>`<div class="crisma-legend-item"><div class="crisma-legend-dot" style="background:${l.c};"></div>${l.l}</div>`).join('');
}

function showCrismaTooltip(code,pct,tag,bg) {
  const tt = document.getElementById('crismaTooltip');
  tt.classList.add('show');
  document.getElementById('ctt-badge').style.background = bg;
  document.getElementById('ctt-code').textContent = code;
  document.getElementById('ctt-codelabel').textContent = tag;
  document.getElementById('ctt-title').textContent = `Zona ${code} — ${tag}`;
  document.getElementById('ctt-uitha').textContent = pct;
  document.getElementById('ctt-sub').textContent = `Rango de prescripción UITHA para esta combinación CRI × SpO₂`;
  document.getElementById('ctt-body').textContent = `En zona ${code}, el UITHA prescrito está entre ${pct}. ${tag === 'PARAR' || tag === 'EMERGENCIA' ? 'No se permite ninguna carga de entrenamiento.' : tag === 'RECUPER.' ? 'Solo recuperación activa suave.' : 'Carga ajustada al nivel de disponibilidad biológica.'}`;
}

/* ─── MODEL III: SESSION ─── */
function buildSession() {
  const u = wizState.uitha;
  let phases;
  if (u >= 16) {
    phases = [{n:'Calentamiento',d:15,c:'#2e5540',o:'Activación progresiva + movilidad dinámica'},{n:'Bloque Técnico',d:20,c:'#3a7048',o:'Trabajo técnico específico a intensidad moderada'},{n:'Bloque Principal',d:35,c:'#1a5030',o:'Carga completa: fuerza/potencia/resistencia según plan'},{n:'Vuelta a la calma',d:10,c:'#446838',o:'Elongación + respiración + registro SpO₂'}];
  } else if (u >= 10) {
    phases = [{n:'Calentamiento',d:15,c:'#685828',o:'Activación suave + chequeo de sensaciones'},{n:'Bloque Técnico',d:25,c:'#4a6838',o:'Técnica a intensidad reducida. Foco en calidad'},{n:'Bloque Moderado',d:20,c:'#5a6830',o:'Volumen –20–30%. Sin series máximas'},{n:'Vuelta a la calma',d:15,c:'#685828',o:'Movilidad extendida + foam roller + SpO₂'}];
  } else {
    phases = [{n:'Activación',d:10,c:'#6a4020',o:'Movilidad articular muy suave'},{n:'Recuperación',d:20,c:'#802818',o:'Foam roller + stretching + respiración nasal'},{n:'Reposo activo',d:15,c:'#685828',o:'Caminata suave o bicicleta plana ≤60% FCmáx'}];
  }
  const total = phases.reduce((s,p) => s + p.d, 0);
  let html = `<div class="sess-block-row">${phases.map(p => `<div class="sess-block" style="flex:${p.d};background:${p.c};"><div class="sess-block-label">${p.n}<br>${p.d}'</div></div>`).join('')}</div>`;
  html += `<div style="font-family:'Space Mono',monospace;font-size:9px;color:var(--muted);margin-bottom:16px;">Duración total: ${total} minutos</div>`;
  html += `<div class="sess-detail">${phases.map(p => `<div class="sess-d-block" style="border-top-color:${p.c};"><div class="sess-d-name">${p.n}</div><div class="sess-d-dur" style="color:${p.c};">${p.d}</div><div class="sess-d-unit">minutos</div><div class="sess-d-obj">${p.o}</div></div>`).join('')}</div>`;
  document.getElementById('sessionContent').innerHTML = html;
}

/* ─── MODEL IV: T:P ─── */
function buildTP() {
  const u = wizState.uitha;
  const ratios = [
    {type:'Aeróbico',desc:'Trabajo continuo de baja-media intensidad',work:u>=16?'1:0.3':'1:0.5',wpct:u>=16?77:67},
    {type:'Intervalos',desc:'Series con pausa entre repeticiones',work:u>=16?'1:1':'1:2',wpct:u>=16?50:33},
    {type:'Sprint/Potencia',desc:'Esfuerzos máximos de corta duración',work:u>=16?'1:3':'1:5',wpct:u>=16?25:17}
  ];
  let html = `<div class="tp-grid">${ratios.map((r,i) => `<div class="tp-card${i===1?' sel':''}" onclick="selectTP(${i})"><div class="tp-card-type">${r.type}</div><div class="tp-card-desc">${r.desc}</div></div>`).join('')}</div>`;
  const sel = ratios[1];
  html += `<div class="tp-result"><div class="tp-main-row"><div><div class="tp-ratio-label">RATIO TRABAJO:PAUSA</div><div class="tp-ratio-display">${sel.work}</div></div><div style="flex:1;min-width:200px;"><div class="tp-bars"><div class="tp-work-bar" style="width:${sel.wpct}%;">TRABAJO</div><div class="tp-rest-bar" style="width:${100-sel.wpct}%;">PAUSA</div></div></div></div><div class="tp-prescription" style="margin-top:16px;"><p style="font-size:12px;color:#9aacbc;line-height:1.75;">Con UITHA de <strong style="color:var(--gold);">${u.toFixed(1)}%</strong>, tu ratio T:P para intervalos es <strong style="color:var(--gold);">${sel.work}</strong>. ${u >= 16 ? 'Ratio favorable: puedes mantener pausas cortas.' : u >= 10 ? 'Ratio moderado: pausas más largas para asegurar recuperación entre series.' : 'Solo recuperación activa. No aplican ratios de trabajo.'}</p></div></div>`;
  document.getElementById('tpContent').innerHTML = html;
}

/* ─── MODEL V: ÁRBOL DE DECISIÓN ─── */
function buildArbol() {
  const steps = [
    {q:'¿Cuál es tu UITHA del día?',opts:['≥ 16% (Verde)','10–15.9% (Amarillo)','< 10% (Rojo)']},
    {q:'¿Has dormido ≥ 7 horas anoche?',opts:['Sí','No']},
    {q:'¿Sientes dolor muscular o articular > 4/10?',opts:['No','Sí']},
    {q:'¿Tu HRV matinal está por encima de tu media semanal?',opts:['Sí','No']}
  ];
  let html = '<div class="arbol-trail">';
  steps.forEach((s,i) => {
    html += `<div class="arbol-node"><div class="arbol-step-num">Decisión ${i+1} de ${steps.length}</div><div class="arbol-q">${s.q}</div><div class="arbol-opts">${s.opts.map(o => `<div class="arbol-opt" onclick="this.classList.toggle('sel')">${o}</div>`).join('')}</div></div>`;
  });
  html += `<div class="arbol-result show" style="background:rgba(200,164,74,.06);border-color:var(--border-s);"><div class="arbol-result-icon">⟡</div><div class="arbol-result-title" style="color:var(--gold-light);">Prescripción del Árbol</div><div class="arbol-result-body">Selecciona tus respuestas en cada nodo para obtener la prescripción personalizada del día. El árbol integra UITHA + sueño + dolor + HRV para una decisión completa. <strong style="color:var(--gold);">Con UITHA de ${wizState.uitha.toFixed(1)}%, tu punto de partida es zona ${wizState.uitha >= 16 ? 'VERDE' : wizState.uitha >= 10 ? 'AMARILLO' : 'ROJO'}.</strong></div></div>`;
  html += '</div>';
  document.getElementById('arbolContent').innerHTML = html;
}

/* ─── MODEL VI: PROTOCOLOS ─── */
function buildProtocols() {
  const sport = wizState.sport;
  const protocols = [
    {code:'P-01',name:'Protocolo de Activación Pre-Sesión',color:'var(--green-pale)',criterio:`Aplicar siempre antes de cada sesión de ${sport}. Duración: 12–15 min.`,accion:`<strong>Fase 1:</strong> Movilidad articular general (3 min). <strong>Fase 2:</strong> Activación específica del gesto deportivo (5 min). <strong>Fase 3:</strong> Incremento progresivo de intensidad hasta zona de trabajo (4 min). Verificar SpO₂ al finalizar.`},
    {code:'P-02',name:'Protocolo de Pausa Intra-Sesión',color:'var(--gold)',criterio:`Cuando la caída de rendimiento supera el UITHA% o RPE > 8/10 durante 2 series consecutivas.`,accion:`<strong>Pausa inmediata de 3–5 min.</strong> Medir SpO₂. Si SpO₂ < 85%: terminar la sesión. Si SpO₂ 85–88%: reducir intensidad 20%. Si SpO₂ > 88%: continuar con monitoreo cada serie.`},
    {code:'P-03',name:'Protocolo de Recuperación Post-Sesión',color:'var(--blue-light)',criterio:`Aplicar siempre después de cada sesión de intensidad moderada o alta.`,accion:`<strong>0–10 min:</strong> Vuelta a la calma activa (caminar, trote suave). <strong>10–20 min:</strong> Stretching estático + foam roller. <strong>20–30 min:</strong> Hidratación con electrolitos + registro de SpO₂ y RPE en bitácora. Nutrición post dentro de los 45 min.`},
    {code:'P-04',name:'Protocolo de Emergencia Hipóxica',color:'#e05848',criterio:`SpO₂ < 82% en cualquier momento, o síntomas de mal de altura agudo (cefalea intensa, náusea, confusión).`,accion:`<strong>PARAR INMEDIATAMENTE.</strong> Posición semi-sentada. Respiración nasal lenta y profunda. Si disponible: oxígeno suplementario. Si los síntomas persisten > 15 min: evacuación médica. NO continuar entrenando bajo ninguna circunstancia.`}
  ];
  let html = protocols.map(p => `<div class="proto-item" style="border-left-color:${p.color};"><div class="proto-header"><div><div class="proto-code" style="color:${p.color};">${p.code}</div><div class="proto-name">${p.name}</div></div></div><div class="proto-criterio">${p.criterio}</div><div class="proto-accion">${p.accion}</div></div>`).join('');
  document.getElementById('protoContent').innerHTML = html;
}
