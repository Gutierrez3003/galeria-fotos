// Banco de dados de fotos
const fotos = [
    { id: 1, src: 'https://picsum.photos/400/300?random=1', categoria: 'natureza', favorita: false },
    { id: 2, src: 'https://picsum.photos/400/300?random=2', categoria: 'cidade', favorita: false },
    { id: 3, src: 'https://picsum.photos/400/300?random=3', categoria: 'pessoas', favorita: false },
    { id: 4, src: 'https://picsum.photos/400/300?random=4', categoria: 'natureza', favorita: false },
    { id: 5, src: 'https://picsum.photos/400/300?random=5', categoria: 'cidade', favorita: false },
    { id: 6, src: 'https://picsum.photos/400/300?random=6', categoria: 'pessoas', favorita: false },
    { id: 7, src: 'https://picsum.photos/400/300?random=7', categoria: 'natureza', favorita: false },
    { id: 8, src: 'https://picsum.photos/400/300?random=8', categoria: 'cidade', favorita: false },
    { id: 9, src: 'https://picsum.photos/400/300?random=9', categoria: 'pessoas', favorita: false },
    { id: 10, src: 'https://picsum.photos/400/300?random=10', categoria: 'natureza', favorita: false },
    { id: 11, src: 'https://picsum.photos/400/300?random=11', categoria: 'cidade', favorita: false },
    { id: 12, src: 'https://picsum.photos/400/300?random=12', categoria: 'pessoas', favorita: false }
];

let fotosMostradas = 0;
let filtroAtual = 'todas';
let fotoAtualModal = 0;
let todasFotos = [...fotos];

// Carregar favoritos do localStorage
function carregarFavoritos() {
    const favoritos = JSON.parse(localStorage.getItem('favoritosGaleria')) || [];
    fotos.forEach(foto => {
        foto.favorita = favoritos.includes(foto.id);
    });
}

carregarFavoritos();
renderizarFotos();

// Renderizar fotos no grid
function renderizarFotos() {
    const grid = document.getElementById('gridFotos');
    const fotosFiltradas = filtrarFotosArray();
    
    const fotosHTML = fotosFiltradas.slice(0, fotosMostradas).map((foto, index) => `
        <div class="foto-item ${foto.favorita ? 'favorita' : ''}" 
             onclick="abrirModal(${fotosFiltradas.indexOf(foto)})">
            <img src="${foto.src}" alt="Foto ${foto.id}">
            <span class="categoria">${foto.categoria}</span>
        </div>
    `).join('');
    
    grid.innerHTML = fotosHTML;
    
    // Animação de entrada
    document.querySelectorAll('.foto-item').forEach((item, i) => {
        setTimeout(() => item.style.animationDelay = `${i * 0.1}s`, 10);
    });
    
    atualizarStats();
}

// Filtrar fotos
function filtrarFotosArray() {
    if (filtroAtual === 'todas') return todasFotos;
    return todasFotos.filter(foto => foto.categoria === filtroAtual);
}

function filtrarFotos(categoria) {
    filtroAtual = categoria;
    document.querySelectorAll('.filtro').forEach(btn => {
        btn.classList.toggle('ativo', btn.textContent === categoria);
    });
    fotosMostradas = 0;
    renderizarFotos();
}

// Carregar mais fotos
function carregarMais() {
    fotosMostradas += 4;
    renderizarFotos();
}

// Modal
function abrirModal(index) {
    const fotosFiltradas = filtrarFotosArray();
    fotoAtualModal = index;
    document.getElementById('imgModal').src = fotosFiltradas[index].src;
    atualizarInfoModal(index, fotosFiltradas.length);
    atualizarFavoritoModal(fotosFiltradas[index]);
    document.getElementById('modal').style.display = 'block';
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}

function fotoProxima() {
    const fotosFiltradas = filtrarFotosArray();
    fotoAtualModal = (fotoAtualModal + 1) % fotosFiltradas.length;
    abrirModal(fotoAtualModal);
}

function fotoAnterior() {
    const fotosFiltradas = filtrarFotosArray();
    fotoAtualModal = (fotoAtualModal - 1 + fotosFiltradas.length) % fotosFiltradas.length;
    abrirModal(fotoAtualModal);
}

function atualizarInfoModal(index, total) {
    document.getElementById('infoModal').textContent = `${index + 1} / ${total}`;
}

function toggleFavorito(id) {
    const foto = fotos.find(f => f.id === id);
    foto.favorita = !foto.favorita;
    
    // Salvar no localStorage
    const favoritos = fotos.filter(f => f.favorita).map(f => f.id);
    localStorage.setItem('favoritosGaleria', JSON.stringify(favoritos));
    
    renderizarFotos();
    if (document.getElementById('modal').style.display === 'block') {
        atualizarFavoritoModal(foto);
    }
}

function atualizarFavoritoModal(foto) {
    const btn = document.getElementById('btnFavorito');
    btn.textContent = foto.favorita ? '💚 Remover Favorito' : '❤️ Adicionar aos Favoritos';
    btn.classList.toggle('ativo', foto.favorita);
    btn.onclick = () => toggleFavorito(foto.id);
}

// Stats
function atualizarStats() {
    document.getElementById('totalFotos').textContent = todasFotos.length;
    document.getElementById('favoritos').textContent = fotos.filter(f => f.favorita).length;
}

// Fechar modal clicando fora
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        fecharModal();
    }
}

// Teclas para navegação
document.addEventListener('keydown', function(e) {
    if (document.getElementById('modal').style.display === 'block') {
        if (e.key === 'ArrowRight') fotoProxima();
        if (e.key === 'ArrowLeft') fotoAnterior();
        if (e.key === 'Escape') fecharModal();
    }
});