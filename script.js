const resultsGrid = document.getElementById('resultsGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

document.addEventListener('DOMContentLoaded', () => {
  carregarPersonagensIniciais();
});

searchBtn.addEventListener('click', buscarPersonagens);

searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') buscarPersonagens();
});

async function carregarPersonagensIniciais() {
  try {
    const response = await fetch('https://rickandmortyapi.com/api/character');
    const data = await response.json();
    exibirCards(data.results);
  } catch (error) {
    resultsGrid.innerHTML = '<p class="status-msg">Erro ao carregar dados. Tente novamente mais tarde.</p>';
  }
}

async function buscarPersonagens() {
  const query = searchInput.value.trim();
  if (!query) return;

  resultsGrid.innerHTML = '<p class="status-msg">Buscando no multiverso...</p>';

  try {
    const response = await fetch(`https://rickandmortyapi.com/api/character/?name=${encodeURIComponent(query)}`);
    
    if (!response.ok) {
      resultsGrid.innerHTML = '<p class="status-msg">Nenhum personagem encontrado nessa dimensão.</p>';
      return;
    }

    const data = await response.json();
    exibirCards(data.results);
  } catch (error) {
    resultsGrid.innerHTML = '<p class="status-msg">Erro na busca. Tente novamente.</p>';
  }
}

function exibirCards(list) {
  resultsGrid.innerHTML = '';
  
  list.forEach(char => {
    const statusClass = 
      char.status === 'Alive' ? 'status-alive' :
      char.status === 'Dead' ? 'status-dead' : 'status-unknown';

    const statusPt = 
      char.status === 'Alive' ? 'Vivo' :
      char.status === 'Dead' ? 'Morto' : 'Desconhecido';

    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${char.image}" alt="${char.name}" loading="lazy">
      <div class="card-content">
        <h2 class="card-title">${char.name}</h2>
        <p class="card-info">Espécie: <strong>${char.species}</strong></p>
        <p class="card-info">Status: <span class="status-badge ${statusClass}">${statusPt}</span></p>
      </div>
    `;
    resultsGrid.appendChild(card);
  });
}