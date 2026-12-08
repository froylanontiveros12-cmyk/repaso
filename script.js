// Datos de ejemplo de la aplicación educativa
const educationalData = {
  matematicas: {
    name: "Matemáticas",
    icon: "🔢",
    topics: [
      {
        title: "Álgebra Básica",
        bullets: [
          "Variables, constantes y expresiones algebraicas",
          "Ecuaciones lineales de primer grado",
          "Propiedades conmutativa, asociativa y distributiva",
          "Resolución de problemas cotidianos mediante ecuaciones"
        ],
        links: [
          { text: "Khan Academy - Álgebra", url: "https://es.khanacademy.org/math/algebra" },
          { text: "Wikipedia - Álgebra elemental", url: "https://es.wikipedia.org/wiki/%C3%81lgebra_elemental" }
        ]
      },
      {
        title: "Geometría",
        bullets: [
          "Figuras planas: perímetro y área",
          "Teorema de Pitágoras",
          "Ángulos y sus clasificaciones",
          "Cuerpos geométricos básicos (prismas, cilindros, conos)"
        ],
        links: [
          { text: "Khan Academy - Geometría", url: "https://es.khanacademy.org/math/geometry" },
          { text: "GeoGebra", url: "https://www.geogebra.org/" }
        ]
      },
      {
        title: "Fracciones y Decimales",
        bullets: [
          "Fracciones equivalentes y simplificación",
          "Suma, resta, multiplicación y división de fracciones",
          "Conversión entre fracciones y decimales",
          "Porcentajes y su aplicación"
        ],
        links: [
          { text: "Khan Academy - Fracciones", url: "https://es.khanacademy.org/math/arithmetic/fraction-arithmetic" }
        ]
      }
    ]
  },
  ciencias: {
    name: "Ciencias Naturales",
    icon: "🔬",
    topics: [
      {
        title: "El Sistema Solar",
        bullets: [
          "El Sol y los ocho planetas",
          "Movimiento de rotación y traslación",
          "Lunas, asteroides y cometas",
          "Importancia de la Tierra en el sistema solar"
        ],
        links: [
          { text: "NASA Space Place (español)", url: "https://spaceplace.nasa.gov/sp/" },
          { text: "Wikipedia - Sistema Solar", url: "https://es.wikipedia.org/wiki/Sistema_solar" }
        ]
      },
      {
        title: "La Célula",
        bullets: [
          "Partes principales de la célula animal y vegetal",
          "Núcleo, mitocondrias y cloroplastos",
          "Diferencias entre células procariotas y eucariotas",
          "Función de la membrana celular"
        ],
        links: [
          { text: "Khan Academy - Célula", url: "https://es.khanacademy.org/science/biology/structure-of-a-cell" }
        ]
      },
      {
        title: "Estados de la Materia",
        bullets: [
          "Sólido, líquido y gaseoso",
          "Cambios de estado: fusión, evaporación, condensación",
          "Propiedades de cada estado",
          "Ejemplos cotidianos"
        ],
        links: [
          { text: "Wikipedia - Estados de agregación", url: "https://es.wikipedia.org/wiki/Estado_de_agregaci%C3%B3n_de_la_materia" }
        ]
      }
    ]
  },
  historia: {
    name: "Historia",
    icon: "🏛️",
    topics: [
      {
        title: "Civilizaciones Antiguas",
        bullets: [
          "Mesopotamia y el nacimiento de la escritura",
          "Antiguo Egipto: faraones y pirámides",
          "Grecia clásica: democracia y filosofía",
          "Imperio Romano y su legado"
        ],
        links: [
          { text: "Wikipedia - Historia antigua", url: "https://es.wikipedia.org/wiki/Historia_antigua" },
          { text: "BBC Bitesize (inglés)", url: "https://www.bbc.co.uk/bitesize/topics/zxn3r82" }
        ]
      },
      {
        title: "Edad Media",
        bullets: [
          "Caída del Imperio Romano",
          "Feudalismo y sociedad medieval",
          "Cruzadas y comercio",
          "Aportes culturales de la Edad Media"
        ],
        links: [
          { text: "Wikipedia - Edad Media", url: "https://es.wikipedia.org/wiki/Edad_Media" }
        ]
      }
    ]
  },
  lengua: {
    name: "Lengua y Literatura",
    icon: "📖",
    topics: [
      {
        title: "Gramática Básica",
        bullets: [
          "Sustantivos, adjetivos y verbos",
          "Sujeto y predicado",
          "Concordancia nominal y verbal",
          "Uso correcto de la coma y el punto"
        ],
        links: [
          { text: "RAE - Diccionario", url: "https://dle.rae.es/" },
          { text: "Fundéu", url: "https://www.fundeu.es/" }
        ]
      },
      {
        title: "Géneros Literarios",
        bullets: [
          "Narrativa: cuento y novela",
          "Lírica: poesía",
          "Dramático: teatro",
          "Características principales de cada género"
        ],
        links: [
          { text: "Wikipedia - Géneros literarios", url: "https://es.wikipedia.org/wiki/G%C3%A9nero_literario" }
        ]
      }
    ]
  }
};

// Elementos del DOM
const subjectsNav = document.getElementById("subjectsNav");
const contentArea = document.getElementById("contentArea");
const searchInput = document.getElementById("searchInput");

let currentSubject = null;

// Inicializar la aplicación
function init() {
  renderSubjects();
  searchInput.addEventListener("input", handleSearch);
}

// Renderizar botones de materias
function renderSubjects() {
  subjectsNav.innerHTML = "";
  
  // Botón "Todos"
  const allBtn = document.createElement("button");
  allBtn.className = "subject-btn";
  allBtn.textContent = "📋 Todos los temas";
  allBtn.onclick = () => showAllTopics();
  subjectsNav.appendChild(allBtn);

  Object.keys(educationalData).forEach(key => {
    const subject = educationalData[key];
    const btn = document.createElement("button");
    btn.className = "subject-btn";
    btn.textContent = `${subject.icon} ${subject.name}`;
    btn.onclick = () => showSubject(key);
    subjectsNav.appendChild(btn);
  });
}

// Mostrar una materia específica
function showSubject(subjectKey) {
  currentSubject = subjectKey;
  const subject = educationalData[subjectKey];
  
  // Actualizar botones activos
  document.querySelectorAll(".subject-btn").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  renderTopics(subject.topics, subject.name);
}

// Mostrar todos los temas
function showAllTopics() {
  currentSubject = null;
  document.querySelectorAll(".subject-btn").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  const allTopics = [];
  Object.values(educationalData).forEach(subject => {
    subject.topics.forEach(topic => {
      allTopics.push({ ...topic, subjectName: subject.name });
    });
  });

  renderTopics(allTopics, "Todos los temas");
}

// Renderizar lista de temas
function renderTopics(topics, title) {
  if (topics.length === 0) {
    contentArea.innerHTML = `<div class="no-results"><h2>No se encontraron temas</h2><p>Prueba con otras palabras clave.</p></div>`;
    return;
  }

  let html = `<h2 style="margin-bottom: 1.5rem; color: #1e293b;">${title}</h2>`;
  
  topics.forEach(topic => {
    const subjectLabel = topic.subjectName ? `<small style="color:#64748b; display:block; margin-bottom:0.5rem;">${topic.subjectName}</small>` : "";
    html += `
      <article class="topic-card">
        ${subjectLabel}
        <h3>${topic.title}</h3>
        <ul>
          ${topic.bullets.map(bullet => `<li>${bullet}</li>`).join("")}
        </ul>
        <div class="links">
          ${topic.links.map(link => `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.text} ↗</a>`).join("")}
        </div>
      </article>
    `;
  });

  contentArea.innerHTML = html;
}

// Manejar búsqueda
function handleSearch(e) {
  const query = e.target.value.toLowerCase().trim();
  
  if (query === "") {
    if (currentSubject) {
      showSubject(currentSubject);
    } else {
      contentArea.innerHTML = `
        <div class="welcome">
          <h2>Bienvenido a RepasoEdu</h2>
          <p>Selecciona una materia o usa el buscador para encontrar temas de repaso con puntos clave y enlaces para profundizar.</p>
        </div>
      `;
    }
    return;
  }

  const results = [];
  Object.values(educationalData).forEach(subject => {
    subject.topics.forEach(topic => {
      const searchableText = (topic.title + " " + topic.bullets.join(" ")).toLowerCase();
      if (searchableText.includes(query)) {
        results.push({ ...topic, subjectName: subject.name });
      }
    });
  });

  renderTopics(results, `Resultados para "${e.target.value}"`);
}

// Iniciar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", init);
