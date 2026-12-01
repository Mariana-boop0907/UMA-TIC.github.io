const Capsula_Sistemas = [
  {
    id: "sistemas-informacion-componentes-flujo-niveles",
    area: "Gestión",
    categoriaBadge: "DATOS, SISTEMAS DE INFORMACIÓN E INTELIGENCIA ARTIFICIAL",
    titulo: "Sistemas de Información: Componentes, Flujo y Niveles",
    duracion: "10 min",
    nivel: "Fundamental",
    formato: "Cápsula Interactiva",
    resumen:
      "Analiza cómo interactúan personas, procesos, datos, software y hardware para convertir operaciones diarias en información útil para la gestión organizacional.",
    estilos: `
      <style>
        .capsula-si-root {
          --purple-dark: #4a148c;
          --purple-mid: #5e17eb;
          --purple-pill: #38006b;
          --purple-btn: #7c2ae8;
          --purple-btn-hover: #6719d4;
          --purple-soft: #f5f3fa;
          --purple-tint: #ede7f6;
          --purple-border: #d8cef0;
          --card-bg: #ffffff;
          --text-main: #1f1b2e;
          --text-muted: #5c5670;
          --success-bg: #dcfce7;
          --success-txt: #15803d;
          --error-bg: #fee2e2;
          --error-txt: #b91c1c;
          --radius-lg: 16px;
          --radius-md: 12px;
          --radius-sm: 8px;
          --shadow-card: 0 8px 24px rgba(74, 20, 140, 0.08);
          color: var(--text-main);
          line-height: 1.65;
        }

        .capsula-si-root .hero-card {
          background: var(--card-bg);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-card);
          border: 1px solid var(--purple-border);
          margin-bottom: 24px;
        }

        .capsula-si-root .hero-banner {
          background: linear-gradient(135deg, var(--purple-dark), var(--purple-mid));
          color: #ffffff;
          padding: 22px 26px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .capsula-si-root .category-pill {
          background: var(--purple-pill);
          color: #f3e8ff;
          padding: 8px 14px;
          border-radius: 8px;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          max-width: 78%;
        }

        .capsula-si-root .time-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.92rem;
          font-weight: 600;
          color: #f3e8ff;
          white-space: nowrap;
        }

        .capsula-si-root .hero-body {
          padding: 28px 26px;
        }

        .capsula-si-root .hero-body h1 {
          font-size: 1.85rem;
          color: var(--text-main);
          margin-bottom: 12px;
          line-height: 1.25;
          font-weight: 800;
        }

        .capsula-si-root .hero-lead {
          color: var(--text-muted);
          font-size: 1.02rem;
          margin-bottom: 20px;
        }

        .capsula-si-root .hero-divider {
          height: 1px;
          background: #e5e0f2;
          margin: 18px 0;
        }

        .capsula-si-root .hero-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 22px;
          font-size: 0.95rem;
          color: var(--text-muted);
        }

        .capsula-si-root .hero-meta strong {
          color: var(--text-main);
        }

        .capsula-si-root .hero-meta .format-purple {
          color: var(--purple-btn);
          font-weight: 700;
        }

        .capsula-si-root .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 15px 22px;
          border: none;
          border-radius: var(--radius-md);
          background: var(--purple-btn);
          color: #ffffff;
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 6px 16px rgba(124, 42, 232, 0.28);
          transition: background 0.2s ease, transform 0.15s ease;
        }

        .capsula-si-root .btn-primary:hover {
          background: var(--purple-btn-hover);
          transform: translateY(-1px);
        }

        .capsula-si-root .section-card {
          background: var(--card-bg);
          border-radius: var(--radius-lg);
          padding: 28px 26px;
          margin-bottom: 22px;
          box-shadow: var(--shadow-card);
          border: 1px solid var(--purple-border);
        }

        .capsula-si-root .section-card h2 {
          color: var(--purple-dark);
          font-size: 1.38rem;
          font-weight: 700;
          margin-bottom: 14px;
          padding-bottom: 8px;
          border-bottom: 2px solid var(--purple-tint);
        }

        .capsula-si-root .section-card h3 {
          color: var(--purple-dark);
          font-size: 1.08rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .capsula-si-root .section-card p {
          margin-bottom: 12px;
        }

        .capsula-si-root .grid-2 {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 16px;
          margin-top: 14px;
        }

        .capsula-si-root .grid-4 {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
          gap: 14px;
          margin-top: 14px;
        }

        .capsula-si-root .info-box {
          background: var(--purple-soft);
          border-left: 4px solid var(--purple-mid);
          border-radius: var(--radius-sm);
          padding: 16px;
        }

        .capsula-si-root .flow-step {
          background: var(--purple-soft);
          border: 1px solid var(--purple-border);
          border-radius: var(--radius-md);
          padding: 14px;
          text-align: center;
        }

        .capsula-si-root .flow-step strong {
          display: block;
          color: var(--purple-dark);
          margin-bottom: 6px;
        }

        .capsula-si-root .data-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 14px;
          font-size: 0.92rem;
        }

        .capsula-si-root .data-table th,
        .capsula-si-root .data-table td {
          padding: 10px 12px;
          border: 1px solid #e2dcf0;
          text-align: left;
        }

        .capsula-si-root .data-table th {
          background: var(--purple-dark);
          color: #ffffff;
        }

        .capsula-si-root .data-table tr:nth-child(even) td {
          background: var(--purple-soft);
        }

        .capsula-si-root .chip-group {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 14px 0;
        }

        .capsula-si-root .chip-btn {
          padding: 9px 15px;
          border-radius: 999px;
          border: 1.5px solid var(--purple-btn);
          background: #ffffff;
          color: var(--purple-dark);
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .capsula-si-root .chip-btn:hover,
        .capsula-si-root .chip-btn.active {
          background: var(--purple-btn);
          color: #ffffff;
        }

        .capsula-si-root .sim-panel {
          background: #1c1030;
          color: #f8f5ff;
          border-radius: var(--radius-md);
          padding: 20px;
          margin-top: 12px;
        }

        .capsula-si-root .sim-panel h3 {
          color: #ffffff;
        }

        .capsula-si-root .sim-tag {
          display: inline-block;
          background: var(--purple-mid);
          color: #ffffff;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 3px 10px;
          border-radius: 6px;
          margin-bottom: 10px;
          text-transform: uppercase;
        }

        .capsula-si-root .sim-panel p {
          margin-bottom: 8px;
          color: #ede7f6;
        }

        .capsula-si-root .drag-bank {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          padding: 14px;
          background: var(--purple-soft);
          border: 1.5px dashed var(--purple-mid);
          border-radius: var(--radius-md);
          margin: 14px 0 18px;
        }

        .capsula-si-root .drag-item {
          background: #ffffff;
          border: 1.5px solid var(--purple-btn);
          color: var(--purple-dark);
          padding: 8px 14px;
          border-radius: 8px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: grab;
          user-select: none;
          box-shadow: 0 2px 6px rgba(74, 20, 140, 0.08);
        }

        .capsula-si-root .drag-item.selected {
          outline: 3px solid var(--purple-mid);
          background: var(--purple-tint);
        }

        .capsula-si-root .drop-zones {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 14px;
        }

        .capsula-si-root .drop-zone {
          min-height: 140px;
          background: #faf8ff;
          border: 2px dashed #b9a7e6;
          border-radius: var(--radius-md);
          padding: 12px;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .capsula-si-root .drop-zone.over {
          background: var(--purple-tint);
          border-color: var(--purple-dark);
        }

        .capsula-si-root .drop-zone-title {
          font-weight: 700;
          color: var(--purple-dark);
          font-size: 0.95rem;
          margin-bottom: 8px;
          display: block;
        }

        .capsula-si-root .action-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 14px;
        }

        .capsula-si-root .btn-secondary {
          padding: 10px 18px;
          border-radius: var(--radius-sm);
          border: none;
          background: var(--purple-btn);
          color: #ffffff;
          font-weight: 600;
          cursor: pointer;
        }

        .capsula-si-root .btn-secondary:hover {
          background: var(--purple-btn-hover);
        }

        .capsula-si-root .btn-outline {
          padding: 10px 18px;
          border-radius: var(--radius-sm);
          border: 1.5px solid var(--purple-dark);
          background: #ffffff;
          color: var(--purple-dark);
          font-weight: 600;
          cursor: pointer;
        }

        .capsula-si-root .quiz-block {
          margin-top: 18px;
          padding-top: 16px;
          border-top: 1px solid #e6e0f3;
        }

        .capsula-si-root .option-label {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 10px 12px;
          margin: 8px 0;
          border: 1.5px solid #dfd8ef;
          border-radius: var(--radius-sm);
          cursor: pointer;
          background: #ffffff;
        }

        .capsula-si-root .option-label:hover {
          border-color: var(--purple-btn);
          background: var(--purple-soft);
        }

        .capsula-si-root .select-input,
        .capsula-si-root .text-input {
          padding: 9px 12px;
          border-radius: var(--radius-sm);
          border: 1.5px solid #c7bce3;
          font-size: 0.95rem;
          color: var(--text-main);
          background: #ffffff;
          margin-top: 6px;
          max-width: 100%;
        }

        .capsula-si-root .feedback-box {
          margin-top: 10px;
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          font-weight: 600;
          font-size: 0.92rem;
          display: none;
        }

        .capsula-si-root .feedback-box.ok {
          display: block;
          background: var(--success-bg);
          color: var(--success-txt);
        }

        .capsula-si-root .feedback-box.bad {
          display: block;
          background: var(--error-bg);
          color: var(--error-txt);
        }

        .capsula-si-root .score-summary {
          margin-top: 18px;
          padding: 16px;
          border-radius: var(--radius-md);
          background: var(--purple-tint);
          border: 1.5px solid var(--purple-mid);
          color: var(--purple-dark);
          font-weight: 700;
          display: none;
        }

        .capsula-si-root .apa-list {
          padding-left: 24px;
          list-style-type: decimal;
        }

        .capsula-si-root .apa-list li {
          margin-bottom: 12px;
          padding-left: 16px;
          text-indent: -16px;
          font-size: 0.94rem;
          color: var(--text-main);
        }
      </style>
    `,
    html: `
      <div class="capsula-si-root" id="capsula-si-contenedor">
        <header class="hero-card">
          <div class="hero-banner">
            <span class="category-pill">DATOS, SISTEMAS DE INFORMACIÓN E INTELIGENCIA ARTIFICIAL</span>
            <span class="time-badge">🕒 10 min</span>
          </div>
          <div class="hero-body">
            <h1>Sistemas de Información: Componentes, Flujo y Niveles</h1>
            <p class="hero-lead">
              Analiza cómo interactúan personas, procesos, datos, software y hardware para convertir operaciones diarias en información útil para la gestión organizacional.
            </p>
            <div class="hero-divider"></div>
            <div class="hero-meta">
              <span>Nivel: <strong>Fundamental</strong></span>
              <span>Formato: <span class="format-purple">Cápsula Interactiva</span></span>
            </div>
            <button type="button" class="btn-primary" id="btn-iniciar-si">
              Ver Cápsula / Iniciar
            </button>
          </div>
        </header>

        <main id="contenido-si">
          <section class="section-card">
            <h2>1. Anatomía de un Sistema de Información (SI)</h2>
            <p>
              Un <strong>Sistema de Información</strong> no se limita a un programa o a una computadora: es un sistema sociotécnico compuesto por <strong>personas, procesos, datos, hardware y software</strong> coordinados para recolectar, procesar, almacenar y distribuir información que respalda la operación y la toma de decisiones.
            </p>

            <div class="grid-4">
              <div class="flow-step">
                <strong>1. Entrada (Input)</strong>
                Captura de datos operativos (lectura de códigos, registros de pedidos, formularios).
              </div>
              <div class="flow-step">
                <strong>2. Procesamiento</strong>
                Validación, cálculo, agregación y cruce de registros según reglas de negocio.
              </div>
              <div class="flow-step">
                <strong>3. Salida (Output)</strong>
                Reportes, alertas, comprobantes o tableros entregados a usuarios o sistemas.
              </div>
              <div class="flow-step">
                <strong>4. Retroalimentación</strong>
                Uso de los resultados para ajustar procesos, inventarios o políticas operativas.
              </div>
            </div>

            <table class="data-table">
              <thead>
                <tr>
                  <th>Nivel Organizacional</th>
                  <th>Tipo de Sistema</th>
                  <th>Uso Típico</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Operativo</td>
                  <td>TPS (<em>Transaction Processing System</em>)</td>
                  <td>Registrar transacciones diarias rápidas (ventas en caja, entradas de almacén, pedidos).</td>
                </tr>
                <tr>
                  <td>Administrativo / Táctico</td>
                  <td>MIS / DSS (<em>Management &amp; Decision Support</em>)</td>
                  <td>Generar reportes periódicos de desempeño, comparar periodos y simular escenarios.</td>
                </tr>
                <tr>
                  <td>Estratégico</td>
                  <td>EIS (<em>Executive Information System</em>)</td>
                  <td>Monitorear indicadores clave (KPIs) globales y tendencias de largo plazo.</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section class="section-card">
            <h2>2. Alineación con Procesos y Personas</h2>
            <div class="grid-2">
              <div class="info-box">
                <h3>Procesos y Reglas de Negocio</h3>
                <p>
                  Un SI automatiza o soporta flujos de trabajo reales (como surtir un pedido o conciliar existencias). Si el proceso previo es ambiguo o no está estandarizado, el software solo acelerará inconsistencias.
                </p>
              </div>
              <div class="info-box">
                <h3>Rol Humano y Adopción</h3>
                <p>
                  Las personas operan el sistema, capturan datos, interpretan reportes y toman decisiones. La capacitación, la ergonomía de las pantallas y la confianza en los datos son decisivas para su éxito.
                </p>
              </div>
            </div>
          </section>

          <section class="section-card">
            <h2>3. Simulador Interactivo: Niveles de Sistemas en Acción</h2>
            <p>Elige un nivel para observar qué datos recibe, qué transforma y qué decisión apoya:</p>

            <div class="chip-group" id="chips-si">
              <button type="button" class="chip-btn active" data-nivel="tps">TPS (Operativo)</button>
              <button type="button" class="chip-btn" data-nivel="mis">MIS (Gerencial)</button>
              <button type="button" class="chip-btn" data-nivel="dss">DSS (Soporte a Decisión)</button>
              <button type="button" class="chip-btn" data-nivel="eis">EIS (Ejecutivo)</button>
            </div>

            <div class="sim-panel" id="sim-si">
              <span class="sim-tag">Nivel Operativo • Transacciones Diarias</span>
              <h3>TPS — Sistema de Procesamiento de Transacciones</h3>
              <p><strong>Entrada:</strong> Registro unitario de cada operación (producto, cantidad, precio, hora, canal).</p>
              <p><strong>Procesamiento:</strong> Actualización inmediata de saldo o inventario y emisión de comprobante.</p>
              <p><strong>Decisión apoyada:</strong> Garantizar continuidad operativa, exactitud transaccional y trazabilidad diaria.</p>
            </div>
          </section>

          <section class="section-card">
            <h2>4. Actividad Práctica: Clasifica por Nivel de Sistema</h2>
            <p>
              Arrastra cada ejemplo hacia el nivel donde se utiliza principalmente. <em>(En móvil o teclado: haz clic en la tarjeta y luego en la zona destino).</em>
            </p>

            <div class="drag-bank" id="drag-bank-si" data-zone="banco">
              <div class="drag-item" draggable="true" data-id="s1" data-target="tps">Cobro en punto de venta (POS)</div>
              <div class="drag-item" draggable="true" data-id="s2" data-target="mis">Reporte mensual de ventas por zona</div>
              <div class="drag-item" draggable="true" data-id="s3" data-target="eis">Tablero de expansión anual a 3 años</div>
              <div class="drag-item" draggable="true" data-id="s4" data-target="tps">Registro de entrada de mercancía</div>
              <div class="drag-item" draggable="true" data-id="s5" data-target="mis">Comparativo semanal de quiebres de stock</div>
              <div class="drag-item" draggable="true" data-id="s6" data-target="eis">Indicadores consolidados de rentabilidad</div>
            </div>

            <div class="drop-zones">
              <div class="drop-zone" data-zone="tps">
                <span class="drop-zone-title">TPS (Operativo)</span>
              </div>
              <div class="drop-zone" data-zone="mis">
                <span class="drop-zone-title">MIS (Gerencial / Táctico)</span>
              </div>
              <div class="drop-zone" data-zone="eis">
                <span class="drop-zone-title">EIS (Estratégico)</span>
              </div>
            </div>

            <div class="action-row">
              <button type="button" class="btn-secondary" id="btn-verificar-arrastre-si">Comprobar clasificación</button>
              <button type="button" class="btn-outline" id="btn-reiniciar-arrastre-si">Reiniciar actividad</button>
            </div>
            <div id="fb-arrastre-si" class="feedback-box"></div>
          </section>

          <section class="section-card">
            <h2>5. Evaluación Formativa (3 Formatos de Pregunta)</h2>

            <div class="quiz-block">
              <p><strong>Pregunta 1 (Opción múltiple):</strong> ¿Por qué se afirma que un Sistema de Información es más amplio que un software?</p>
              <label class="option-label">
                <input type="radio" name="si_q1" value="a" />
                <span>A) Porque integra personas, procesos, datos, hardware y software con un propósito organizacional.</span>
              </label>
              <label class="option-label">
                <input type="radio" name="si_q1" value="b" />
                <span>B) Porque únicamente funciona si no existe una base de datos.</span>
              </label>
              <label class="option-label">
                <input type="radio" name="si_q1" value="c" />
                <span>C) Porque reemplaza por completo la toma de decisiones humanas.</span>
              </label>
              <div id="fb-si-q1" class="feedback-box"></div>
            </div>

            <div class="quiz-block">
              <p><strong>Pregunta 2 (Selección):</strong> La etapa en la que los datos capturados se validan, ordenan y calculan para generar resultados útiles corresponde a:</p>
              <select id="si_q2" class="select-input">
                <option value="">-- Selecciona una etapa --</option>
                <option value="procesamiento">Procesamiento</option>
                <option value="entrada">Entrada</option>
                <option value="hardware">Hardware periférico</option>
              </select>
              <div id="fb-si-q2" class="feedback-box"></div>
            </div>

            <div class="quiz-block">
              <p><strong>Pregunta 3 (Completar):</strong> Escribe las siglas en inglés del sistema que registra transacciones rutinarias de operación diaria (ej. punto de venta): <em>___</em>.</p>
              <input type="text" id="si_q3" class="text-input" placeholder="Escribe TPS..." />
              <div id="fb-si-q3" class="feedback-box"></div>
            </div>

            <div class="action-row">
              <button type="button" class="btn-secondary" id="btn-calificar-si">Evaluar respuestas</button>
            </div>
            <div id="resumen-si" class="score-summary"></div>
          </section>

          <section class="section-card">
            <h2>6. Referencias (APA 7.ª edición)</h2>
            <ol class="apa-list">
              <li>Laudon, K. C., &amp; Laudon, J. P. (2020). <em>Sistemas de información gerencial</em> (16.ª ed.). Pearson.</li>
              <li>O'Brien, J. A., &amp; Marakas, G. M. (2011). <em>Management information systems</em> (10.ª ed.). McGraw-Hill.</li>
              <li>Sommerville, I. (2016). <em>Ingeniería de software</em> (9.ª ed.). Pearson.</li>
            </ol>
          </section>
        </main>
      </div>
    `,
    init: function () {
      const root = document.getElementById("capsula-si-contenedor");
      if (!root) return;

      const nivelesSI = {
        tps: {
          tag: "Nivel Operativo • Transacciones Diarias",
          titulo: "TPS — Sistema de Procesamiento de Transacciones",
          entrada: "Registro unitario de cada operación (producto, cantidad, precio, hora, canal).",
          proceso: "Actualización inmediata de saldo o inventario y emisión de comprobante.",
          decision: "Garantizar continuidad operativa, exactitud transaccional y trazabilidad diaria."
        },
        mis: {
          tag: "Nivel Administrativo • Reportes Periódicos",
          titulo: "MIS — Sistema de Información Gerencial",
          entrada: "Datos acumulados y resumidos provenientes de los sistemas operativos (TPS).",
          proceso: "Agrupación por periodo, sucursal, línea o responsable y comparación contra metas.",
          decision: "Supervisar el rendimiento departamental y detectar desviaciones operativas."
        },
        dss: {
          tag: "Nivel Táctico • Análisis y Simulación",
          titulo: "DSS — Sistema de Soporte a la Decisión",
          entrada: "Datos internos estructurados, históricos y parámetros de simulación.",
          proceso: "Evaluación de escenarios ('¿qué pasa si varía el precio o la demanda?') y modelos analíticos.",
          decision: "Resolver problemas semiestructurados de planeación y asignación de recursos."
        },
        eis: {
          tag: "Nivel Estratégico • Alta Dirección",
          titulo: "EIS — Sistema de Información Ejecutiva",
          entrada: "Indicadores consolidados de toda la organización y señales del entorno.",
          proceso: "Síntesis visual de alto nivel (KPIs, márgenes, crecimiento) con acceso a detalle.",
          decision: "Definir prioridades estratégicas, inversiones y rumbo de largo plazo."
        }
      };

      const btnIniciar = root.querySelector("#btn-iniciar-si");
      const contenido = root.querySelector("#contenido-si");
      if (btnIniciar && contenido) {
        btnIniciar.onclick = () => {
          contenido.scrollIntoView({ behavior: "smooth" });
        };
      }

      root.querySelectorAll("#chips-si .chip-btn").forEach((btn) => {
        btn.onclick = () => {
          root.querySelectorAll("#chips-si .chip-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const n = nivelesSI[btn.dataset.nivel];
          const simPanel = root.querySelector("#sim-si");
          if (n && simPanel) {
            simPanel.innerHTML = `
              <span class="sim-tag">${n.tag}</span>
              <h3>${n.titulo}</h3>
              <p><strong>Entrada:</strong> ${n.entrada}</p>
              <p><strong>Procesamiento:</strong> ${n.proceso}</p>
              <p><strong>Decisión apoyada:</strong> ${n.decision}</p>
            `;
          }
        };
      });

      let draggedSI = null;
      let selectedSI = null;
      const bank = root.querySelector("#drag-bank-si");
      const zones = root.querySelectorAll(".drop-zone");

      function moverSI(el, destino) {
        if (!el) return;
        if (destino === "banco" && bank) {
          bank.appendChild(el);
        } else {
          const zone = root.querySelector(`.drop-zone[data-zone="${destino}"]`);
          if (zone) zone.appendChild(el);
        }
      }

      root.querySelectorAll(".drag-item").forEach((item) => {
        item.ondragstart = (ev) => {
          draggedSI = item;
          ev.dataTransfer.setData("text/plain", item.dataset.id || "");
        };
        item.onclick = (ev) => {
          ev.stopPropagation();
          if (selectedSI === item) {
            item.classList.remove("selected");
            selectedSI = null;
            return;
          }
          root.querySelectorAll(".drag-item").forEach((i) => i.classList.remove("selected"));
          item.classList.add("selected");
          selectedSI = item;
        };
      });

      [bank, ...zones].forEach((container) => {
        if (!container) return;
        container.ondragover = (ev) => {
          ev.preventDefault();
          if (container.classList.contains("drop-zone")) {
            container.classList.add("over");
          }
        };
        container.ondragleave = () => {
          container.classList.remove("over");
        };
        container.ondrop = (ev) => {
          ev.preventDefault();
          zones.forEach((z) => z.classList.remove("over"));
          if (!draggedSI) return;
          moverSI(draggedSI, container.dataset.zone);
          draggedSI = null;
        };
        container.onclick = () => {
          if (!selectedSI) return;
          moverSI(selectedSI, container.dataset.zone);
          selectedSI.classList.remove("selected");
          selectedSI = null;
        };
      });

      const btnVerificar = root.querySelector("#btn-verificar-arrastre-si");
      if (btnVerificar) {
        btnVerificar.onclick = () => {
          const items = root.querySelectorAll("#drag-bank-si .drag-item, .drop-zone .drag-item");
          let colocados = 0;
          let aciertos = 0;

          items.forEach((item) => {
            const parentZone = item.parentElement.closest(".drop-zone");
            if (parentZone) {
              colocados++;
              if (parentZone.dataset.zone === item.dataset.target) {
                aciertos++;
              }
            }
          });

          const fb = root.querySelector("#fb-arrastre-si");
          if (!fb) return;

          if (colocados < items.length) {
            fb.className = "feedback-box bad";
            fb.textContent = `Has colocado ${colocados} de ${items.length} elementos. Ubícalos todos para comprobar.`;
            return;
          }

          if (aciertos === items.length) {
            fb.className = "feedback-box ok";
            fb.textContent = `¡Muy bien! Clasificaste correctamente los ${aciertos} ejemplos por nivel.`;
          } else {
            fb.className = "feedback-box bad";
            fb.textContent = `Lograste ${aciertos} de ${items.length} aciertos. Revisa la diferencia entre operación diaria, reportes periódicos y estrategia.`;
          }
        };
      }

      const btnReiniciar = root.querySelector("#btn-reiniciar-arrastre-si");
      if (btnReiniciar) {
        btnReiniciar.onclick = () => {
          root.querySelectorAll(".drop-zone .drag-item").forEach((item) => {
            item.classList.remove("selected");
            if (bank) bank.appendChild(item);
          });
          selectedSI = null;
          const fb = root.querySelector("#fb-arrastre-si");
          if (fb) {
            fb.className = "feedback-box";
            fb.textContent = "";
          }
        };
      }

      const btnCalificar = root.querySelector("#btn-calificar-si");
      if (btnCalificar) {
        btnCalificar.onclick = () => {
          let puntos = 0;

          const q1 = root.querySelector('input[name="si_q1"]:checked');
          const fb1 = root.querySelector("#fb-si-q1");
          if (fb1) {
            if (q1 && q1.value === "a") {
              puntos++;
              fb1.className = "feedback-box ok";
              fb1.textContent = "Correcto: un SI combina personas, procesos, datos, hardware y software.";
            } else {
              fb1.className = "feedback-box bad";
              fb1.textContent = "Incorrecto: el enfoque sociotécnico integra personas, procesos, datos y tecnología.";
            }
          }

          const q2El = root.querySelector("#si_q2");
          const fb2 = root.querySelector("#fb-si-q2");
          if (q2El && fb2) {
            if (q2El.value === "procesamiento") {
              puntos++;
              fb2.className = "feedback-box ok";
              fb2.textContent = "Correcto: en el procesamiento se transforman y validan los datos de entrada.";
            } else {
              fb2.className = "feedback-box bad";
              fb2.textContent = "Incorrecto: la transformación y cálculo de datos corresponde al procesamiento.";
            }
          }

          const q3El = root.querySelector("#si_q3");
          const fb3 = root.querySelector("#fb-si-q3");
          if (q3El && fb3) {
            const q3Val = q3El.value.trim().toUpperCase();
            if (q3Val === "TPS") {
              puntos++;
              fb3.className = "feedback-box ok";
              fb3.textContent = "Correcto: TPS (Transaction Processing System).";
            } else {
              fb3.className = "feedback-box bad";
              fb3.textContent = "Incorrecto: las siglas correspondientes son TPS.";
            }
          }

          const res = root.querySelector("#resumen-si");
          if (res) {
            res.style.display = "block";
            res.textContent = `Puntaje de la cápsula: ${puntos} / 3.`;
          }
        };
      }
    }
  }
];