// --- Sección final especial ---
function setupFinalSection() {
  // Botones para mostrar menú modal con datos
  // ...botones eliminados, solo queda el resto de la sección final...

  // Modal único para mostrar menú con datos
  let modalDiv = document.getElementById('final-modal');
  if (!modalDiv) {
    modalDiv = document.createElement('div');
    modalDiv.id = 'final-modal';
    modalDiv.className = 'final-modal';
    modalDiv.style.display = 'none';
    modalDiv.innerHTML = `<div class='final-modal-content' id='final-modal-content'></div>`;
    document.body.appendChild(modalDiv);
  }
  function showModal(html) {
    const content = document.getElementById('final-modal-content');
    if (content) {
      content.innerHTML = `<span class='final-modal-close' id='final-modal-close'>&times;</span>` + html;
      modalDiv.style.display = 'flex';
      document.getElementById('final-modal-close').onclick = () => { modalDiv.style.display = 'none'; };
    }
    modalDiv.onclick = function (e) {
      if (e.target === modalDiv) modalDiv.style.display = 'none';
    };
  }

  // Datos para mostrar en el menú modal
  const cosas = [
    'Tu risa que alegra mis días',
    'La forma en que me miras',
    'Tus abrazos que me hacen sentir en casa',
    'Tu creatividad y tus sueños',
    'La ternura con la que cuidas de los demás',
    'Tus mensajes inesperados',
    'Tu paciencia y comprensión',
    'La pasión con la que vives',
    'Tus ocurrencias y bromas',
    'El amor que me das cada día'
  ];
  const canciones = [
    'Sunsetz',
    'Falling in Love',
    'Heavenly',
    'Sweet',
    'Can I Call You Tonight?',
    'Niña Bonita',
    'Abrazado a ti',
    'Es Que Yo Te Quiero A Ti',
    'Amor'
  ];
  const elijoHtml = `<h3>Te elijo hoy, mañana y siempre</h3><p>No importa el día, la distancia o el momento. Siempre te elegiré, porque eres mi persona favorita y mi mayor sueño hecho realidad. 💖</p>`;

  // Eventos de los botones para mostrar menú modal
  setTimeout(() => {
    const btnCosas = document.getElementById('btn-cosas');
    const btnCanciones = document.getElementById('btn-canciones');
    const btnElijo = document.getElementById('btn-elijo');
    if (btnCosas) btnCosas.onclick = () => showModal(`<h3>10 cosas que amo de ti</h3><ul>${cosas.map(c => `<li>${c}</li>`).join('')}</ul>`);
    if (btnCanciones) btnCanciones.onclick = () => showModal(`<h3>Nuestras canciones favoritas</h3><ul>${canciones.map(c => `<li>${c}</li>`).join('')}</ul>`);
    if (btnElijo) btnElijo.onclick = () => showModal(elijoHtml);
  }, 100);
  const mensaje = `Tú, mi principio favorito y mi eterno sueño 🐾💖\n\nMi niña, cada palabra de esta carta nace desde lo más sincero de mi corazón.\n\nMe acuerdo de esos primeros mensajes, de cuando hablábamos de cosas simples, y poco a poco te volviste lo más especial de mis días.\nContigo aprendí que el amor no solo se dice, se demuestra, se cuida, se siente hasta cuando estamos en silencio.\n\nTu risa, tus palabras, incluso tus silencios me abrazan como ningún otro abrazo en el mundo podría.\nCada juego que compartimos, cada llamada, cada mensaje tuyo incluso los días que no hablamos tanto todo lo guardo aquí en mi corazón.\nQuiero seguir descubriéndote cada día, soñarte más fuerte, acompañarte en cada meta y recordarte todos los días lo mucho que vales.\nGracias por existir en mi mundo, por dejarme ser parte del tuyo y por hacer que cada día contigo sea el mejor capítulo de mi vida. 🐶💕`;
  const msgEl = document.getElementById('final-message');
  if (!msgEl) return;
  // Animación de letra por letra
  let i = 0;
  msgEl.textContent = '';
  function reveal() {
    if (i < mensaje.length) {
      if (mensaje[i] === '\n') {
        msgEl.innerHTML += '<br>';
      } else {
        msgEl.innerHTML += mensaje[i];
      }
      i++;
      setTimeout(reveal, 32);
    }
  }
  reveal();


  // Audio
  const audioBtn = document.getElementById('final-audio-btn');
  const audioEl = document.getElementById('final-audio');
  if (audioBtn && audioEl) {
    audioBtn.onclick = function () {
      audioEl.currentTime = 0;
      audioEl.play();
      lanzarConfetti();
    };
  }

  // Confetti
  function lanzarConfetti() {
    const confettiEl = document.getElementById('final-confetti');
    if (!confettiEl) return;
    confettiEl.innerHTML = '';
    for (let j = 0; j < 40; j++) {
      const div = document.createElement('div');
      div.className = 'confetti';
      div.style.position = 'absolute';
      div.style.left = Math.random() * 100 + '%';
      div.style.top = '-30px';
      div.style.fontSize = (1.2 + Math.random() * 1.8) + 'em';
      div.style.opacity = 0.85;
      div.textContent = ['💖', '💕', '✨', '🫶', '🎉', '🌸'][Math.floor(Math.random() * 6)];
      confettiEl.appendChild(div);
      setTimeout(() => {
        div.style.transition = 'top 1.8s cubic-bezier(.2,.8,.2,1), opacity 0.8s';
        div.style.top = (60 + Math.random() * 30) + 'vh';
        div.style.opacity = 0.1;
      }, 50 + Math.random() * 400);
      setTimeout(() => { div.remove(); }, 2200);
    }
  }
}
// --- Galería de fotos romántica ---
function loadGallery() {
  const galleryData = [
    { src: 'imagenes/recuerdos/foto1.jpg', note: 'Mi niñita hermosa me gustas mucho, mucho, mucho pero muuuuuucho', date: 'No existe fecha limite que no te deje de amar' },
    { src: 'imagenes/recuerdos/foto2.jpeg', note: 'Version Muñequita Bonita de mi niña, me gusta un monton 💝', date: '2025-05-21' },
    { src: 'imagenes/recuerdos/foto3.jpeg', note: 'Me encanto mucho el pintado del dibujo mi niña', date: '2025-04-30' },
    { src: 'imagenes/recuerdos/foto4.jpeg', note: 'El pintado del osito y lo demas es ultra hermosooo', date: '2025-04-30' },
    { src: 'imagenes/recuerdos/foto5.jpeg', note: 'Esta es una de mis favoritas porque representa un momento especial con tu dedido mi niña y la mano del bebé', date: '2025-04-03' },
    { src: 'imagenes/recuerdos/foto6.png', note: 'Dos dibujos bonitos hecho por los que amo mucho', date: '2025-01-10' },
    { src: 'imagenes/recuerdos/foto7.png', note: 'Amoo un monton el dibujo del gato hecho por nosotros dos mi niña', date: '2025-01-10' },
    { src: 'imagenes/recuerdos/foto8.png', note: 'Falto el 0 me recuerdo de esa vez, pero aun asi me encanta mucho', date: '2025-01-10' },
    { src: 'imagenes/recuerdos/foto9.png', note: 'Un dibujo muy especial que hicimos juntos que no quedo terminado pero me encanta como nada en el mundo', date: '2025-01-10' },
    { src: 'imagenes/recuerdos/foto10.webp', note: 'Un recuerdo muy bonito con la skin de mi niña de ratita', date: 'Siempre quedara en mi memoria' },
    { src: 'imagenes/recuerdos/foto11.png', note: 'El mejor recuerdo hermoso que tengo guardado de los dos, esa vez mi niña llevabas una skin muy bonita', date: '2025-01-04' },
    { src: 'imagenes/recuerdos/foto12.webp', note: 'Bellos momentos que pasamos y compartimos al jugar jueguitos de dos, los amo mucho', date: 'No hay fecha para esto porque estan en mi alma' },
    { src: 'imagenes/recuerdos/foto13.png', note: 'Me encanta mucho y ame demasiado haber compartido avatar iguales con mi niñita', date: 'Aprecio un monton estos bellos recuerdos' },
    { src: 'imagenes/recuerdos/foto14.png', note: 'Una fotito muy hermosa con un lindo paisaje con mi niña', date: '2025-02-06' },
    { src: 'imagenes/recuerdos/foto15.png', note: 'Esta es la imagen que mas quiero mucho porque significa tanto para mi', date: '2025-02-06' },

    // Agrega aquí todas las imágenes que quieras de la carpeta recuerdos
  ];
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  grid.innerHTML = '';
  galleryData.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.innerHTML = `
      <img src="${item.src}" alt="Recuerdo ${idx + 1}" loading="lazy" />
      <div class="gallery-note">${item.note}<br><span style='font-size:0.85em;color:#b97a8a;'>${item.date}</span></div>
    `;
    card.addEventListener('click', () => openGalleryModal(item));
    grid.appendChild(card);
  });

  // Modal
  const modal = document.getElementById('gallery-modal');
  const modalImg = document.getElementById('gallery-modal-img');
  const modalNote = document.getElementById('gallery-modal-note');
  const modalClose = document.getElementById('gallery-modal-close');
  function openGalleryModal(item) {
    modalImg.src = item.src;
    modalNote.innerHTML = `<b>${item.note}</b><br><span style='font-size:0.95em;color:#b97a8a;'>${item.date}</span>`;
    modal.style.display = 'flex';
  }
  if (modalClose) {
    modalClose.onclick = () => { modal.style.display = 'none'; };
  }
  modal.onclick = function (e) {
    if (e.target === modal) modal.style.display = 'none';
  };
}
async function loadSection(section) {
  try {
    const res = await fetch(`sections/${section}.html`);
    if (!res.ok) throw new Error('No se pudo cargar la sección');

    const data = await res.text();
    document.querySelector(".content").innerHTML = data;

    // Cargar CSS específico por sección
    let cssFile = null;
    if (section === 'chat') {
      cssFile = 'styles/chat.css';
      setupChat();
    } else if (section === 'historia') {
      cssFile = 'styles/historia.css';
    } else if (section === 'galeria') {
      cssFile = 'styles/galeria.css';
    } else if (section === 'sopa') {
      cssFile = 'styles/sopa.css';
    } else if (section === 'final') {
      cssFile = 'styles/final.css';
    }
    loadCSS(cssFile);

    // Ocultar el menú en móvil después de seleccionar
    const sidebar = document.querySelector("#dashboard .sidebar");
    if (window.innerWidth <= 768 && sidebar.classList.contains("active")) {
      sidebar.classList.remove("active");
    }

  } catch (error) {
    document.querySelector(".content").innerHTML = "<p>Error al cargar la sección 😢</p>";
    console.error(error);
  }
}

function loadCSS(filename) {
  const existingLink = document.getElementById('dynamic-css');
  if (existingLink) existingLink.remove();

  if (filename) {
    const link = document.createElement('link');
    link.id = 'dynamic-css';
    link.rel = 'stylesheet';
    link.href = filename;
    document.head.appendChild(link);
  }
}

function toggleSidebar() {
  document.querySelector("#dashboard .sidebar").classList.toggle("active");
}

function setupChat() {
  const chatBox = document.getElementById("chat-box");
  // Asegura que el panel de preguntas esté oculto al cargar
  const questionPanel = document.getElementById("question-panel");
  if (questionPanel && !questionPanel.classList.contains("hidden")) {
    questionPanel.classList.add("hidden");
  }

  const frasesBonitas = [
    "Eres mi lugar favorito en el mundo 🌍",
    "Tu sonrisa es mi energía diaria ☀️",
    "Contigo todo tiene sentido 💖",
    "Eres el pensamiento bonito que nunca quiero dejar de tener 💭",
    "Tu voz me calma incluso en los días más difíciles 🎶",
    "Cuando pienso en amor, pienso en ti 💘",
    "Eres la persona que quiero cuidar por siempre 🛡️",
    "Tus abrazos son mi hogar 🏡",
    "Cada segundo contigo vale más que mil tesoros 💎",
    "Eres arte, ternura y magia en una sola persona 🧚‍♀️",
    "Si el amor tuviera forma, tendría tu rostro 💕",
    "Eres mi historia favorita 📖",
    "Mi mejor decisión fue encontrarte 🥹",
    "Tú me haces querer ser mejor cada día 🌱",
    "Me haces sentir amado solo con existir 💓",
    "Siempre que sonríes, mi mundo mejora ✨",
    "Tu risa es la melodía más bonita 🎵",
    "Estar contigo es estar en paz ☁️",
    "Eres el regalo más hermoso que me ha dado la vida 🎁",
    "No hay nadie como tú, y eso me hace tan feliz 😍",
    "Mi corazón te eligió desde el primer momento ❤️",
    "Tus ojos son mi lugar seguro 🌟",
    "Nada se compara con tu ternura 🐇",
    "Te pienso incluso cuando no quiero 🫣",
    "Mi alma te reconoce como su hogar 🫶",
    "Tú eres mi persona favorita, sin duda alguna 🌈",
    "Gracias por existir, simplemente gracias 🌹",
    "Eres el sol que ilumina mis días grises ☀️",
    "Nunca dejes de ser tú, porque así te amo 🌷",
    "Quiero envejecer contigo y seguir diciéndote te amo 👵👴",
    // Agrega más si quieres...
  ];

  window.sendMessage = function (userText) {
    appendMessage(userText, "user");

    const responses = {
      "¿Qué piensas de mí?": [
        "Que eres la persona más especial que he conocido",
        "Que tienes una luz única que me inspira cada día",
        "Que tu forma de ser me hace sentir afortunado",
        "Que eres mi razón de sonreír incluso en días difíciles"
      ],
      "¿Cuál fue tu momento favorito conmigo?": [
        "La primera vez que nos reímos juntos",
        "Cuando jugamos juntos",
        "Cada vez que te hago reír",
        "El día que me dijiste te quiero"
      ],
      "Dime algo bonito": [
        "Eres mi persona favorita en el mundo",
        "Tu sonrisa ilumina mi día",
        "No imagino mi vida sin ti",
        "Cada día contigo es un regalo"
      ],
      "¿Qué te hace sonreír de mí?": [
        "Tu risa contagiosa",
        "Tus ocurrencias y bromas",
        "La ternura con la que me miras",
        "La forma en que me dices 'te amo'"
      ],
      "¿Por qué me amas?": [
        "Porque cada parte de ti me hace sentir en casa como si finalmente hubiera llegado a donde pertenezco",
        "Porque tu forma de hablar, de escribir, de hacerme sentir me llena el alma de una manera que no puedo explicar",
        "Porque no hay día que no piense en ti y en lo afortunado que soy de haberte conocido",
        "Porque eres mi paz en los días difíciles y mi alegría en los buenos"
      ],
      "¿Qué fue lo primero que te gustó de mí?": [
        "Tu sinceridad y tu forma de ser fue como una melodía que no quise dejar de escuchar",
        "Lo dulce que fuiste desde el primer momento incluso sin conocerme mucho.",
        "La forma en la que me hiciste sentir cómodo como si te conociera de toda la vida",
        "Tus ojos, tus labios, tu carita, tu cabello porque en ellos sentí algo diferente algo verdadero, mi niña muy especial que amo mucho"
      ],
      "¿Qué harías si estuviéramos juntos ahora?": [
        "Te abrazaría tan fuerte que el tiempo se detendría solo para nosotros",
        "Te besaría la frente y te diría lo mucho que te amo sin necesidad de palabras",
        "Me acostaría a tu lado y simplemente te escucharía hablar mientras te miro",
        "Te tomaría de la mano y saldríamos a caminar sin rumbo solo tú y yo"
      ],
      "¿Qué sientes cuando piensas en mí?": [
        "Un calorcito en el pecho como si llevara tu amor latiendo dentro de mí",
        "Alegría, tranquilidad y a veces una locura bonita que me hace sonreír solo o más cuando jugamos juntos",
        "Que todo en mi vida tiene más sentido si tú estás presente",
        "Una mezcla entre emoción, ternura y el deseo de protegerte siempre"
      ],
      "¿Alguna vez te he hecho falta?": [
        "Sí, incluso cuando hablamos todos los días a veces siento que no es suficiente",
        "Siempre, hasta cuando sonrío deseo que estés ahí para compartirlo conmigo",
        "Cuando no estás siento un vacío raro que solo tú puedes llenar",
        "Cada día sin ti se siente como un capítulo incompleto"
      ],
      "¿Qué frase resume lo que siento por ti?": [
        "Eres mi lugar favorito incluso cuando el mundo se cae",
        "Te amo de una manera tan realque incluso lo imposible parece fácil contigo",
        "Contigo no necesito nada más porque tú eres todo",
        "Eres mi historia favorita la que quiero seguir escribiendo toda la vida"
      ]
    };

    let responseText = "No tengo una respuesta para eso, pero sé que te amo 💞";
    if (responses[userText]) {
      const arr = responses[userText];
      if (Array.isArray(arr)) {
        responseText = arr[Math.floor(Math.random() * arr.length)];
      } else {
        responseText = arr;
      }
    }
    appendMessage(responseText, "bot");
  };

  window.sendRandomMessage = function () {
    const frase = frasesBonitas[Math.floor(Math.random() * frasesBonitas.length)];
    appendMessage(frase, "bot");
  };

  window.toggleQuestions = function () {
    document.getElementById("question-panel").classList.toggle("hidden");
  };

  function appendMessage(text, sender) {
    const msg = document.createElement("div");
    msg.className = `message ${sender}`;
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
}

function toggleSidebar() {
  document.querySelector("#dashboard .sidebar").classList.toggle("active");
}

// Emojis flotantes mágicos ✨
const emojis = ["💖", "✨", "🌸", "🫶", "🎀", "🌈"];
function createFloatingEmoji() {
  const emoji = document.createElement("div");
  emoji.className = "emoji";
  emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  emoji.style.left = Math.random() * 100 + "vw";
  emoji.style.animationDuration = (3 + Math.random() * 2) + "s";
  document.getElementById("emoji-container").appendChild(emoji);

  setTimeout(() => emoji.remove(), 5000);
}

// Generar emojis cada 500ms
setInterval(createFloatingEmoji, 500);

// Emojis de fondo decorativos en la página principal
const emojisBg = ["🌸", "✨", "💕", "💖", "🦋"];

function renderEmojiBg() {
  const emojiBg = document.querySelector('.emoji-bg');
  if (!emojiBg) return;
  emojiBg.innerHTML = '';
  const positions = [
    { top: '10%', left: '15%' },
    { top: '25%', left: '70%' },
    { top: '60%', left: '20%' },
    { top: '75%', left: '80%' },
    { top: '50%', left: '50%' },
    { top: '80%', left: '35%' },
    { top: '35%', left: '85%' },
    { top: '15%', left: '60%' },
  ];
  positions.forEach((pos, i) => {
    const span = document.createElement('span');
    span.textContent = emojisBg[i % emojisBg.length];
    span.style.top = pos.top;
    span.style.left = pos.left;
    span.style.animationDelay = (i * 0.7) + 's';
    emojiBg.appendChild(span);
  });
}

function generateEmojiBg() {
  const emojiBg = document.querySelector('.emoji-bg');
  if (!emojiBg) return;
  emojiBg.innerHTML = '';
  const emojis = ["🌸", "✨", "💕", "💖", "🦋"];
  const count = window.innerWidth < 600 ? 8 : 16;
  for (let i = 0; i < count; i++) {
    const span = document.createElement('span');
    span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    span.style.top = Math.random() * 90 + '%';
    span.style.left = Math.random() * 90 + '%';
    span.style.fontSize = (1.2 + Math.random() * 2.2) + 'em';
    span.style.opacity = (0.05 + Math.random() * 0.1).toFixed(2);
    span.style.animationDelay = (Math.random() * 6) + 's';
    emojiBg.appendChild(span);
  }
}

function ensureEmojiBg() {
  let emojiBg = document.querySelector('.emoji-bg');
  const content = document.querySelector('#dashboard .content');
  if (!content) return;
  if (!emojiBg) {
    emojiBg = document.createElement('div');
    emojiBg.className = 'emoji-bg';
    content.insertBefore(emojiBg, content.firstChild);
  }
  // Asegura que el div esté siempre como primer hijo
  if (content.firstChild !== emojiBg) {
    content.insertBefore(emojiBg, content.firstChild);
  }
  generateEmojiBg();
}

window.addEventListener('resize', generateEmojiBg);

// Llama cada vez que se carga una sección
const origLoadSection = window.loadSection;
window.loadSection = async function (section) {
  await origLoadSection(section);
  ensureEmojiBg();
  // Inicializar sopa de letras si es la sección
  if (section === 'sopa') {
    setTimeout(() => {
      setupSopaDeLetras();
    }, 30);
  }
  // Reposicionar eventos de la línea de tiempo si existe la sección historia
  if (section === 'historia') {
    setTimeout(() => {
      positionTimelineEvents();
      revealTimelineEvents();
    }, 50);
  }
  // Inicializar galería si es la sección
  if (section === 'galeria') {
    setTimeout(() => {
      if (typeof loadGallery === 'function') loadGallery();
    }, 30);
  }
  // Inicializar sección final si es la sección
  if (section === 'final') {
    setTimeout(() => {
      if (typeof setupFinalSection === 'function') setupFinalSection();
    }, 30);
  }
  // --- Sopa de Letras ---
  function setupSopaDeLetras() {
    // Refuerzo: los botones de recompensa solo ejecutan su acción, nunca muestran la ventana de ganadora ni alteran el contador
    window.playReward = function (num) {
      if (num === 1) {
        const audio = document.getElementById('audio1');
        if (audio) {
          audio.currentTime = 0;
          audio.play();
        }
      } else if (num === 2) {
        document.getElementById('sopa-message').textContent = 'Te amo más que a nada en este mundo, mi niña hermosa 💖';
      } else if (num === 3) {
        const audio = document.getElementById('audio3');
        if (audio) {
          audio.currentTime = 0;
          audio.play();
        }
      }
    };
    const boardEl = document.getElementById('sopa-board');
    const wordsList = document.getElementById('sopa-words-list');
    const rewardEl = document.getElementById('sopa-reward');
    const winsEl = document.getElementById('sopa-wins');
    const congratsEl = document.getElementById('sopa-congrats');
    if (!boardEl || !wordsList || !winsEl) return;

    // Persistencia de victorias
    let wins = parseInt(localStorage.getItem('sopaWins') || '0', 10);
    if (isNaN(wins) || wins < 0 || wins > 3) {
      wins = 0;
      localStorage.setItem('sopaWins', wins);
    }
    function updateWins() {
      if (wins > 3) wins = 3;
      if (wins < 0) wins = 0;
      winsEl.textContent = `${wins}/3 Ganadas`;
    }
    updateWins();

    // 15 palabras románticas relacionadas a tu novia
    const allWords = [
      { word: 'BONITA', emoji: '🌸' },
      { word: 'REINA', emoji: '👑' },
      { word: 'TESORO', emoji: '💎' },
      { word: 'PRINCESA', emoji: '👸' },
      { word: 'VIDA', emoji: '💖' },
      { word: 'CIELO', emoji: '☁️' },
      { word: 'AMORCITO', emoji: '❤️' },
      { word: 'LUCERITO', emoji: '✨' },
      { word: 'TERNURA', emoji: '🫶' },
      { word: 'MILAGRO', emoji: '🌟' }
    ];
    // Selecciona 5 palabras aleatorias para la ronda
    function getRandomWords() {
      const shuffled = allWords.slice().sort(() => Math.random() - 0.5);
      return shuffled.slice(0, 5);
    }
    const words = getRandomWords();
    // Renderiza la lista de palabras
    wordsList.innerHTML = '';
    words.forEach(({ word, emoji }) => {
      const li = document.createElement('li');
      li.textContent = word + ' ' + emoji;
      wordsList.appendChild(li);
    });
    const rows = 10, cols = 12;
    let board = Array.from({ length: rows }, () => Array(cols).fill(''));

    // Coloca palabras horizontal/vertical/diagonal
    function placeWord(word, row, col, dx, dy) {
      for (let i = 0; i < word.length; i++) {
        if (
          row < 0 || row >= rows ||
          col < 0 || col >= cols ||
          (board[row][col] && board[row][col] !== word[i])
        ) return false;
        row += dx;
        col += dy;
      }
      row -= dx * word.length;
      col -= dy * word.length;
      for (let i = 0; i < word.length; i++) {
        board[row][col] = word[i];
        row += dx;
        col += dy;
      }
      return true;
    }

    // Coloca todas las palabras
    words.forEach(({ word }) => {
      let placed = false, tries = 0;
      while (!placed && tries < 100) {
        const row = Math.floor(Math.random() * rows);
        const col = Math.floor(Math.random() * cols);
        const dirs = [[1, 0], [0, 1], [1, 1], [-1, 1]];
        const [dx, dy] = dirs[Math.floor(Math.random() * dirs.length)];
        placed = placeWord(word, row, col, dx, dy);
        tries++;
      }
    });

    // Rellena el resto con letras aleatorias
    const letras = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (!board[r][c]) board[r][c] = letras[Math.floor(Math.random() * letras.length)];
      }
    }

    // Renderiza el tablero
    boardEl.innerHTML = '';
    board.forEach((row, r) => {
      const rowEl = document.createElement('div');
      rowEl.className = 'sopa-row';
      row.forEach((cell, c) => {
        const cellEl = document.createElement('div');
        cellEl.className = 'sopa-cell';
        cellEl.textContent = cell;
        cellEl.dataset.row = r;
        cellEl.dataset.col = c;
        rowEl.appendChild(cellEl);
      });
      boardEl.appendChild(rowEl);
    });

    // Selección de palabras
    let selecting = false, selectedCells = [], foundWords = [];
    boardEl.addEventListener('mousedown', e => {
      if (!e.target.classList.contains('sopa-cell')) return;
      selecting = true;
      selectedCells = [e.target];
      e.target.classList.add('sopa-selected');
    });
    boardEl.addEventListener('mouseover', e => {
      if (!selecting || !e.target.classList.contains('sopa-cell')) return;
      if (!selectedCells.includes(e.target)) {
        selectedCells.push(e.target);
        e.target.classList.add('sopa-selected');
      }
    });
    document.addEventListener('mouseup', () => {
      if (!selecting || selectedCells.length === 0) return;
      const palabra = selectedCells.map(c => c.textContent).join('');
      const palabraInv = selectedCells.map(c => c.textContent).reverse().join('');
      let found = false;
      words.forEach(({ word }, idx) => {
        if ((palabra === word || palabraInv === word) && !foundWords.includes(word)) {
          selectedCells.forEach(c => c.classList.add('sopa-found'));
          foundWords.push(word);
          // Marca la palabra en la lista
          const li = Array.from(wordsList.children)[idx];
          if (li) li.classList.add('sopa-word-found');
          found = true;
        }
      });
      selectedCells.forEach(c => c.classList.remove('sopa-selected'));
      selectedCells = [];
      selecting = false;
      // Solo cuenta victoria y muestra recompensa si se acaban de encontrar todas las palabras
      if (found && foundWords.length === words.length) {
        rewardEl.style.display = '';
        if (wins < 3) {
          wins++;
          localStorage.setItem('sopaWins', wins);
          updateWins();
        }
        if (wins === 3) {
          setTimeout(() => {
            congratsEl.style.display = '';
          }, 600);
        } else {
          // Reiniciar sopa para la siguiente ronda
          setTimeout(() => {
            setupSopaDeLetras();
          }, 1200);
        }
      }
    });

    // Recompensas
    window.playReward = function (num) {
      // Pausar todos los audios de recompensa
      ['audio1', 'audio2', 'audio3'].forEach(id => {
        const a = document.getElementById(id);
        if (a) { a.pause(); a.currentTime = 0; }
      });
      // Reproducir solo el seleccionado
      if (num === 1) {
        document.getElementById('audio1').play();
      } else if (num === 2) {
        document.getElementById('audio2').play();
      } else if (num === 3) {
        document.getElementById('audio3').play();
      }
    };

    // Cerrar pantalla de felicitación y reiniciar
    window.closeCongrats = function () {
      congratsEl.style.display = 'none';
      // Si llegó a 3, reinicia progreso
      if (wins >= 3) {
        wins = 0;
        localStorage.setItem('sopaWins', wins);
        updateWins();
      }
      // Reiniciar sopa
      setupSopaDeLetras();
    };

    // Botón para escuchar el audio especial
    window.playSpecialAudio = function () {
      if (specialAudio) {
        specialAudio.currentTime = 0;
        specialAudio.play();
      }
    };
  }

  function revealTimelineEvents() {
    document.querySelectorAll('.timeline-event').forEach(event => {
      const rect = event.getBoundingClientRect();
      if (rect.top < window.innerHeight - 40) {
        event.classList.add('visible');
      }
    });
  }

  function positionTimelineEvents() {
    const events = document.querySelectorAll('.timeline-event');
    const timeline = document.querySelector('.romantic-timeline');
    const line = document.querySelector('.timeline-line');
    if (!events.length || !timeline || !line) return;
    const timelineWidth = line.offsetWidth;
    const leftStart = line.offsetLeft;
    const topLine = line.offsetTop;
    const eventCount = events.length;
    events.forEach((event, i) => {
      const percent = i / (eventCount - 1);
      const left = leftStart + percent * timelineWidth;
      event.style.left = `calc(${percent * 100}% + ${leftStart}px)`;
      event.style.top = `${topLine - 60}px`;
    });
  }
  window.addEventListener('resize', positionTimelineEvents);
  window.addEventListener('DOMContentLoaded', positionTimelineEvents);
  window.addEventListener('load', positionTimelineEvents);

  function scrollTimeline(direction) {
    const timeline = document.querySelector('.romantic-timeline');
    if (!timeline) return;
    timeline.scrollBy({
      left: direction === 'right' ? 300 : -300,
      behavior: 'smooth'
    });
  }

  //# sourceMappingURL=index.min.js.map
  // <-- cierre de archivo -->
}