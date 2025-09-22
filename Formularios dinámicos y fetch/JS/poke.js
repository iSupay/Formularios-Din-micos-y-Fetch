const pokeGrid = document.getElementById('pokeGrid');
const loadBtn = document.getElementById('loadBtn');
const limitInput = document.getElementById('limit');

async function fetchPokemon(limit = 12) {
  pokeGrid.innerHTML = ''; // limpiar grid
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
  const data = await res.json();

  for (const pokemon of data.results) {
    const pokeRes = await fetch(pokemon.url);
    const pokeData = await pokeRes.json();

    const card = document.createElement('div');
    card.classList.add('card');

    const imgUrl = pokeData.sprites.other['official-artwork'].front_default;

    card.innerHTML = `
      <img src="${imgUrl}" alt="${pokeData.name}">
      <h3>${pokeData.name}</h3>
      <p class="meta">Tipo: ${pokeData.types.map(t => t.type.name).join(', ')}</p>
      <button class="copy-btn" data-url="${imgUrl}">Copiar imagen</button>
    `;

    pokeGrid.appendChild(card);
  }

  // agregar funcionalidad a los botones
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const url = btn.dataset.url;
      navigator.clipboard.writeText(url)
        .then(() => alert('URL copiada al portapapeles'))
        .catch(err => console.error('Error al copiar:', err));
    });
  });
}

loadBtn.addEventListener('click', () => {
  fetchPokemon(limitInput.value);
});

// Cargar Pokémon al iniciar
fetchPokemon();
