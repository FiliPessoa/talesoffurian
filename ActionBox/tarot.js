

class Tarot{
    constructor({ text, onComplete }) {
        this.text = text;
        this.onComplete = onComplete;
        this.element = null;
    }
    createElement() {
        this.element = document.createElement("div");
        this.element.classList.add("MesaTarot");

      criarMenu(this.element);

        
        this.actionListener = new KeyPressListener("Enter", () => {
           this.actionListener.unbind();
           this.done();
        })
      }
    done() {
        this.element.remove();
        this.onComplete();

    

    }
 

    init(container) {
        this.createElement();
        container.appendChild(this.element)
       
    }
}
//rgb(67, 153, 80);


const VERSO_CARTA = "/image/tarot/0.jpg";

let baralho =[]
let cartasViradas = false;

const layouts = {
  1: [{ x: 275, y: 120 }],
  2: [{ x: 200, y: 120 }, { x: 350, y: 120 }],
  3: [
    { x: 275, y: 110 },
    { x: 150, y: 160 },
    { x: 400, y: 160 }
  ],
  4: [
    { x: 150, y: 80 },
    { x: 350, y: 80 },
    { x: 150, y: 220 },
    { x: 350, y: 220 }
  ],
  5: [
    { x: 275, y: 140 },
    { x: 150, y: 165 },
    { x: 400, y: 165 },
    { x: 275, y: 255 },
    { x: 275, y: 25 },
  ],
  6: [
    { x: 150, y: 80 },
    { x: 275, y: 80 },
    { x: 400, y: 80 },
    { x: 150, y: 220 },
    { x: 275, y: 220 },
    { x: 400, y: 220 }
  ],
  7: [
    { x: 275, y: 140 },
    { x: 150, y: 65 },
    { x: 275, y: 25 },
    { x: 400, y: 65 },
    { x: 150, y: 215 },
    { x: 400, y: 215 },
    { x: 275, y: 255 }
  ]
};

const ordensVirada = {
  1: [0],

  2: [0, 1], // esquerda → direita

  3: [0, 1, 2], // centro → lados

  4: [0, 1, 2, 3], // linha normal

  5: [0 ,1, 2, 3, 4,], // centro primeiro

  6: [0, 1, 2, 3, 4, 5],

  7: [0, 1, 2, 3, 4, 5, 6] // do centro pra fora
};

const ordensDistribuicao = {
  1: [0],

  2: [0, 1], // esquerda → direita

  3: [0, 1, 2], // centro → lados

  4: [0, 1, 2, 3], // linha normal

  5: [0, 1, 2, 3, 4,], // centro primeiro

  6: [0, 1, 2, 3, 4, 5],

  7: [0, 1, 2, 3, 4, 5, 6] // do centro pra fora
};

let cartasNaMesa = [];

function distribuirCartas(qtd) {
  const mesa = document.querySelector(".MesaTarot");
  mesa.innerHTML = "";

  const pano = document.createElement("div");
pano.classList.add("pano");

// tamanho menor que a mesa (você pode ajustar depois)
pano.style.width = "500px";
pano.style.height = "300px";

// centralizar dentro da mesa
pano.style.position = "absolute";
pano.style.left = "50%";
pano.style.top = "50%";
pano.style.transform = "translate(-50%, -50%)";

mesa.appendChild(pano);

  const posicoes = layouts[qtd];
  const sorteadas = sortearCartas(qtd);
    cartasViradas = false;
  layoutAtual = qtd;

  cartasNaMesa = [];

  const origem = { x: 280, y: 300 };

 const ordem = ordensDistribuicao[qtd] || sorteadas.map((_, i) => i);

ordem.forEach((posIndex, i) => {
  const carta = sorteadas[posIndex];

  const el = document.createElement("div");
  el.classList.add("carta");

  // faces
  const verso = document.createElement("div");
  verso.classList.add("face");
  verso.style.backgroundImage = "url('/image/tarot/0.jpg')";

  const frente = document.createElement("div");
  frente.classList.add("face", "frente");
  frente.style.backgroundImage = `url(/image/tarot/${carta + 1}.jpg)`;

  el.appendChild(verso);
  el.appendChild(frente);

  // começa na pilha
  el.style.left = origem.x + "px";
  el.style.top = origem.y + "px";

  mesa.appendChild(el);

  cartasNaMesa[posIndex] = el; // 🔥 mantém posição lógica correta

  // animação
  setTimeout(() => {
    el.style.left = posicoes[posIndex].x + "px";
    el.style.top = posicoes[posIndex].y + "px";
  }, i * 300);
});

  criarBotaoControle();
}

function voltarParaMenu() {
  const mesa = document.querySelector(".MesaTarot");

  mesa.innerHTML = ""; // limpa tudo

  cartasNaMesa = []; // limpa estado

  criarMenu(mesa); // recria seleção
}

function criarBotaoControle() {
  const mesa = document.querySelector(".MesaTarot");

  const botao = document.createElement("button");
  botao.classList.add("botao-controle");
  botao.textContent = "Virar Cartas";

  botao.style.position = "absolute";
  botao.style.bottom = "0px";
  botao.style.left = "50%";
  botao.style.transform = "translateX(-50%)";

  botao.onclick = () => {
    if (!cartasViradas) {
      virarCartas(botao);
    } else {
      voltarParaMenu();
    }
  };

  mesa.appendChild(botao);
}

function virarCartas(botao) {
  const ordem = ordensVirada[layoutAtual] || 
                cartasNaMesa.map((_, i) => i);

  ordem.forEach((indice, i) => {
    setTimeout(() => {
      cartasNaMesa[indice].classList.add("virada");
    }, i * 300);
  });

  cartasViradas = true;

  // 🔥 muda o botão
  botao.textContent = "Voltar";
}

function voltarParaMenu() {
  const mesa = document.querySelector(".MesaTarot");

  mesa.innerHTML = "";
  cartasNaMesa = [];
  cartasViradas = false;

  criarMenu(mesa);
}

function getFrenteCarta(index) {
  return `/image/tarot/${index + 1}.jpg`; // 1–78
}


function criarMenu(container) {
  for (let i = 1; i <= 7; i++) {
    const btn = document.createElement("button");
    btn.textContent = `${i} cartas`;

    btn.onclick = () => distribuirCartas(i);

    container.appendChild(btn);
  }
}

function sortearCartas(qtd) {
  let baralho = Array.from({ length: 78 }, (_, i) => i);

  for (let i = baralho.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [baralho[i], baralho[j]] = [baralho[j], baralho[i]];
  }

  return baralho.slice(0, qtd);
}

function resetarCartas() {
  const mesa = document.querySelector(".MesaTarot");

  // anima sumindo (opcional, mas bonito)
  cartasNaMesa.forEach((el) => {
    el.style.transform = "scale(0.5)";
    el.style.opacity = "0";
  });

  setTimeout(() => {
    // sorteia de novo e redistribui
    distribuirCartas(layoutAtual);
  }, 300);
}