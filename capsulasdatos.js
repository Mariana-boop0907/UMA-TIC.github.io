const Capsula_Datos = [
  {
    id: "ia-aprendizaje-calidad-sesgos",
    area: "Datos",
    categoriaBadge: "DATOS, SISTEMAS DE INFORMACIÓN E INTELIGENCIA ARTIFICIAL",
    titulo: "Inteligencia Artificial y Datos: Aprendizaje, Calidad y Sesgos",
    duracion: "10 min",
    nivel: "Intermedio",
    formato: "Cápsula Interactiva",
    resumen:
      "Comprende cómo los datos estructurados y no estructurados alimentan los modelos de Inteligencia Artificial, por qué la preparación de datos determina el rendimiento y cómo prevenir sesgos en sistemas reales.",
    estilos: `
      <style>
        .capsula-datos-root {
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

        .capsula-datos-root .hero-card {
          background: var(--card-bg);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-card);
          border: 1px solid var(--purple-border);
          margin-bottom: 24px;
        }

        .capsula-datos-root .hero-banner {
          background: linear-gradient(135deg, var(--purple-dark), var(--purple-mid));
          color: #ffffff;
          padding: 22px 26px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .capsula-datos-root .category-pill {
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

        .capsula-datos-root .time-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.92rem;
          font-weight: 600;
          color: #f3e8ff;
          white-space: nowrap;
        }

        .capsula-datos-root .hero-body {
          padding: 28px 26px;
        }

        .capsula-datos-root .hero-body h1 {
          font-size: 1.85rem;
          color: var(--text-main);
          margin-bottom: 12px;
          line-height: 1.25;
          font-weight: 800;
        }

        .capsula-datos-root .hero-lead {
          color: var(--text-muted);
          font-size: 1.02rem;
          margin-bottom: 20px;
        }

        .capsula-datos-root .hero-divider {
          height: 1px;
          background: #e5e0f2;
          margin: 18px 0;
        }

        .capsula-datos-root .hero-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 22px;
          font-size: 0.95rem;
          color: var(--text-muted);
        }

        .capsula-datos-root .hero-meta strong {
          color: var(--text-main);
        }

        .capsula-datos-root .hero-meta .format-purple {
          color: var(--purple-btn);
          font-weight: 700;
        }

        .capsula-datos-root .btn-primary {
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

        .capsula-datos-root .btn-primary:hover {
          background: var(--purple-btn-hover);
          transform: translateY(-1px);
        }

        .capsula-datos-root .section-card {
          background: var(--card-bg);
          border-radius: var(--radius-lg);
          padding: 28px 26px;
          margin-bottom: 22px;
          box-shadow: var(--shadow-card);
          border: 1px solid var(--purple-border);
        }

        .capsula-datos-root .section-card h2 {
          color: var(--purple-dark);
          font-size: 1.38rem;
          font-weight: 700;
          margin-bottom: 14px;
          padding-bottom: 8px;
          border-bottom: 2px solid var(--purple-tint);
        }

        .capsula-datos-root .section-card h3 {
          color: var(--purple-dark);
          font-size: 1.08rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .capsula-datos-root .section-card p {
          margin-bottom: 12px;
        }

        .capsula-datos-root .grid-2 {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 16px;
          margin-top: 14px;
        }

        .capsula-datos-root .grid-3 {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin-top: 14px;
        }

        .capsula-datos-root .info-box {
          background: var(--purple-soft);
          border-left: 4px solid var(--purple-mid);
          border-radius: var(--radius-sm);
          padding: 16px;
        }

        .capsula-datos-root .callout-box {
          background: var(--purple-tint);
          border: 1px solid var(--purple-border);
          border-radius: var(--radius-md);
          padding: 16px 18px;
          margin-top: 14px;
        }

        .capsula-datos-root .data-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 14px;
          font-size: 0.92rem;
        }

        .capsula-datos-root .data-table th,
        .capsula-datos-root .data-table td {
          padding: 10px 12px;
          border: 1px solid #e2dcf0;
          text-align: left;
        }

        .capsula-datos-root .data-table th {
          background: var(--purple-dark);
          color: #ffffff;
        }

        .capsula-datos-root .data-table tr:nth-child(even) td {
          background: var(--purple-soft);
        }

        .capsula-datos-root .chip-group {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 14px 0;
        }

        .capsula-datos-root .chip-btn {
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

        .capsula-datos-root .chip-btn:hover,
        .capsula-datos-root .chip-btn.active {
          background: var(--purple-btn);
          color: #ffffff;
        }

        .capsula-datos-root .sim-panel {
          background: #1c1030;
          color: #f8f5ff;
          border-radius: var(--radius-md);
          padding: 20px;
          margin-top: 12px;
        }

        .capsula-datos-root .sim-panel h3 {
          color: #ffffff;
        }

        .capsula-datos-root .sim-tag {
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

        .capsula-datos-root .sim-panel p {
          margin-bottom: 8px;
          color: #ede7f6;
        }

        .capsula-datos-root .drag-bank {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          padding: 14px;
          background: var(--purple-soft);
          border: 1.5px dashed var(--purple-mid);
          border-radius: var(--radius-md);
          margin: 14px 0 18px;
        }

        .capsula-datos-root .drag-item {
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

        .capsula-datos-root .drag-item.selected {
          outline: 3px solid var(--purple-mid);
          background: var(--purple-tint);
        }

        .capsula-datos-root .drop-zones {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 14px;
        }

        .capsula-datos-root .drop-zone {
          min-height: 140px;
          background: #faf8ff;
          border: 2px dashed #b9a7e6;
          border-radius: var(--radius-md);
          padding: 12px;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .capsula-datos-root .drop-zone.over {
          background: var(--purple-tint);
          border-color: var(--purple-dark);
        }

        .capsula-datos-root .drop-zone-title {
          font-weight: 700;
          color: var(--purple-dark);
          font-size: 0.95rem;
          margin-bottom: 8px;
          display: block;
        }

        .capsula-datos-root .action-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 14px;
        }

        .capsula-datos-root .btn-secondary {
          padding: 10px 18px;
          border-radius: var(--radius-sm);
          border: none;
          background: var(--purple-btn);
          color: #ffffff;
          font-weight: 600;
          cursor: pointer;
        }

        .capsula-datos-root .btn-secondary:hover {
          background: var(--purple-btn-hover);
        }

        .capsula-datos-root .btn-outline {
          padding: 10px 18px;
          border-radius: var(--radius-sm);
          border: 1.5px solid var(--purple-dark);
          background: #ffffff;
          color: var(--purple-dark);
          font-weight: 600;
          cursor: pointer;
        }

        .capsula-datos-root .quiz-block {
          margin-top: 18px;
          padding-top: 16px;
          border-top: 1px solid #e6e0f3;
        }

        .capsula-datos-root .option-label {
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

        .capsula-datos-root .option-label:hover {
          border-color: var(--purple-btn);
          background: var(--purple-soft);
        }

        .capsula-datos-root .select-input,
        .capsula-datos-root .text-input {
          padding: 9px 12px;
          border-radius: var(--radius-sm);
          border: 1.5px solid #c7bce3;
          font-size: 0.95rem;
          color: var(--text-main);
          background: #ffffff;
          margin-top: 6px;
          max-width: 100%;
        }

        .capsula-datos-root .feedback-box {
          margin-top: 10px;
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          font-weight: 600;
          font-size: 0.92rem;
          display: none;
        }

        .capsula-datos-root .feedback-box.ok {
          display: block;
          background: var(--success-bg);
          color: var(--success-txt);
        }

        .capsula-datos-root .feedback-box.bad {
          display: block;
          background: var(--error-bg);
          color: var(--error-txt);
        }

        .capsula-datos-root .score-summary {
          margin-top: 18px;
          padding: 16px;
          border-radius: var(--radius-md);
          background: var(--purple-tint);
          border: 1.5px solid var(--purple-mid);
          color: var(--purple-dark);
          font-weight: 700;
          display: none;
        }

        .capsula-datos-root .apa-list {
          padding-left: 24px;
          list-style-type: decimal;
        }

        .capsula-datos-root .apa-list li {
          margin-bottom: 12px;
          padding-left: 16px;
          text-indent: -16px;
          font-size: 0.94rem;
          color: var(--text-main);
        }
      </style>
    `,
    html: `
      <div class="capsula-datos-root" id="capsula-datos-contenedor">
        <header class="hero-card">
          <div class="hero-banner">
            <span class="category-pill">DATOS, SISTEMAS DE INFORMACIÓN E INTELIGENCIA ARTIFICIAL</span>
            <span class="time-badge">🕒 10 min</span>
          </div>
          <div class="hero-body">
            <h1>Inteligencia Artificial y Datos: Aprendizaje, Calidad y Sesgos</h1>
            <p class="hero-lead">
              Comprende cómo los datos estructurados y no estructurados alimentan los modelos de Inteligencia Artificial, por qué la preparación de datos determina el rendimiento y cómo prevenir sesgos en sistemas reales.
            </p>
            <div class="hero-divider"></div>
            <div class="hero-meta">
              <span>Nivel: <strong>Intermedio</strong></span>
              <span>Formato: <span class="format-purple">Cápsula Interactiva</span></span>
            </div>
            <button type="button" class="btn-primary" id="btn-iniciar-datos">
              Ver Cápsula / Iniciar
            </button>
          </div>
        </header>

        <main id="contenido-capsula-datos">
          <section class="section-card">
            <h2>1. Fundamentos: Por qué los datos son el motor de la IA</h2>
            <p>
              En la programación clásica, una persona escribe instrucciones paso a paso para resolver un problema. En la <strong>Inteligencia Artificial (IA)</strong> basada en datos —especialmente en <em>Machine Learning</em> y <em>Deep Learning</em>— el sistema infiere patrones, relaciones y reglas estadísticas a partir de ejemplos históricos.
            </p>
            <p>
              Por ello, la capacidad predictiva o generativa de un modelo depende directamente de la <strong>calidad, completitud, actualidad y representatividad</strong> de los datos con los que se entrena y evalúa. Un algoritmo sofisticado entrenado con datos erróneos o incompletos produce resultados poco confiables.
            </p>

            <div class="grid-3">
              <div class="info-box">
                <h3>Datos Estructurados</h3>
                <p>Organizados en esquemas fijos de filas y columnas (tablas SQL, CSV, métricas numéricas). Facilitan el análisis tabular, clasificación y pronósticos.</p>
              </div>
              <div class="info-box">
                <h3>Datos No Estructurados</h3>
                <p>Textos libres, imágenes, audios y videos sin esquema tabular rígido. Requieren preprocesamiento especializado, embeddings o redes neuronales.</p>
              </div>
              <div class="info-box">
                <h3>Datos Semi-estructurados</h3>
                <p>Formatos como JSON o XML que incluyen etiquetas o claves jerárquicas pero permiten campos variables entre registros.</p>
              </div>
            </div>

            <table class="data-table">
              <thead>
                <tr>
                  <th>Etapa del Ciclo de Datos</th>
                  <th>Actividad Principal</th>
                  <th>Riesgo si se descuida</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Recolección y fuentes</td>
                  <td>Obtener datos de sensores, transacciones, encuestas o repositorios.</td>
                  <td>Cobertura incompleta o desactualizada del fenómeno real.</td>
                </tr>
                <tr>
                  <td>Limpieza y preprocesamiento</td>
                  <td>Tratar valores nulos, duplicados, formatos inconsistentes y ruido.</td>
                  <td>El modelo aprende artefactos o errores en lugar de patrones válidos.</td>
                </tr>
                <tr>
                  <td>Etiquetado y división</td>
                  <td>Asignar etiquetas verificadas y separar conjuntos de entrenamiento, validación y prueba.</td>
                  <td>Fuga de datos (<em>data leakage</em>) o evaluación engañosamente optimista.</td>
                </tr>
                <tr>
                  <td>Monitoreo y reentrenamiento</td>
                  <td>Vigilar cambios en los datos en producción (<em>data drift</em>).</td>
                  <td>Degradación silenciosa del modelo con el paso del tiempo.</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section class="section-card">
            <h2>2. Paradigmas de Aprendizaje, Sesgos y Ética de Datos</h2>
            <div class="grid-2">
              <div class="info-box">
                <h3>Aprendizaje Supervisado y No Supervisado</h3>
                <p>
                  El <strong>aprendizaje supervisado</strong> usa ejemplos con respuesta conocida (etiqueta) para clasificar o predecir valores (ej. detectar correos spam o estimar demanda). El <strong>aprendizaje no supervisado</strong> explora estructuras ocultas sin etiquetas previas (ej. segmentar clientes por hábitos de compra).
                </p>
              </div>
              <div class="info-box">
                <h3>Sesgo en los Datos (Data Bias)</h3>
                <p>
                  Ocurre cuando los datos de entrenamiento no reflejan de forma equilibrada a la población o situación objetivo. Si un sistema de selección o crédito se entrena con decisiones históricas sesgadas, tiende a automatizar y amplificar esas desigualdades.
                </p>
              </div>
            </div>
            <div class="callout-box">
              <strong>Caso práctico:</strong> Si un modelo de detección de fallas en equipos solo se entrena con registros de verano y se despliega en temporada de lluvias sin datos climáticos húmedos, puede subestimar fallas asociadas a la humedad.
            </div>
          </section>

          <section class="section-card">
            <h2>3. Simulador Interactivo: Anatomía de un Caso de IA</h2>
            <p>Selecciona un escenario para inspeccionar el tipo de dato, el enfoque de modelado y la principal precaución de calidad:</p>

            <div class="chip-group" id="chips-ia">
              <button type="button" class="chip-btn active" data-escenario="fraude">Detección de Fraude</button>
              <button type="button" class="chip-btn" data-escenario="soporte">Clasificador de Tickets</button>
              <button type="button" class="chip-btn" data-escenario="segmentacion">Segmentación de Clientes</button>
              <button type="button" class="chip-btn" data-escenario="vision">Inspección Visual</button>
            </div>

            <div class="sim-panel" id="sim-ia">
              <span class="sim-tag">Aprendizaje Supervisado • Clasificación</span>
              <h3>Detección de Operaciones Atípicas</h3>
              <p><strong>Tipo de datos:</strong> Estructurados (monto, hora, ubicación, frecuencia de compra, historial).</p>
              <p><strong>Enfoque:</strong> Modelos de clasificación entrenados con transacciones legítimas y marcadas como fraudulentas.</p>
              <p><strong>Riesgo de datos:</strong> Desbalance de clases (hay muchísimas más operaciones válidas que fraudulentas) y falsos positivos que bloqueen compras reales.</p>
            </div>
          </section>

          <section class="section-card">
            <h2>4. Actividad Práctica: Clasifica los Elementos de Datos e IA</h2>
            <p>
              Arrastra cada elemento hacia la categoría correspondiente. <em>(En pantalla táctil o teclado: haz clic en un elemento y luego en la zona destino).</em>
            </p>

            <div class="drag-bank" id="drag-bank-ia" data-zone="banco">
              <div class="drag-item" draggable="true" data-id="d1" data-target="estructurados">Tabla de ventas diarias</div>
              <div class="drag-item" draggable="true" data-id="d2" data-target="no-estructurados">Reseñas en texto libre</div>
              <div class="drag-item" draggable="true" data-id="d3" data-target="riesgos">Sesgo histórico en datos</div>
              <div class="drag-item" draggable="true" data-id="d4" data-target="estructurados">Registro de inventario en SQL</div>
              <div class="drag-item" draggable="true" data-id="d5" data-target="no-estructurados">Fotografías de productos</div>
              <div class="drag-item" draggable="true" data-id="d6" data-target="riesgos">Fuga de datos al entrenar</div>
            </div>

            <div class="drop-zones">
              <div class="drop-zone" data-zone="estructurados">
                <span class="drop-zone-title">Datos Estructurados</span>
              </div>
              <div class="drop-zone" data-zone="no-estructurados">
                <span class="drop-zone-title">Datos No Estructurados</span>
              </div>
              <div class="drop-zone" data-zone="riesgos">
                <span class="drop-zone-title">Riesgos de Calidad y Modelado</span>
              </div>
            </div>

            <div class="action-row">
              <button type="button" class="btn-secondary" id="btn-verificar-arrastre-ia">Comprobar clasificación</button>
              <button type="button" class="btn-outline" id="btn-reiniciar-arrastre-ia">Reiniciar actividad</button>
            </div>
            <div id="fb-arrastre-ia" class="feedback-box"></div>
          </section>

          <section class="section-card">
            <h2>5. Evaluación Formativa (3 Formatos de Pregunta)</h2>

            <div class="quiz-block">
              <p><strong>Pregunta 1 (Opción múltiple):</strong> ¿Cuál es el propósito de separar un conjunto de datos en entrenamiento y prueba antes de evaluar un modelo?</p>
              <label class="option-label">
                <input type="radio" name="datos_q1" value="a" />
                <span>A) Medir cómo generaliza el modelo ante datos nuevos que no vio durante el ajuste.</span>
              </label>
              <label class="option-label">
                <input type="radio" name="datos_q1" value="b" />
                <span>B) Duplicar los registros para aumentar artificialmente el tamaño de la base de datos.</span>
              </label>
              <label class="option-label">
                <input type="radio" name="datos_q1" value="c" />
                <span>C) Eliminar la necesidad de limpiar valores nulos o atípicos.</span>
              </label>
              <div id="fb-datos-q1" class="feedback-box"></div>
            </div>

            <div class="quiz-block">
              <p><strong>Pregunta 2 (Selección):</strong> Cuando un modelo pierde precisión porque la distribución de los datos en producción cambia con el tiempo, se produce:</p>
              <select id="datos-q2" class="select-input">
                <option value="">-- Selecciona una opción --</option>
                <option value="drift">Data drift (deriva de datos)</option>
                <option value="compilacion">Error de compilación sintáctica</option>
                <option value="normalizacion">Normalización relacional</option>
              </select>
              <div id="fb-datos-q2" class="feedback-box"></div>
            </div>

            <div class="quiz-block">
              <p><strong>Pregunta 3 (Completar):</strong> Escribe el término en inglés (dos palabras) que resume que un sistema produce salidas deficientes si se alimenta con datos deficientes: <em>"Garbage in, garbage ___"</em>.</p>
              <input type="text" id="datos-q3" class="text-input" placeholder="Escribe 'garbage out'..." />
              <div id="fb-datos-q3" class="feedback-box"></div>
            </div>

            <div class="action-row">
              <button type="button" class="btn-secondary" id="btn-calificar-datos">Evaluar respuestas</button>
            </div>
            <div id="resumen-datos" class="score-summary"></div>
          </section>

          <section class="section-card">
            <h2>6. Referencias (APA 7.ª edición)</h2>
            <ol class="apa-list">
              <li>Goodfellow, I., Bengio, Y., &amp; Courville, A. (2016). <em>Deep learning</em>. MIT Press.</li>
              <li>Hastie, T., Tibshirani, R., &amp; Friedman, J. (2009). <em>The elements of statistical learning: Data mining, inference, and prediction</em> (2.ª ed.). Springer.</li>
              <li>Mehrabi, N., Morstatter, F., Saxena, N., Lerman, K., &amp; Galstyan, A. (2021). A survey on bias and fairness in machine learning. <em>ACM Computing Surveys</em>, 54(6), 1–35. https://doi.org/10.1145/3457607</li>
              <li>Russell, S., &amp; Norvig, P. (2020). <em>Artificial intelligence: A modern approach</em> (4.ª ed.). Pearson.</li>
            </ol>
          </section>
        </main>
      </div>
    `,
    init: function () {
      const root = document.getElementById("capsula-datos-contenedor");
      if (!root) return;

      const escenariosIA = {
        fraude: {
          tag: "Aprendizaje Supervisado • Clasificación",
          titulo: "Detección de Operaciones Atípicas",
          datos: "Estructurados (monto, hora, ubicación, frecuencia de compra, historial).",
          enfoque: "Modelos de clasificación entrenados con transacciones legítimas y marcadas como fraudulentas.",
          riesgo: "Desbalance de clases (hay muchísimas más operaciones válidas que fraudulentas) y falsos positivos que bloqueen compras reales."
        },
        soporte: {
          tag: "Procesamiento de Lenguaje • Clasificación de Texto",
          titulo: "Enrutamiento Automático de Solicitudes",
          datos: "No estructurados (mensajes y descripciones redactadas por usuarios).",
          enfoque: "Representación textual y clasificadores para asignar áreas (facturación, soporte técnico, pedidos).",
          riesgo: "Jerga local, abreviaturas o mensajes ambiguos que mezclan dos temas en un solo ticket."
        },
        segmentacion: {
          tag: "Aprendizaje No Supervisado • Agrupamiento (Clustering)",
          titulo: "Agrupación de Perfiles de Consumo",
          datos: "Estructurados (frecuencia de compra, ticket promedio, categorías adquiridas).",
          enfoque: "Algoritmos de clustering que forman grupos homogéneos sin etiquetas previas.",
          riesgo: "Escalas distintas entre variables (ej. pesos vs. número de visitas) si no se normalizan antes de agrupar."
        },
        vision: {
          tag: "Visión por Computadora • Redes Neuronales Convolucionales",
          titulo: "Control de Calidad en Imágenes",
          datos: "No estructurados (fotografías de etiquetas, empaques o piezas).",
          enfoque: "Redes convolucionales entrenadas para detectar defectos visuales o faltantes.",
          riesgo: "Cambios de iluminación, enfoque o ángulo de cámara en la línea real respecto al set de entrenamiento."
        }
      };

      const btnIniciar = root.querySelector("#btn-iniciar-datos");
      const contenido = root.querySelector("#contenido-capsula-datos");
      if (btnIniciar && contenido) {
        btnIniciar.onclick = () => {
          contenido.scrollIntoView({ behavior: "smooth" });
        };
      }

      root.querySelectorAll("#chips-ia .chip-btn").forEach((btn) => {
        btn.onclick = () => {
          root.querySelectorAll("#chips-ia .chip-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const e = escenariosIA[btn.dataset.escenario];
          const simPanel = root.querySelector("#sim-ia");
          if (e && simPanel) {
            simPanel.innerHTML = `
              <span class="sim-tag">${e.tag}</span>
              <h3>${e.titulo}</h3>
              <p><strong>Tipo de datos:</strong> ${e.datos}</p>
              <p><strong>Enfoque:</strong> ${e.enfoque}</p>
              <p><strong>Riesgo de datos:</strong> ${e.riesgo}</p>
            `;
          }
        };
      });

      let draggedEl = null;
      let selectedEl = null;
      const bank = root.querySelector("#drag-bank-ia");
      const zones = root.querySelectorAll(".drop-zone");

      function moverElementoADestino(el, destino) {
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
          draggedEl = item;
          ev.dataTransfer.setData("text/plain", item.dataset.id || "");
        };
        item.onclick = (ev) => {
          ev.stopPropagation();
          if (selectedEl === item) {
            item.classList.remove("selected");
            selectedEl = null;
            return;
          }
          root.querySelectorAll(".drag-item").forEach((i) => i.classList.remove("selected"));
          item.classList.add("selected");
          selectedEl = item;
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
          if (!draggedEl) return;
          moverElementoADestino(draggedEl, container.dataset.zone);
          draggedEl = null;
        };
        container.onclick = () => {
          if (!selectedEl) return;
          moverElementoADestino(selectedEl, container.dataset.zone);
          selectedEl.classList.remove("selected");
          selectedEl = null;
        };
      });

      const btnVerificar = root.querySelector("#btn-verificar-arrastre-ia");
      if (btnVerificar) {
        btnVerificar.onclick = () => {
          const items = root.querySelectorAll("#drag-bank-ia .drag-item, .drop-zone .drag-item");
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

          const fb = root.querySelector("#fb-arrastre-ia");
          if (!fb) return;

          if (colocados < items.length) {
            fb.className = "feedback-box bad";
            fb.textContent = `Has colocado ${colocados} de ${items.length} elementos. Coloca todos en las zonas para comprobar.`;
            return;
          }

          if (aciertos === items.length) {
            fb.className = "feedback-box ok";
            fb.textContent = `¡Excelente! Clasificaste correctamente los ${aciertos} elementos.`;
          } else {
            fb.className = "feedback-box bad";
            fb.textContent = `Obtuviste ${aciertos} de ${items.length} aciertos. Revisa las diferencias entre datos tabulares, texto/imagen y riesgos de modelado.`;
          }
        };
      }

      const btnReiniciar = root.querySelector("#btn-reiniciar-arrastre-ia");
      if (btnReiniciar) {
        btnReiniciar.onclick = () => {
          root.querySelectorAll(".drop-zone .drag-item").forEach((item) => {
            item.classList.remove("selected");
            if (bank) bank.appendChild(item);
          });
          selectedEl = null;
          const fb = root.querySelector("#fb-arrastre-ia");
          if (fb) {
            fb.className = "feedback-box";
            fb.textContent = "";
          }
        };
      }

      const btnCalificar = root.querySelector("#btn-calificar-datos");
      if (btnCalificar) {
        btnCalificar.onclick = () => {
          let puntos = 0;

          const q1 = root.querySelector('input[name="datos_q1"]:checked');
          const fb1 = root.querySelector("#fb-datos-q1");
          if (fb1) {
            if (q1 && q1.value === "a") {
              puntos++;
              fb1.className = "feedback-box ok";
              fb1.textContent = "Correcto: el conjunto de prueba evalúa la capacidad de generalización ante datos no vistos.";
            } else {
              fb1.className = "feedback-box bad";
              fb1.textContent = "Incorrecto: la separación busca evaluar cómo generaliza el modelo con datos nuevos.";
            }
          }

          const q2El = root.querySelector("#datos-q2");
          const fb2 = root.querySelector("#fb-datos-q2");
          if (q2El && fb2) {
            if (q2El.value === "drift") {
              puntos++;
              fb2.className = "feedback-box ok";
              fb2.textContent = "Correcto: el data drift ocurre cuando cambian las propiedades estadísticas de los datos en operación.";
            } else {
              fb2.className = "feedback-box bad";
              fb2.textContent = "Incorrecto: el cambio en los datos operativos respecto al entrenamiento se conoce como data drift.";
            }
          }

          const q3El = root.querySelector("#datos-q3");
          const fb3 = root.querySelector("#fb-datos-q3");
          if (q3El && fb3) {
            const q3Val = q3El.value.trim().toLowerCase().replace(/\s+/g, " ");
            if (q3Val === "garbage out" || q3Val === "out") {
              puntos++;
              fb3.className = "feedback-box ok";
              fb3.textContent = 'Correcto: "Garbage in, garbage out".';
            } else {
              fb3.className = "feedback-box bad";
              fb3.textContent = 'Incorrecto: la expresión completa es "Garbage in, garbage out".';
            }
          }

          const res = root.querySelector("#resumen-datos");
          if (res) {
            res.style.display = "block";
            res.textContent = `Puntaje de la cápsula: ${puntos} / 3.`;
          }
        };
      }
    }
  }
];