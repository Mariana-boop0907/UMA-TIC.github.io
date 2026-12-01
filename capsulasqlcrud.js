const Capsula_SQL_CRUD = [
  {
    id: "bases-datos-relacionales-claves-integridad-normalizacion",
    area: "Bases de Datos",
    categoriaBadge: "DATOS, SISTEMAS DE INFORMACIÓN E INTELIGENCIA ARTIFICIAL",
    titulo: "Bases de Datos Relacionales: Claves, Integridad y Normalización",
    duracion: "10 min",
    nivel: "Avanzado",
    formato: "Cápsula Interactiva",
    resumen:
      "Aprende a estructurar tablas sin redundancias mediante llaves primarias y foráneas, mantener la integridad referencial y aplicar los principios básicos de normalización.",
    estilos: `
      <style>
        .capsula-bd-root {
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

        .capsula-bd-root .hero-card {
          background: var(--card-bg);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-card);
          border: 1px solid var(--purple-border);
          margin-bottom: 24px;
        }

        .capsula-bd-root .hero-banner {
          background: linear-gradient(135deg, var(--purple-dark), var(--purple-mid));
          color: #ffffff;
          padding: 22px 26px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }

        .capsula-bd-root .category-pill {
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

        .capsula-bd-root .time-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.92rem;
          font-weight: 600;
          color: #f3e8ff;
          white-space: nowrap;
        }

        .capsula-bd-root .hero-body {
          padding: 28px 26px;
        }

        .capsula-bd-root .hero-body h1 {
          font-size: 1.85rem;
          color: var(--text-main);
          margin-bottom: 12px;
          line-height: 1.25;
          font-weight: 800;
        }

        .capsula-bd-root .hero-lead {
          color: var(--text-muted);
          font-size: 1.02rem;
          margin-bottom: 20px;
        }

        .capsula-bd-root .hero-divider {
          height: 1px;
          background: #e5e0f2;
          margin: 18px 0;
        }

        .capsula-bd-root .hero-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 22px;
          font-size: 0.95rem;
          color: var(--text-muted);
        }

        .capsula-bd-root .hero-meta strong {
          color: var(--text-main);
        }

        .capsula-bd-root .hero-meta .format-purple {
          color: var(--purple-btn);
          font-weight: 700;
        }

        .capsula-bd-root .btn-primary {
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

        .capsula-bd-root .btn-primary:hover {
          background: var(--purple-btn-hover);
          transform: translateY(-1px);
        }

        .capsula-bd-root .section-card {
          background: var(--card-bg);
          border-radius: var(--radius-lg);
          padding: 28px 26px;
          margin-bottom: 22px;
          box-shadow: var(--shadow-card);
          border: 1px solid var(--purple-border);
        }

        .capsula-bd-root .section-card h2 {
          color: var(--purple-dark);
          font-size: 1.38rem;
          font-weight: 700;
          margin-bottom: 14px;
          padding-bottom: 8px;
          border-bottom: 2px solid var(--purple-tint);
        }

        .capsula-bd-root .section-card h3 {
          color: var(--purple-dark);
          font-size: 1.08rem;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .capsula-bd-root .section-card p {
          margin-bottom: 12px;
        }

        .capsula-bd-root .grid-3 {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin-top: 14px;
        }

        .capsula-bd-root .info-box {
          background: var(--purple-soft);
          border-left: 4px solid var(--purple-mid);
          border-radius: var(--radius-sm);
          padding: 16px;
        }

        .capsula-bd-root .badge-pk {
          display: inline-block;
          background: var(--purple-dark);
          color: #ffffff;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          margin-left: 4px;
        }

        .capsula-bd-root .badge-fk {
          display: inline-block;
          background: var(--purple-btn);
          color: #ffffff;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          margin-left: 4px;
        }

        .capsula-bd-root .chip-group {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 14px 0;
        }

        .capsula-bd-root .chip-btn {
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

        .capsula-bd-root .chip-btn:hover,
        .capsula-bd-root .chip-btn.active {
          background: var(--purple-btn);
          color: #ffffff;
        }

        .capsula-bd-root .tables-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 16px;
          margin-top: 12px;
        }

        .capsula-bd-root .db-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.9rem;
          border: 1px solid var(--purple-border);
          border-radius: var(--radius-sm);
          overflow: hidden;
        }

        .capsula-bd-root .db-table caption {
          background: var(--purple-dark);
          color: #ffffff;
          font-weight: 700;
          padding: 8px 12px;
          text-align: left;
        }

        .capsula-bd-root .db-table th,
        .capsula-bd-root .db-table td {
          padding: 8px 10px;
          border-bottom: 1px solid #e6e0f3;
          text-align: left;
        }

        .capsula-bd-root .db-table th {
          background: var(--purple-tint);
          color: var(--purple-dark);
        }

        .capsula-bd-root .highlight-row {
          background: #e9d8fd !important;
          font-weight: 700;
        }

        .capsula-bd-root .sql-box {
          background: #1c1030;
          color: #f3e8ff;
          padding: 14px 16px;
          border-radius: var(--radius-sm);
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 0.88rem;
          margin-top: 14px;
          overflow-x: auto;
        }

        .capsula-bd-root .drag-bank {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          padding: 14px;
          background: var(--purple-soft);
          border: 1.5px dashed var(--purple-mid);
          border-radius: var(--radius-md);
          margin: 14px 0 18px;
        }

        .capsula-bd-root .drag-item {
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

        .capsula-bd-root .drag-item.selected {
          outline: 3px solid var(--purple-mid);
          background: var(--purple-tint);
        }

        .capsula-bd-root .drop-zones {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 14px;
        }

        .capsula-bd-root .drop-zone {
          min-height: 140px;
          background: #faf8ff;
          border: 2px dashed #b9a7e6;
          border-radius: var(--radius-md);
          padding: 12px;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .capsula-bd-root .drop-zone.over {
          background: var(--purple-tint);
          border-color: var(--purple-dark);
        }

        .capsula-bd-root .drop-zone-title {
          font-weight: 700;
          color: var(--purple-dark);
          font-size: 0.95rem;
          margin-bottom: 8px;
          display: block;
        }

        .capsula-bd-root .action-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 14px;
        }

        .capsula-bd-root .btn-secondary {
          padding: 10px 18px;
          border-radius: var(--radius-sm);
          border: none;
          background: var(--purple-btn);
          color: #ffffff;
          font-weight: 600;
          cursor: pointer;
        }

        .capsula-bd-root .btn-secondary:hover {
          background: var(--purple-btn-hover);
        }

        .capsula-bd-root .btn-outline {
          padding: 10px 18px;
          border-radius: var(--radius-sm);
          border: 1.5px solid var(--purple-dark);
          background: #ffffff;
          color: var(--purple-dark);
          font-weight: 600;
          cursor: pointer;
        }

        .capsula-bd-root .quiz-block {
          margin-top: 18px;
          padding-top: 16px;
          border-top: 1px solid #e6e0f3;
        }

        .capsula-bd-root .option-label {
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

        .capsula-bd-root .option-label:hover {
          border-color: var(--purple-btn);
          background: var(--purple-soft);
        }

        .capsula-bd-root .select-input,
        .capsula-bd-root .text-input {
          padding: 9px 12px;
          border-radius: var(--radius-sm);
          border: 1.5px solid #c7bce3;
          font-size: 0.95rem;
          color: var(--text-main);
          background: #ffffff;
          margin-top: 6px;
          max-width: 100%;
        }

        .capsula-bd-root .feedback-box {
          margin-top: 10px;
          padding: 10px 14px;
          border-radius: var(--radius-sm);
          font-weight: 600;
          font-size: 0.92rem;
          display: none;
        }

        .capsula-bd-root .feedback-box.ok {
          display: block;
          background: var(--success-bg);
          color: var(--success-txt);
        }

        .capsula-bd-root .feedback-box.bad {
          display: block;
          background: var(--error-bg);
          color: var(--error-txt);
        }

        .capsula-bd-root .score-summary {
          margin-top: 18px;
          padding: 16px;
          border-radius: var(--radius-md);
          background: var(--purple-tint);
          border: 1.5px solid var(--purple-mid);
          color: var(--purple-dark);
          font-weight: 700;
          display: none;
        }

        .capsula-bd-root .apa-list {
          padding-left: 24px;
          list-style-type: decimal;
        }

        .capsula-bd-root .apa-list li {
          margin-bottom: 12px;
          padding-left: 16px;
          text-indent: -16px;
          font-size: 0.94rem;
          color: var(--text-main);
        }
      </style>
    `,
    html: `
      <div class="capsula-bd-root" id="capsula-bd-contenedor">
        <header class="hero-card">
          <div class="hero-banner">
            <span class="category-pill">DATOS, SISTEMAS DE INFORMACIÓN E INTELIGENCIA ARTIFICIAL</span>
            <span class="time-badge">🕒 10 min</span>
          </div>
          <div class="hero-body">
            <h1>Bases de Datos Relacionales: Claves, Integridad y Normalización</h1>
            <p class="hero-lead">
              Aprende a estructurar tablas sin redundancias mediante llaves primarias y foráneas, mantener la integridad referencial y aplicar los principios básicos de normalización.
            </p>
            <div class="hero-divider"></div>
            <div class="hero-meta">
              <span>Nivel: <strong>Avanzado</strong></span>
              <span>Formato: <span class="format-purple">Cápsula Interactiva</span></span>
            </div>
            <button type="button" class="btn-primary" id="btn-iniciar-bd">
              Ver Cápsula / Iniciar
            </button>
          </div>
        </header>

        <main id="contenido-bd">
          <section class="section-card">
            <h2>1. Modelo Relacional e Integridad de Datos</h2>
            <p>
              Una <strong>base de datos relacional</strong> organiza los datos en entidades representadas como tablas (filas o registros y columnas o atributos) vinculadas mediante claves para reducir redundancias y evitar anomalías al insertar, actualizar o eliminar información.
            </p>

            <div class="grid-3">
              <div class="info-box">
                <h3>Llave Primaria (PK)</h3>
                <p>Atributo o conjunto de atributos que identifica de forma única a cada registro dentro de una tabla y no admite valores nulos.</p>
              </div>
              <div class="info-box">
                <h3>Llave Foránea (FK)</h3>
                <p>Columna que referencia la llave primaria de otra tabla para establecer relaciones y exigir <strong>integridad referencial</strong>.</p>
              </div>
              <div class="info-box">
                <h3>Normalización (1FN–3FN)</h3>
                <p>Proceso de organizar columnas y tablas para que cada dato viva en el lugar correcto y dependa únicamente de su clave.</p>
              </div>
            </div>
          </section>

          <section class="section-card">
            <h2>2. Inspector Interactivo de Relaciones y Consulta SQL</h2>
            <p>Selecciona un cliente para resaltar su registro y los pedidos relacionados mediante <code>id_cliente</code>:</p>

            <div class="chip-group" id="chips-bd">
              <button type="button" class="chip-btn" data-cliente="C01">Cliente C01 (Ana López)</button>
              <button type="button" class="chip-btn" data-cliente="C02">Cliente C02 (Carlos Ruiz)</button>
              <button type="button" class="chip-btn active" data-cliente="">Mostrar todos</button>
            </div>

            <div class="tables-grid">
              <table class="db-table">
                <caption>CLIENTES</caption>
                <thead>
                  <tr>
                    <th>id_cliente <span class="badge-pk">PK</span></th>
                    <th>nombre</th>
                    <th>ciudad</th>
                  </tr>
                </thead>
                <tbody>
                  <tr id="bd-row-C01">
                    <td>C01</td>
                    <td>Ana López</td>
                    <td>CDMX</td>
                  </tr>
                  <tr id="bd-row-C02">
                    <td>C02</td>
                    <td>Carlos Ruiz</td>
                    <td>Puebla</td>
                  </tr>
                </tbody>
              </table>

              <table class="db-table">
                <caption>PEDIDOS</caption>
                <thead>
                  <tr>
                    <th>id_pedido <span class="badge-pk">PK</span></th>
                    <th>id_cliente <span class="badge-fk">FK</span></th>
                    <th>total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="bd-pedido-C01">
                    <td>P-101</td>
                    <td>C01</td>
                    <td>$450.00</td>
                  </tr>
                  <tr class="bd-pedido-C02">
                    <td>P-102</td>
                    <td>C02</td>
                    <td>$820.00</td>
                  </tr>
                  <tr class="bd-pedido-C01">
                    <td>P-103</td>
                    <td>C01</td>
                    <td>$190.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="sql-box" id="sql-preview">
              SELECT c.nombre, p.id_pedido, p.total<br />
              FROM CLIENTES c<br />
              JOIN PEDIDOS p ON c.id_cliente = p.id_cliente;
            </div>
          </section>

          <section class="section-card">
            <h2>3. Actividad Práctica: Clasifica Conceptos de Bases de Datos</h2>
            <p>
              Arrastra cada elemento hacia su categoría. <em>(En móvil o teclado: haz clic en la tarjeta y luego en la zona destino).</em>
            </p>

            <div class="drag-bank" id="drag-bank-bd" data-zone="banco">
              <div class="drag-item" draggable="true" data-id="b1" data-target="claves">Identificador único no nulo (PK)</div>
              <div class="drag-item" draggable="true" data-id="b2" data-target="claves">Referencia a otra tabla (FK)</div>
              <div class="drag-item" draggable="true" data-id="b3" data-target="normalizacion">Valores atómicos por celda (1FN)</div>
              <div class="drag-item" draggable="true" data-id="b4" data-target="normalizacion">Eliminar dependencias transitivas (3FN)</div>
              <div class="drag-item" draggable="true" data-id="b5" data-target="anomalias">Repetir dirección del cliente en cada venta</div>
              <div class="drag-item" draggable="true" data-id="b6" data-target="anomalias">Perder datos al borrar el único pedido</div>
            </div>

            <div class="drop-zones">
              <div class="drop-zone" data-zone="claves">
                <span class="drop-zone-title">Claves e Integridad</span>
              </div>
              <div class="drop-zone" data-zone="normalizacion">
                <span class="drop-zone-title">Buenas Prácticas de Normalización</span>
              </div>
              <div class="drop-zone" data-zone="anomalias">
                <span class="drop-zone-title">Redundancia y Anomalías</span>
              </div>
            </div>

            <div class="action-row">
              <button type="button" class="btn-secondary" id="btn-verificar-arrastre-bd">Comprobar clasificación</button>
              <button type="button" class="btn-outline" id="btn-reiniciar-arrastre-bd">Reiniciar actividad</button>
            </div>
            <div id="fb-arrastre-bd" class="feedback-box"></div>
          </section>

          <section class="section-card">
            <h2>4. Evaluación Formativa (3 Formatos de Pregunta)</h2>

            <div class="quiz-block">
              <p><strong>Pregunta 1 (Opción múltiple):</strong> ¿Qué protege la integridad referencial en una llave foránea?</p>
              <label class="option-label">
                <input type="radio" name="bd_q1" value="a" />
                <span>A) Que el valor de la llave foránea exista en la tabla referenciada (o sea válido según la regla).</span>
              </label>
              <label class="option-label">
                <input type="radio" name="bd_q1" value="b" />
                <span>B) Que todas las columnas de texto tengan la misma longitud en bytes.</span>
              </label>
              <label class="option-label">
                <input type="radio" name="bd_q1" value="c" />
                <span>C) Que no sea necesario usar índices en consultas grandes.</span>
              </label>
              <div id="fb-bd-q1" class="feedback-box"></div>
            </div>

            <div class="quiz-block">
              <p><strong>Pregunta 2 (Selección):</strong> Guardar varios teléfonos separados por comas dentro de una misma celda viola principalmente:</p>
              <select id="bd_q2" class="select-input">
                <option value="">-- Selecciona una opción --</option>
                <option value="1fn">La Primera Forma Normal (atomicidad)</option>
                <option value="join">La cláusula ORDER BY</option>
                <option value="pk">La definición de tipo entero</option>
              </select>
              <div id="fb-bd-q2" class="feedback-box"></div>
            </div>

            <div class="quiz-block">
              <p><strong>Pregunta 3 (Completar):</strong> Escribe las siglas en inglés de la llave que identifica únicamente cada fila de una tabla: <em>___</em>.</p>
              <input type="text" id="bd_q3" class="text-input" placeholder="Escribe PK..." />
              <div id="fb-bd-q3" class="feedback-box"></div>
            </div>

            <div class="action-row">
              <button type="button" class="btn-secondary" id="btn-calificar-bd">Evaluar respuestas</button>
            </div>
            <div id="resumen-bd" class="score-summary"></div>
          </section>

          <section class="section-card">
            <h2>5. Referencias (APA 7.ª edición)</h2>
            <ol class="apa-list">
              <li>Connolly, T., &amp; Begg, C. (2015). <em>Database systems: A practical approach to design, implementation, and management</em> (6.ª ed.). Pearson.</li>
              <li>Date, C. J. (2019). <em>Database design and relational theory: Normal forms and all that jazz</em> (2.ª ed.). Apress.</li>
              <li>Elmasri, R., &amp; Navathe, S. B. (2016). <em>Fundamentals of database systems</em> (7.ª ed.). Pearson.</li>
            </ol>
          </section>
        </main>
      </div>
    `,
    init: function () {
      const root = document.getElementById("capsula-bd-contenedor");
      if (!root) return;

      const btnIniciar = root.querySelector("#btn-iniciar-bd");
      const contenido = root.querySelector("#contenido-bd");
      if (btnIniciar && contenido) {
        btnIniciar.onclick = () => {
          contenido.scrollIntoView({ behavior: "smooth" });
        };
      }

      root.querySelectorAll("#chips-bd .chip-btn").forEach((btn) => {
        btn.onclick = () => {
          root.querySelectorAll("#chips-bd .chip-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          const id = btn.dataset.cliente || null;
          root.querySelectorAll(".db-table tbody tr").forEach((tr) => tr.classList.remove("highlight-row"));
          const sqlEl = root.querySelector("#sql-preview");
          if (!sqlEl) return;

          if (!id) {
            sqlEl.innerHTML = `SELECT c.nombre, p.id_pedido, p.total<br />FROM CLIENTES c<br />JOIN PEDIDOS p ON c.id_cliente = p.id_cliente;`;
            return;
          }

          const row = root.querySelector("#bd-row-" + id);
          if (row) row.classList.add("highlight-row");
          root.querySelectorAll(".bd-pedido-" + id).forEach((tr) => tr.classList.add("highlight-row"));

          sqlEl.innerHTML = `SELECT c.nombre, p.id_pedido, p.total<br />FROM CLIENTES c<br />JOIN PEDIDOS p ON c.id_cliente = p.id_cliente<br />WHERE c.id_cliente = '${id}';`;
        };
      });

      let draggedBD = null;
      let selectedBD = null;
      const bank = root.querySelector("#drag-bank-bd");
      const zones = root.querySelectorAll(".drop-zone");

      function moverBD(el, destino) {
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
          draggedBD = item;
          ev.dataTransfer.setData("text/plain", item.dataset.id || "");
        };
        item.onclick = (ev) => {
          ev.stopPropagation();
          if (selectedBD === item) {
            item.classList.remove("selected");
            selectedBD = null;
            return;
          }
          root.querySelectorAll(".drag-item").forEach((i) => i.classList.remove("selected"));
          item.classList.add("selected");
          selectedBD = item;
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
          if (!draggedBD) return;
          moverBD(draggedBD, container.dataset.zone);
          draggedBD = null;
        };
        container.onclick = () => {
          if (!selectedBD) return;
          moverBD(selectedBD, container.dataset.zone);
          selectedBD.classList.remove("selected");
          selectedBD = null;
        };
      });

      const btnVerificar = root.querySelector("#btn-verificar-arrastre-bd");
      if (btnVerificar) {
        btnVerificar.onclick = () => {
          const items = root.querySelectorAll("#drag-bank-bd .drag-item, .drop-zone .drag-item");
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

          const fb = root.querySelector("#fb-arrastre-bd");
          if (!fb) return;

          if (colocados < items.length) {
            fb.className = "feedback-box bad";
            fb.textContent = `Has colocado ${colocados} de ${items.length} elementos. Ubícalos todos para comprobar.`;
            return;
          }

          if (aciertos === items.length) {
            fb.className = "feedback-box ok";
            fb.textContent = `¡Excelente! Clasificaste correctamente los ${aciertos} conceptos.`;
          } else {
            fb.className = "feedback-box bad";
            fb.textContent = `Obtuviste ${aciertos} de ${items.length} aciertos. Revisa claves, formas normales y anomalías de redundancia.`;
          }
        };
      }

      const btnReiniciar = root.querySelector("#btn-reiniciar-arrastre-bd");
      if (btnReiniciar) {
        btnReiniciar.onclick = () => {
          root.querySelectorAll(".drop-zone .drag-item").forEach((item) => {
            item.classList.remove("selected");
            if (bank) bank.appendChild(item);
          });
          selectedBD = null;
          const fb = root.querySelector("#fb-arrastre-bd");
          if (fb) {
            fb.className = "feedback-box";
            fb.textContent = "";
          }
        };
      }

      const btnCalificar = root.querySelector("#btn-calificar-bd");
      if (btnCalificar) {
        btnCalificar.onclick = () => {
          let puntos = 0;

          const q1 = root.querySelector('input[name="bd_q1"]:checked');
          const fb1 = root.querySelector("#fb-bd-q1");
          if (fb1) {
            if (q1 && q1.value === "a") {
              puntos++;
              fb1.className = "feedback-box ok";
              fb1.textContent = "Correcto: la integridad referencial asegura coherencia entre llaves foráneas y primarias.";
            } else {
              fb1.className = "feedback-box bad";
              fb1.textContent = "Incorrecto: la integridad referencial mantiene válidas las referencias entre tablas.";
            }
          }

          const q2El = root.querySelector("#bd_q2");
          const fb2 = root.querySelector("#fb-bd-q2");
          if (q2El && fb2) {
            if (q2El.value === "1fn") {
              puntos++;
              fb2.className = "feedback-box ok";
              fb2.textContent = "Correcto: la 1FN exige valores atómicos (indivisibles) por celda.";
            } else {
              fb2.className = "feedback-box bad";
              fb2.textContent = "Incorrecto: aglomerar múltiples valores en una celda rompe la 1FN.";
            }
          }

          const q3El = root.querySelector("#bd_q3");
          const fb3 = root.querySelector("#fb-bd-q3");
          if (q3El && fb3) {
            const q3Val = q3El.value.trim().toUpperCase();
            if (q3Val === "PK") {
              puntos++;
              fb3.className = "feedback-box ok";
              fb3.textContent = "Correcto: PK (Primary Key).";
            } else {
              fb3.className = "feedback-box bad";
              fb3.textContent = "Incorrecto: las siglas correspondientes son PK.";
            }
          }

          const res = root.querySelector("#resumen-bd");
          if (res) {
            res.style.display = "block";
            res.textContent = `Puntaje de la cápsula: ${puntos} / 3.`;
          }
        };
      }
    }
  }
];