/* Period A Builder */
function buildPeriodA(){return `
<div class="mac-pc act" id="mac-A">
  <div class="mac-pintro prep"><span class="mac-pintro-badge">PERÍODO A · PREPARATORIO · VENTANA DE MAYOR SEÑAL ADAPTATIVA</span><p>El eje HIF-1α está en máxima expresión. Eritropoyesis aumentada, angiogénesis muscular activa, enzimas oxidativas en construcción. <strong style="color:var(--green-pale);">El UITHA actúa como techo de asimilación:</strong> el límite que separa la adaptación del daño.</p></div>
  <div class="mac-spnav">
    <button class="mac-spbtn prep act" id="spbtn-A1" onclick="selectSp('A','A1')">A1 — Adaptación Anatómica</button>
    <button class="mac-spbtn prep" id="spbtn-A2" onclick="selectSp('A','A2')">A2 — Desarrollo Eritropoyético</button>
    <button class="mac-spbtn prep" id="spbtn-A3" onclick="selectSp('A','A3')">A3 — Conversión y Potenciación</button>
  </div>
  ${buildSp('A1','prep','Adaptación Anatómica e Hipóxica Inicial','Semanas 1–4 · El organismo aprende el idioma de la altitud','Preparar el aparato músculo-esquelético y el metabolismo para soportar cargas progresivas. No se busca rendimiento: se construyen los cimientos biológicos.',
    ['<strong>Hiperventilación compensatoria y alcalosis respiratoria</strong> — Primera respuesta al déficit de O₂. VO₂max cae 8–15% por cada 1.000m sobre los 1.500m. No es debilidad: es fisiología.',
     '<strong>Activación inicial HIF-1α</strong> — EPO endógena se eleva 2–3× sobre el basal en 2–4 días. La señal es real pero frágil: cruzar el UITHA bloquea la señal protectora.',
     '<strong>Remodelación del colágeno tipo I y III</strong> — Síntesis de colágeno 15–20% más lenta en hipoxia (proceso O₂-dependiente). Apresurar esto eleva el riesgo de lesiones en A2.',
     '<strong>Activación de células satélite musculares</strong> — Miogénesis adaptativa: reorganización sarcomérica con menor volumen que a nivel del mar.',
     '<strong>SpO₂ en punto más bajo del ciclo</strong> — UITHA será el más bajo del macrociclo. Documentar: es la línea base de referencia.'],
    'Techo de Familiarización','El UITHA en A1 opera como techo de orientación. Si es bajo (8–12%): volumen bajo. Si es alto (16–20%): volumen moderado. Nunca se adelanta la intensidad de A2.',
    'Si en las primeras 2 semanas el UITHA cae 3 sesiones seguidas, A1 se extiende 1 semana adicional.',
    [{k:'SpO₂ basal',v:'Línea base'},{k:'HRV matinal',v:'Tendencia ascendente'},{k:'DOMS',v:'≤ 3/10'},{k:'UITHA sem 4',v:'≥ semana 1'}],
    ['HRV estable o en ascenso semana 3','UITHA semana 4 ≥ semana 1','Sin dolores articulares','Calidad sueño ≥ 6/10'],
    ['UITHA cae 3 sesiones consecutivas','Dolor articular persistente ≥ 5/10','HRV en descenso > 5 días'],true)}
  ${buildSp('A2','prep','Desarrollo Aeróbico y Eritropoyético Máximo','Semanas 5–10 · La ventana de mayor ganancia biológica del ciclo','Maximizar la señal adaptativa hipóxica. HIF-1α en expresión plena. Cada sesión respetando el UITHA es una inyección endógena de EPO.',
    ['<strong>HIF-1α en pico máximo — más de 100 genes diana</strong> — EPO, VEGF, LDHA, PGK1, PDK1, sirtuinas SIRT1 y SIRT3. Ningún protocolo a nivel del mar activa todos simultáneamente.',
     '<strong>Eritropoyesis aumentada +8–15%</strong> — Reticulocitos aumentan a las 2–3 semanas. Hemoglobina detectable a las 3–4 semanas. Equivale a cámaras hipóxicas de millones de dólares.',
     '<strong>Angiogénesis muscular (VEGF)</strong> — Mayor densidad capilar = más superficie de intercambio gaseoso. Persiste 8–12 semanas post-entrenamiento.',
     '<strong>Mejora enzimática oxidativa</strong> — COX IV, SDH y cadena mitocondrial aumentan actividad. Más energía por molécula de O₂ consumida.',
     '<strong>VO₂max +3–8%</strong> — En deportistas entrenados a 2.500–3.200m durante 4–8 semanas. En desarrollo, hasta +12%.',
     '<strong>Mitofagia y renovación mitocondrial</strong> — HIF-1α activa BNIP3 y FUNDC1. Parque mitocondrial más joven y eficiente.'],
    'Techo Regulador de la Señal Adaptativa','Superar el UITHA en A2 es el error más costoso del macrociclo: invierte la señal HIF-1α, produce estrés oxidativo masivo y neutraliza adaptaciones acumuladas.',
    'Si UITHA del día es bajo (<10%), el volumen se reduce aunque el atleta "se sienta bien". El CRI-A manda sobre la sensación.',
    [{k:'Ferritina sérica',v:'>30 H / >20 M ng/mL'},{k:'Hemoglobina',v:'Tendencia ascendente'},{k:'Reticulocitos',v:'Elevados = EPO activa'},{k:'VO₂max (Cooper)',v:'Test cada 3 sem'}],
    ['UITHA en ascenso progresivo semanal','SpO₂ basal estable o mejora','HRV matinal en tendencia alcista'],
    ['Ferritina < 20 ng/mL','UITHA no mejora en 3 semanas','Insomnio > 3 noches/semana','Infecciones frecuentes'])}
  ${buildSp('A3','prep','Conversión, Potenciación y Pre-Competitivo','Semanas 11–14 · Primera supercompensación del macrociclo','Transformar la base aeróbica y fuerza en potencia específica competitiva. El UITHA actúa como freno dinámico real de intensidad.',
    ['<strong>Conversión de fibras IIa hacia oxidativas</strong> — 4 semanas de A3 en altitud equivalen a 6–8 semanas a nivel del mar.',
     '<strong>Mejora del RFD (Rate of Force Development)</strong> — Sincronización de unidades motoras optimizada. Sprint más explosivo.',
     '<strong>Buffer lactato aumentado</strong> — Mayor bicarbonato y carnosina muscular. Mejor tolerancia al lactato dentro del UITHA.',
     '<strong>Primera supercompensación</strong> — VO₂max, potencia anaeróbica y fuerza máxima confluyen por primera vez.',
     '<strong>Activación de sirtuinas SIRT1/SIRT3</strong> — Eficiencia energética, reparación de ADN. Mecanismos antienvejecimiento activados por hipoxia correcta.'],
    'Freno Dinámico de Intensidad','Si la caída de rendimiento supera el UITHA% respecto al mejor del día, la serie termina sin negociación.',
    'Criterio de paso a B1: UITHA estable 2 semanas + tests mejoran ≥3% vs inicio A3 + HRV en punto más alto del ciclo.',
    [{k:'Sprint 30m',v:'Test lanzado'},{k:'Potencia',v:'CMJ / squat jump'},{k:'Lactato',v:'4–8 mmol/L en umbral'},{k:'UITHA fin A3',v:'≥ 2 pts > inicio A1'}],
    ['UITHA estable 2 semanas','Tests referencia mejoran ≥ 3%','HRV en punto más alto del ciclo'],
    ['UITHA no se estabiliza en 3 semanas','Tests no mejoran vs inicio A3'])}
</div>`;}

/* Period B Builder */
function buildPeriodB(){return `
<div class="mac-pc" id="mac-B">
  <div class="mac-pintro comp"><span class="mac-pintro-badge">PERÍODO B · COMPETITIVO · EXPRESIÓN MÁXIMA DE LAS ADAPTACIONES</span><p>Las ganancias de A se expresan. <strong style="color:var(--gold);">El UITHA opera como freno biológico estricto.</strong> Cualquier cruce genera fatiga residual que compromete el resultado competitivo.</p></div>
  <div class="mac-spnav">
    <button class="mac-spbtn comp act" id="spbtn-B1" onclick="selectSp('B','B1')">B1 — Tapering</button>
    <button class="mac-spbtn comp" id="spbtn-B2" onclick="selectSp('B','B2')">B2 — Pico Competitivo</button>
    <button class="mac-spbtn comp" id="spbtn-B3" onclick="selectSp('B','B3')">B3 — Mantenimiento</button>
  </div>
  ${buildSp('B1','comp','Tapering — Puesta a Punto Biológica','Semanas 1–2 del Período B · 10–14 días de transformación silenciosa','Reducir fatiga sin perder adaptaciones. Volumen –40 a –60% manteniendo intensidad relativa produce mejoras del 2–6%.',
    ['<strong>Recuperación del SNC (volumen –40 a –60%)</strong> — Velocidad de conducción nerviosa restaurada. El SNC dejó de estar bajo deuda.',
     '<strong>Masa eritrocitaria en punto óptimo</strong> — Hemoglobina y hematocrito en máximos. Capacidad de transporte de O₂ máxima.',
     '<strong>Glucógeno muscular completo</strong> — Reservas de glucógeno repuestas completamente para el día de competencia.',
     '<strong>Ratio Testosterona/Cortisol en alza</strong> — Perfil hormonal óptimo: T libre sube, cortisol basal cae.',
     '<strong>HRV matinal en ascenso</strong> — Si NO sube en B1, el atleta entró con deuda residual de A3.'],
    'Freno Estricto Sin Excepción','El primer entrenamiento que cruza el UITHA en B1 cancela el efecto del tapering. No existen excepciones.',
    'Últimas 72h antes de competencia: CRI-A cada 12h. Si CRI < 0.45: solo activación de 20 min.',
    [{k:'Reducción volumen',v:'40–60% vs pico A3'},{k:'Intensidad',v:'Mantenida dentro UITHA'},{k:'HRV día competencia',v:'Más alto del ciclo'},{k:'Sueño B1',v:'Mínimo 8h/noche'}],
    ['Día –3: Activación técnica 30 min','Día –2: Reposo activo + movilidad','Día –1: Activación 20 min','Día 0: Calentamiento específico'],
    ['Entrenar fuerte día +1 post-competencia','Ignorar UITHA entre competencias'],true)}
  ${buildSp('B2','comp','Pico Competitivo — Supercompensación Expresada','Semanas 3–8 · Ventana de rendimiento máximo: 10–14 días','Expresar máximo rendimiento. UITHA entre competencias determina si el pico se sostiene o colapsa.',
    ['<strong>Ventana de rendimiento pico (10–14 días)</strong> — Máxima hemoglobina, SNC descansado, glucógeno lleno, perfil hormonal óptimo.',
     '<strong>Ratio T/C máximo del ciclo</strong> — Síntesis proteica post-competencia más rápida. Recuperación más eficiente.',
     '<strong>SNC en máxima velocidad de conducción</strong> — Tiempo de reacción, coordinación inter-muscular en su mejor punto.',
     '<strong>Hemoglobina en punto más alto del ciclo</strong> — VO₂max efectivo superior a cualquier otro momento.'],
    'Control Diario Obligatorio','Con UITHA < 12%, no hay entrenamiento de intensidad ese día, sin excepción.',
    'Intensidad entre competencias solo con UITHA ≥ 14% Y mínimo 48h post-competencia. Una condición no basta.',
    [{k:'Día competencia',v:'Solo calentamiento UITHA'},{k:'Día +1',v:'Recuperación activa CRI-A'},{k:'Día +2',v:'Técnica si UITHA ≥ 12%'},{k:'Día +3',v:'Activación si UITHA ≥ 14%'}],
    [],['Entrenar fuerte día +1','Ignorar UITHA entre competencias','Añadir volumen por malos resultados'])}
  ${buildSp('B3','comp','Mantenimiento Competitivo','Semanas 9–12+ · Solo para calendarios extendidos','Sostener nivel competitivo sin acumulación de fatiga. Riesgo de "staleness": sobreentrenamiento crónico disfrazado.',
    ['<strong>Riesgo de Síndrome de Staleness</strong> — Cortisol crónico suprime testosterona, degrada masa muscular. En hipoxia, 20–30% más rápido.',
     '<strong>Mantenimiento eritrocitario con estímulo mínimo</strong> — 30–40% del estímulo original mantiene la masa eritrocitaria.',
     '<strong>HRV como predictor</strong> — Caída de 10ms sobre línea base B2 predice deterioro con 3–5 días de antelación.'],
    'Monitor de Salud del Ciclo','Si UITHA cae 3 sesiones consecutivas: activa Protocolo de Micro-Transición de 5 días.',
    'Micro-Transición: Día 1–2 solo CRI-A. Día 3 activación suave. Días 4–5 retorno si UITHA ≥ 13%.',
    [{k:'UITHA –2 pts × 3 días',v:'⊚ Alarma'},{k:'HRV –10ms vs B2',v:'⊚ Alarma'},{k:'Sueño ≤5/10 × 4 noches',v:'⊚ Alarma'}],
    ['Días 1–2: Recuperación CRI-A','Día 3: Activación técnica 30 min','Días 4–5: Retorno si UITHA ≥ 13%'],
    ['UITHA –2 pts vs semana anterior × 3 días','Apatía / pérdida de motivación','2+ infecciones en 4 semanas'])}
</div>`;}

/* Period C Builder */
function buildPeriodC(){return `
<div class="mac-pc" id="mac-C">
  <div class="mac-pintro trans"><span class="mac-pintro-badge">PERÍODO C · TRANSICIÓN · LA FASE MÁS IGNORADA Y MÁS NECESARIA</span><p>La transición mal gestionada compromete todo el macrociclo siguiente. <strong style="color:var(--blue-light);">El UITHA no se mide en C: solo CRI-A.</strong> El atleta descansa porque la biología lo exige.</p></div>
  <div class="mac-spnav">
    <button class="mac-spbtn trans act" id="spbtn-C1" onclick="selectSp('C','C1')">C1 — Recuperación Activa</button>
    <button class="mac-spbtn trans" id="spbtn-C2" onclick="selectSp('C','C2')">C2 — Regeneración Profunda</button>
    <button class="mac-spbtn trans" id="spbtn-C3" onclick="selectSp('C','C3')">C3 — Evaluación y Reactivación</button>
  </div>
  ${buildSp('C1','trans','Recuperación Activa — Lavado Metabólico','Semanas 1–2 · 10–14 días de limpieza biológica activa','Eliminar deuda metabólica mediante actividad aeróbica suave. No es descanso pasivo: es limpieza activa.',
    ['<strong>Clearance de lactato y ROS acumulados</strong> — 20 min de aeróbico suave elimina el doble de residuos que el reposo completo.',
     '<strong>Reparación de microdaños musculares</strong> — En hipoxia, 20–30% más lento. C1 es crítico para atletas de altitud.',
     '<strong>Síntesis de colágeno en zonas de estrés</strong> — Prolil-hidroxilasa O₂-dependiente: actividad suave mejora circulación local.',
     '<strong>Reducción del cortisol crónico</strong> — Restauración del eje HPA sin estímulos de alta intensidad.'],
    'Solo CRI-A, Sin Excepciones','CRI > 0.20 → actividad permitida. CRI < 0.20 → descanso completo. FC no supera 65% FCmáx.',
    'La sesión de C1 termina cuando el atleta ya NO quiere terminar. Si termina por agotamiento, la intensidad fue alta.',
    [{k:'FC máxima C1',v:'≤ 65% FCmáx'},{k:'Duración',v:'20–30 min'},{k:'CRI < 0.20',v:'Descanso total'}],
    ['Natación recreacional suave','Caminata en naturaleza','Yoga restaurativo','Ciclismo plano suave'],
    ['Cualquier ejercicio de alta intensidad','Competencias','Fuerza máxima o explosiva'],true)}
  ${buildSp('C2','trans','Regeneración Profunda — Restauración Neurológica','Semanas 3–4 · El cerebro consolida lo que el cuerpo aprendió','Restauración completa del SNC y perfil hormonal. El cerebro consolida aprendizajes técnicos y tácticos.',
    ['<strong>Restauración del sueño SWS y REM</strong> — GH recupera picos nocturnos. Sueño más reparador del año sin carga del entrenamiento.',
     '<strong>Normalización del eje HPA</strong> — T libre sube, cortisol mínimo del año, DHEA-S restaurado. Requiere 7–10 días mínimo.',
     '<strong>Refuerzo del sistema inmune</strong> — IL-6, TNF-α, CRP vuelven a valores basales. Células NK recuperan actividad.',
     '<strong>Plasticidad sináptica y consolidación motora</strong> — Mayor neuroplasticidad en baja carga cognitiva.',
     '<strong>Reducción programada de masa eritrocitaria</strong> — Fisiológicamente correcto: A1 del siguiente ciclo reconstruirá sobre base superior.'],
    'CRI-A como Barómetro de Restauración','Cuando CRI-A ≥ 0.70 × 3 días consecutivos, el cuerpo está listo para C3. No antes.',
    'En C2 no hay entrenamiento estructurado. El atleta elige actividades que le generen placer genuino.',
    [{k:'CRI ≤ 0.30',v:'Reposo casi total'},{k:'CRI 0.30–0.50',v:'Actividad muy suave'},{k:'CRI 0.50–0.70',v:'Actividad placentera'},{k:'CRI ≥ 0.70 × 3d',v:'✓ Listo para C3'}],
    ['Temperatura habitación 16–19°C','Sin pantallas 60 min antes de dormir','Respiración nasal (técnica Buteyko)','Sin alcohol'],
    [])}
  ${buildSp('C3','trans','Evaluación y Reactivación — El Nuevo Punto de Partida','Semanas 5–6 · La bisagra entre macrociclos','Evaluar el estado post-transición y establecer líneas base del siguiente macrociclo con datos limpios.',
    ['<strong>Nueva línea base SpO₂ y HRV — las más limpias del año</strong> — Sin fatiga, sin deuda, sin estrés competitivo. Referencia real.',
     '<strong>UITHA de referencia — el más alto del año</strong> — Prueba de éxito de C1 y C2. Techo teórico del siguiente ciclo.',
     '<strong>Tests deportivos en estado descansado</strong> — Revelan potencial real libre de fatiga acumulada.',
     '<strong>Composición corporal y analítica</strong> — Cambios post-transición revelan costo real y necesidades nutricionales.'],
    'El Valor Más Honesto del Ciclo','Si UITHA de C3 > UITHA al inicio del macrociclo anterior: el ciclo fue exitoso.',
    'El UITHA de C3 es el punto de partida del siguiente macrociclo. Es la meta del próximo A3.',
    [{k:'UITHA C3',v:'= Meta de A3 siguiente'},{k:'SpO₂ C3',v:'= Línea base A1'},{k:'Test C3 vs A3',v:'Diferencia = costo B3'},{k:'Ferritina C3',v:'≥ 30 H / 20 M ng/mL'}],
    ['Día 1: SpO₂ + HRV en reposo','Día 2: UITHA completo','Día 3: Test deportivo principal','Día 4: Composición corporal','Días 5–7: Inicio A1 nuevo ciclo'],
    [])}
</div>`;}

/* Generic Sub-Phase Builder */
function buildSp(id,cls,title,dur,obj,sciItems,uTitle,uBody,uRule,sbItems,okItems,warnItems,isFirst){
  const act = isFirst ? ' act' : '';
  return `<div class="mac-spc${act}" id="sp-${id}"><div>
    <div class="mac-sph ${cls}"><div class="mac-sph-code ${cls}-color">${id}</div><div><div class="mac-sph-title">${title}</div><div class="mac-sph-dur">${dur}</div></div></div>
    <div class="mac-spbody ${cls}">
      <div class="mac-obj"><span class="mac-obj-tag ${cls}">OBJETIVO</span>${obj}</div>
      <div class="mac-sci"><div class="mac-sci-title">Fisiología activa en ${id}</div>
        ${sciItems.map(s=>`<div class="mac-sci-item"><div class="mac-sci-dot ${cls}"></div><div class="mac-sci-text">${s}</div></div>`).join('')}
      </div>
      <div class="mac-ublock ${cls}"><div class="mac-ublock-title">UITHA en ${id} — ${uTitle}</div><div class="mac-ublock-body">${uBody}</div><div class="mac-ublock-rule">REGLA ${id} — ${uRule}</div></div>
      <div class="mac-mode-wrap" id="${id}-mode"></div>
    </div></div>
    <div class="mac-sidebar">
      <div class="mac-sb"><div class="mac-sb-title">Variables de Control ${id}</div>${sbItems.map(i=>`<div class="mac-sb-item"><span class="mac-sb-key">${i.k}</span><span class="mac-sb-val">${i.v}</span></div>`).join('')}</div>
      ${okItems.length?`<div class="mac-sb"><div class="mac-sb-title">Señales de Progreso</div>${okItems.map(i=>`<div class="mac-sb-item ok"><span>${i}</span></div>`).join('')}</div>`:''}
      ${warnItems.length?`<div class="mac-sb" style="border-color:rgba(224,160,64,.3);"><div class="mac-sb-title warn">⊚ Alarmas</div>${warnItems.map(i=>`<div class="mac-sb-item warn-item"><span>${i}</span></div>`).join('')}</div>`:''}
    </div></div>`;
}
