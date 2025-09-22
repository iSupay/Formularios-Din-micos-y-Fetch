// Productos dinámicos con almacenamiento local
const form = document.getElementById('productForm');
const grid = document.getElementById('productsGrid');
const clearBtn = document.getElementById('clearBtn');

let products = JSON.parse(localStorage.getItem('products_v1') || '[]');

function renderProducts(){
  grid.innerHTML = '';
  if(!products.length){
    grid.innerHTML = `<div class="card"><p class="meta">No hay productos. Agrega alguno.</p></div>`;
    return;
  }
  products.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      ${p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy">` : ''}
      <h3>${p.name}</h3>
      <div class="meta">Categoría: ${p.category || '—'} • Precio: $${Number(p.price).toFixed(2)}</div>
      <div style="margin-top:auto;display:flex;gap:8px;">
        <button data-idx="${idx}" class="edit">Editar</button>
        <button data-idx="${idx}" class="del">Eliminar</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function save(){
  localStorage.setItem('products_v1', JSON.stringify(products));
  renderProducts();
}

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const price = document.getElementById('price').value;
  const image = document.getElementById('image').value.trim();
  const category = document.getElementById('category').value.trim();

  products.unshift({name, price, image, category});
  save();
  form.reset();
});

grid.addEventListener('click', (e)=>{
  const idx = e.target.dataset.idx;
  if(e.target.classList.contains('del')){
    products.splice(idx,1);
    save();
  }
  if(e.target.classList.contains('edit')){
    const p = products[idx];
    document.getElementById('name').value = p.name;
    document.getElementById('price').value = p.price;
    document.getElementById('image').value = p.image;
    document.getElementById('category').value = p.category;
    // remover original
    products.splice(idx,1);
    save();
    window.scrollTo({top:0, behavior:'smooth'});
  }
});

clearBtn.addEventListener('click', ()=>{
  if(confirm('Borrar todos los productos guardados?')) {
    products = [];
    save();
  }
});

renderProducts();
