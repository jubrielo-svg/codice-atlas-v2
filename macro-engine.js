/* ═══════════════════════════════════════
   MACROCICLO ENGINE — Dynamic Content
═══════════════════════════════════════ */
const MACRO_MODES = {
  individual: {
    A1: ['Circuitos de fuerza general con peso corporal: sentadillas, lunges, planchas, fondos — 3×12–15, descanso 60s','Trabajo técnico específico del gesto deportivo a intensidad suave (≤65% FCmáx)','Flexibilidad dinámica + movilidad articular: 15 min post-sesión obligatorio','Aeróbico continuo extensivo: 30–45 min a FC zona 1–2 (conversacional)','Core anti-rotación y anti-extensión: pallof press, dead bugs — 3×10'],
    A2: ['Intervalos aeróbicos extensivos: 4–6 × 5 min al 75–80% FCmáx, pausa 2 min activa','Fuerza submáxima: sentadilla, peso muerto — 4×6 al 70–75% 1RM','Técnica específica con volumen progresivo: +8–10% semanal si UITHA sube','Trabajo de umbral ventilatorio: 20–30 min a ritmo de umbral anaeróbico','Pliometría de bajo impacto: saltos al cajón, drop jumps bajos — 3×6'],
    A3: ['Series de tolerancia al lactato: 3–4 × 3 min al 85–90% FCmáx, pausa 3 min','Fuerza-potencia: cargadas, arranques — 5×3 al 80% 1RM con máxima velocidad','Sprint resistido: trineos, cuestas — 6×30m, pausa completa 3 min','Combinación técnica-táctica a intensidad competitiva simulada','Tests de referencia: CMJ, sprint 30m, Cooper — semana 14'],
    B1: ['Volumen reducido 40–60% vs pico A3. Solo calidad de ejecución','Activaciones neurales: 3–4 sprints al 95%, pausa completa 4 min','Técnica específica con foco en automatización del gesto','Movilidad y activación pre-competencia: protocolo RAMP','Visualización competitiva: 15 min diarios de ensayo mental'],
    B2: ['Solo calentamiento UITHA el día de competencia','Recuperación activa post-competencia: 20 min ≤60% FCmáx','Activación técnica si UITHA ≥ 14% y han pasado ≥ 48h','Hidratación y nutrición periodizada para cada competencia','Monitoreo CRI-A cada 12h en las últimas 72h'],
    B3: ['Entrenamiento mínimo eficaz: 30% del volumen de A2','Mantenimiento de fuerza: 2×4 al 75% 1RM, 1 sesión/semana','Técnica-táctica con foco en corrección de errores competitivos','Micro-transiciones de 5 días si UITHA cae 3 sesiones seguidas','Monitoreo semanal de HRV para detectar síndrome de staleness'],
    C1: ['Actividad aeróbica suave <60% FCmáx: 20–30 min','Natación recreacional, caminata en naturaleza, yoga restaurativo','Movilidad y stretching: 20 min diarios sin dolor','Solo CRI-A como monitor — UITHA no aplica en C','FC no debe superar 65% FCmáx en ningún momento'],
    C2: ['Sin entrenamiento estructurado — actividad libre placentera','Deportes alternativos recreativos (sin competencia)','Prioridad absoluta: sueño ≥ 8h, nutrición anti-inflamatoria','CRI-A diario — criterio de paso a C3: CRI ≥ 0.70 × 3 días','Evaluación psicológica: motivación, bienestar, satisfacción'],
    C3: ['Día 1: SpO₂ basal + HRV matinal en reposo completo','Día 2: UITHA completo con todos los parámetros CRI','Día 3: Test de referencia deportivo principal','Día 4: Composición corporal + analítica sanguínea básica','Días 5–7: Primeras sesiones A1 del nuevo macrociclo']
  },
  grupal: {
    A1: ['Circuitos de fuerza general por estaciones: 6 estaciones × 45s trabajo / 15s pausa','Juegos reducidos de baja intensidad (4v4, 5v5) con foco técnico-táctico','Movilidad articular colectiva: 15 min con bandas elásticas y foam roller','Aeróbico continuo en grupo: carrera continua 30 min a ritmo conversacional','Core funcional: planchas, bird dogs, carries — circuito 3 rondas'],
    A2: ['Juegos reducidos progresivos: 4v4→7v7, densidad creciente (+8%/sem si UITHA grupal sube)','Fuerza submáxima diferenciada por posición: delanteros/potencia, mediocampistas/resistencia','Trabajo táctico colectivo a intensidad moderada: presión, salida de balón, transiciones','Resistencia específica: circuitos intermitentes 15/15 a 80% FCmáx × 3 series','UITHA grupal: media ponderada del plantel — outliers gestionados individualmente'],
    A3: ['Partidos de entrenamiento 11v11 con métricas GPS: distancia total, sprints, aceleraciones','Series de RSA (Repeated Sprint Ability): 6×30m sprint, pausa 25s — medición por jugador','Situaciones de juego a intensidad competitiva con análisis táctico en video','Fuerza-potencia por posición: CMJ, sprint 10m, agilidad T-test','Criterio de paso a B: UITHA grupal estable + tests mejoran ≥3% en el 80% del plantel'],
    B1: ['Reducción de volumen 40–50% para todo el equipo. Sin sesiones dobles','Activaciones tácticas: jugadas ensayadas a velocidad de partido × 3–4 repeticiones','Estrategia de partido: análisis de video del rival + ensayo táctico','Los 3 jugadores con menor UITHA reciben protocolo individual de recuperación','Hidratación y nutrición colectiva: protocolo estandarizado pre-partido'],
    B2: ['Gestión del plantel por UITHA individual: rotación basada en datos biométricos','El jugador con UITHA < 12% NO es titular — sin excepción por jerarquía','Recuperación colectiva post-partido: piscina, crioterapia, masaje — 24h','Activación táctica solo si UITHA grupal ≥ 14% y han pasado ≥ 48h','Comunicación con el cuerpo médico: reporte UITHA diario de cada jugador'],
    B3: ['Gestión de minutaje por UITHA: los titulares con UITHA más bajo descansan primero','Entrenamiento mínimo eficaz: posesiones suaves + video + movilidad','Micro-transición colectiva de 5 días si UITHA del 30% del plantel cae','Prevención de lesiones: screening funcional semanal (FMS simplificado)','Monitoreo del plantel completo: HRV grupal, UITHA individual, sueño reportado'],
    C1: ['Actividad recreacional grupal: deportes alternativos, juegos sin contacto','Recuperación activa colectiva: piscina, caminata, bicicleta suave','Sin balón del deporte principal durante C1 completo','CRI-A individual de cada jugador — los outliers bajos reciben atención extra','Evaluación médica individual: lesiones pendientes, molestias crónicas'],
    C2: ['Vacaciones activas individuales — sin entrenamiento estructurado grupal','Cada jugador recibe plan de movilidad y aeróbico suave personalizado','CRI-A auto-reportado 3 veces por semana vía aplicación','Evaluación psicológica individual: burnout, motivación, cohesión grupal','Criterio de retorno: CRI ≥ 0.60 en el 80% del plantel simultáneamente'],
    C3: ['Día 1: Evaluación física individual completa (fuerza, velocidad, resistencia)','Día 2: UITHA basal de cada jugador — línea base del nuevo macrociclo','Día 3: Evaluación táctica colectiva: juego reducido diagnóstico con video','Día 4: Composición corporal + analítica sanguínea del plantel completo','Días 5–7: Inicio A1 grupal — circuitos de fuerza + aeróbico base']
  },
  montana: {
    A1: ['Volumen aeróbico continuo largo: 60-90 min a FC zona 1-2','Fuerza específica resistencia: subidas ligeras, cadencia controlada','Técnica de respiración y ritmo en terreno irregular','Fortalecimiento de tren inferior y core estabilizador','SpO₂ post-esfuerzo: monitoreo riguroso para asegurar asimilación'],
    A2: ['Intervalos extensivos en ascenso: 4x8 min a ritmo de umbral','Tiradas largas (Long Runs/Rides) con desnivel positivo acumulado progresivo','Entrenamiento de fuerza isométrica y excéntrica para bajadas','Estrategia nutricional y de hidratación durante el esfuerzo','CRI-A crítico: riesgo elevado de fatiga muscular profunda'],
    A3: ['Series de umbral anaeróbico en ascenso pronunciado: 5x4 min al 85-90% FCmáx','Simulación de altimetría competitiva a intensidad submáxima','Fuerza reactiva y propiocepción en fatiga','Tests de VAM (Velocidad Aeróbica Máxima) o FTP en pendiente','Criterio: UITHA debe ser estable tras volumen alto'],
    B1: ['Reducción de volumen de kilómetros en 50%, intensidad mantenida en tramos cortos','Tapering específico: asimilación de la densidad mitocondrial','Visualización del recorrido competitivo y puntos ciegos','Carga de carbohidratos periodizada y monitoreo de descanso','Prohibido cruzar UITHA, preservación total del SNC'],
    B2: ['Competencia: Gestión del ritmo (pacing) según altitud','Solo recuperación activa suave (caminata/giro ligero) post-competencia','Nutrición antiinflamatoria inmediata post-evento','Evaluación del desgaste muscular: CK (Creatín quinasa) si es posible','UITHA <12% indica necesidad imperativa de reposo absoluto'],
    B3: ['Mantenimiento de umbrales con sesiones cortas (30-40 min) de calidad','Gestión de la fatiga residual de la competencia','CRI-A como único indicador para permitir estímulos suaves de mantenimiento','Enfoque en flexibilidad y movilidad articular para evitar acortamientos','Alarma: UITHA cae, activar transición adelantada'],
    C1: ['Recuperación activa: giro libre, senderismo sin reloj, natación','Prohibición de cuestas o desniveles fuertes','Masaje deportivo, fisioterapia, presoterapia','El volumen no supera los 30 min, FC < 60% FCmáx','CRI-A debe superar 0.20 para permitir estas actividades'],
    C2: ['Descanso total estructurado: desconexión del entorno deportivo','Práctica de actividades placenteras sin impacto (yoga, estiramientos)','Sueño restaurador SWS: máxima prioridad del ciclo','Recuperación del daño tisular y articular post-temporada','Retorno solo tras 3 días consecutivos con CRI >= 0.70'],
    C3: ['Test de umbrales base (FTP / VAM) en llano para establecer punto cero','Evaluación de composición corporal tras el periodo inactivo','SpO₂ basal y HRV matinal libre de fatiga','Planificación y marcaje de UITHA inicial para el nuevo macrociclo','Transición suave hacia A1 con sesiones de fuerza base']
  }
};

function buildMacrociclo() {
  const el = document.getElementById('macroContent');
  if (!el) return;
  el.innerHTML = buildMacroHTML();
  renderMacroModes();
}

function renderMacroModes() {
  const subs = ['A1','A2','A3','B1','B2','B3','C1','C2','C3'];
  const cat = wizState.cat || 'individual';
  subs.forEach(sp => {
    const wrap = document.getElementById(sp + '-mode');
    if (!wrap) return;
    const items = MACRO_MODES[cat]?.[sp] || [];
    let icon = '⎔';
    let label = 'Prescripción Individual';
    if (cat === 'grupal') { icon = '⬡'; label = 'Prescripción Grupal'; }
    if (cat === 'montana') { icon = '◬'; label = 'Prescripción Montaña/Resistencia'; }
    
    wrap.innerHTML = `<div class="mac-mode-header"><div class="mac-mode-icon">${icon}</div><div class="mac-mode-label">${label} — ${sp}</div></div><ul class="mac-mode-items">${items.map(i => `<li class="mac-mode-item">${i}</li>`).join('')}</ul>`;
  });
}

function buildMacroHTML() {
  return `
<div class="mac-hero">
  <div>
    <div class="mac-hero-eye">Sistema Central · Ecosistema KALLPA · ITHA</div>
    <div class="mac-hero-title">El Macrociclo ITHA</div>
    <div class="mac-hero-sub">Periodización Científica en Hipoxia Andina</div>
    <p class="mac-hero-desc">El Macrociclo ITHA no adapta el modelo europeo: lo reemplaza. Diseñado desde la biología de la altitud andina, donde la hipoxia no es excepcional sino el ecosistema permanente del atleta. El principio rector es inviolable: <strong>nunca se prescribe carga sin conocer el UITHA del día.</strong></p>
  </div>
  <div class="mac-hero-right"><div class="mac-stat-row">
    <div class="mac-stat"><div class="mac-stat-v prep-color">A</div><div><div class="mac-stat-v prep-color" style="font-size:16px;">14–18 sem</div><div class="mac-stat-l">Preparatorio · A1→A3</div></div></div>
    <div class="mac-stat"><div class="mac-stat-v comp-color">B</div><div><div class="mac-stat-v comp-color" style="font-size:16px;">8–12 sem</div><div class="mac-stat-l">Competitivo · B1→B3</div></div></div>
    <div class="mac-stat"><div class="mac-stat-v trans-color">C</div><div><div class="mac-stat-v trans-color" style="font-size:16px;">4–6 sem</div><div class="mac-stat-l">Transición · C1→C3</div></div></div>
  </div></div>
</div>
<div class="mac-timeline-outer">
  <div class="mac-tl-bar">
    <div class="mac-tl-seg prep act" id="tls-A" style="flex:5;background:linear-gradient(90deg,#1e5030,#2e6640);" onclick="selectPeriod('A')"></div>
    <div style="width:3px;background:var(--navy-deep);flex-shrink:0;"></div>
    <div class="mac-tl-seg comp" id="tls-B" style="flex:3;background:linear-gradient(90deg,#6a5010,#c8a030);" onclick="selectPeriod('B')"></div>
    <div style="width:3px;background:var(--navy-deep);flex-shrink:0;"></div>
    <div class="mac-tl-seg trans" id="tls-C" style="flex:2;background:linear-gradient(90deg,#204060,#3a6888);" onclick="selectPeriod('C')"></div>
  </div>
  <div class="mac-tl-labels">
    <div class="mac-tl-lbl" style="flex:5;color:var(--green-pale);">A — PREPARATORIO</div>
    <div style="width:3px;flex-shrink:0;"></div>
    <div class="mac-tl-lbl" style="flex:3;color:var(--gold);">B — COMPETITIVO</div>
    <div style="width:3px;flex-shrink:0;"></div>
    <div class="mac-tl-lbl" style="flex:2;color:var(--blue-light);">C — TRANSICIÓN</div>
  </div>
</div>
<div class="mac-period-tabs">
  <div class="mac-ptab prep act" id="pt-A" onclick="selectPeriod('A')"><div class="mac-ptab-letter prep-color">A</div><div class="mac-ptab-info"><div class="mac-ptab-name prep-color">Preparatorio</div><div class="mac-ptab-sub">A1 Adaptación · A2 Desarrollo · A3 Conversión</div></div></div>
  <div class="mac-ptab comp" id="pt-B" onclick="selectPeriod('B')"><div class="mac-ptab-letter comp-color">B</div><div class="mac-ptab-info"><div class="mac-ptab-name comp-color">Competitivo</div><div class="mac-ptab-sub">B1 Tapering · B2 Pico · B3 Mantenimiento</div></div></div>
  <div class="mac-ptab trans" id="pt-C" onclick="selectPeriod('C')"><div class="mac-ptab-letter trans-color">C</div><div class="mac-ptab-info"><div class="mac-ptab-name trans-color">Transición</div><div class="mac-ptab-sub">C1 Recuperación · C2 Regeneración · C3 Evaluación</div></div></div>
</div>
${buildPeriodA()}
${buildPeriodB()}
${buildPeriodC()}
`;
}
