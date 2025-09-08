// Contatos iniciais
let contatos = [
  {
    id: "1",
    nome: "Jonathan Kunde II",
    foto: "https://avatars.githubusercontent.com/u/74006476",
    cidade: "North Valerie",
    telefone: "908-872-1957 x8871"
  },
  {
    id: "2",
    nome: "Susie Bradtke PhD",
    foto: "https://avatars.githubusercontent.com/u/18484875",
    cidade: "San Angelo",
    telefone: "795-958-8903"
  },
  {
    id: "3",
    nome: "Melvin Pouros",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/46.jpg",
    cidade: "Doral",
    telefone: "(405) 248-1078 x2596"
  },
  {
    id: "4",
    nome: "Francisco Harvey",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/62.jpg",
    cidade: "Canton",
    telefone: "1-351-869-6205 x298"
  },
  {
    id: "5",
    nome: "Hope Bayer III",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/10.jpg",
    cidade: "Fort Lauryside",
    telefone: "784.228.0664 x7554"
  },
  {
    id: "6",
    nome: "Chester Beier",
    foto: "https://avatars.githubusercontent.com/u/43668998",
    cidade: "Simonisfurt",
    telefone: "734.615.0461 x4175"
  },
  {
    id: "7",
    nome: "Ellis Marvin Sr.",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/98.jpg",
    cidade: "Veronaview",
    telefone: "448.543.0619 x69559"
  },
  {
    id: "8",
    nome: "Eric Dicki",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/99.jpg",
    cidade: "Fort Nikki",
    telefone: "280.248.9824 x227"
  },
  {
    id: "9",
    nome: "Danny Walsh MD",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/64.jpg",
    cidade: "South Magdalenboro",
    telefone: "501-205-8463 x99119"
  },
  {
    id: "10",
    nome: "Ross Pfeffer",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/15.jpg",
    cidade: "Albany",
    telefone: "1-483-788-7216 x54233"
  },
  {
    id: "11",
    nome: "Scott Bruen",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/21.jpg",
    cidade: "East Murphyside",
    telefone: "348-436-6815"
  },
  {
    id: "12",
    nome: "Nettie Bechtelar",
    foto: "https://avatars.githubusercontent.com/u/47976948",
    cidade: "Tayastad",
    telefone: "276-791-1892 x115"
  },
  {
    id: "13",
    nome: "Carole Dickinson",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/48.jpg",
    cidade: "East Marquise",
    telefone: "788-654-8660 x71050"
  },
  {
    id: "14",
    nome: "Rosemarie Mann",
    foto: "https://avatars.githubusercontent.com/u/61773493",
    cidade: "Cleveland Heights",
    telefone: "1-450-391-5865 x065"
  },
  {
    id: "15",
    nome: "Ronnie Quigley",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/18.jpg",
    cidade: "East Cornell",
    telefone: "918-601-8327"
  },
  {
    id: "16",
    nome: "James Ebert",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/51.jpg",
    cidade: "El Cajon",
    telefone: "292-692-5408 x691"
  },
  {
    id: "17",
    nome: "Amanda Fahey",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/33.jpg",
    cidade: "Lakewood",
    telefone: "501-123-4567"
  },
  {
    id: "18",
    nome: "Brian Connelly",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/34.jpg",
    cidade: "Springfield",
    telefone: "415-987-6543"
  },
  {
    id: "19",
    nome: "Carla Hartmann",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/female/512/35.jpg",
    cidade: "Riverside",
    telefone: "310-555-7890"
  },
  {
    id: "20",
    nome: "David McKenzie",
    foto: "https://cdn.jsdelivr.net/gh/faker-js/assets-person-portrait/male/512/36.jpg",
    cidade: "Greenville",
    telefone: "212-555-3456"
  }
];

// Seleção do container
const container = document.getElementById('cards-container');

// Função para renderizar contatos
function renderContatos() {
  container.innerHTML = '';
  contatos.forEach(c => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${c.foto}" alt="${c.nome}">
      <h3>${c.nome}</h3>
      <p><strong>Cidade:</strong> ${c.cidade}</p>
      <p><strong>Telefone:</strong> ${c.telefone}</p>
    `;
    container.appendChild(card);
  });
}

renderContatos();

// Formulário
const form = document.getElementById('form-contato');
form.addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const cidade = document.getElementById('cidade').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const foto = document.getElementById('foto').value.trim() || 'https://via.placeholder.com/80';

  const novoContato = {
    id: (contatos.length + 1).toString(),
    nome,
    cidade,
    telefone,
    foto
  };

  contatos.push(novoContato);
  renderContatos();
  form.reset();
});
