// Dados de cada aba
const animalData = {
    mamiferos: [
      { nome: "Narval", img: "https://media.istockphoto.com/id/2166801275/pt/foto/narwhal-male-whales.webp?a=1&b=1&s=612x612&w=0&k=20&c=Xr2UqxQNlO0-WVKf8Ob9QiahWhWTIY6ApMNNVbvZbZg=", curiosidade: "É conhecido como o 'unicórnio do mar'." },
      { nome: "Aye-Aye", img: "https://media.istockphoto.com/id/520705505/pt/foto/ai-ai-nocturnos-l%C3%A9mur-de-madag%C3%A1scar.webp?a=1&b=1&s=612x612&w=0&k=20&c=EdzUf1DVBw9ZuknEsPQlJthRaWo7Kd5cWEBKGVUYOCo=", curiosidade: "Usa seu dedo longo para caçar insetos." }
    ],
    aves: [
      { nome: "Pássaro-lira", img: "https://media.istockphoto.com/id/1400892176/pt/foto/superb-lyrebird.jpg?s=612x612&w=0&k=20&c=18ak_hd3nuLDlwjZxSbYPf4TrsbcjCdVCNu1ekGU1rw=", curiosidade: "Imita sons da natureza e objetos humanos." },
      { nome: "Ave-do-paraíso", img: "https://media.istockphoto.com/id/2187107999/pt/foto/front-view-clip-of-a-male-victorias-riflebirds-mating-display.jpg?s=612x612&w=0&k=20&c=gxO32PRS59tHj2SmWQFFtogEYAjEKO4E2VYV-S1zKKM=", curiosidade: "Tem danças elaboradas para conquistar parceiras." }
    ],
    repteis: [
      { nome: "Dragão Barbudo", img: "https://images.unsplash.com/photo-1647338747478-22ee36e6c59c?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", curiosidade: "Infla a barba para se intimidar." },
      { nome: "Tartaruga de Cabeça de Cobra", img: "https://media.istockphoto.com/id/1964059772/pt/foto/turtle-close-up.jpg?s=612x612&w=0&k=20&c=fAdalSgWhx03R9VFWpLeecO13fXC0iz91HvDBk9Hr3A=", curiosidade: "Tem um pescoço muito longo e flexível." }
    ],
    peixes: [
      { nome: "Peixe-murciélago", img: "https://media.istockphoto.com/id/507727575/pt/foto/africana-moony-aqu%C3%A1rio-peixes-de-%C3%A1gua-salgada.jpg?s=612x612&w=0&k=20&c=xESsT4CU3Nb-aqWeA-TMsFH7w7M8nxT1wWSbwFeOFH4=", curiosidade: "Anda pelo fundo do mar com suas nadadeiras." },
      { 
        nome: "Peixe-gota", 
        img: "img/peixe-gota.jpg", 
        curiosidade: "Tem aparência gelatinosa fora da água." 
      }
          ],
    insetos: [
      { nome: "Bicho-pau", img: "https://media.istockphoto.com/id/1364409627/pt/foto/mulu-borneo.jpg?s=612x612&w=0&k=20&c=8IgWKWbYdVDc9Z48416i6X5ZWUCJuKf3zTxVm6_Nbl4=", curiosidade: "Se camufla como galho." },
      { nome: "Besouro Atlas", img: "https://i.pinimg.com/736x/b0/be/7e/b0be7ebc5b8f422a68d0045853890ac2.jpg", curiosidade: "Um dos maiores besouros do mundo." }
    ]
  };
  
// Cria cards com tooltips
function createCards(aba) {
  const container = document.getElementById(aba);
  container.innerHTML = '';
  animalData[aba].forEach(animal => {
    const card = document.createElement('div');
    card.className = 'card animal-card';
    card.innerHTML = `
      <img src="${animal.img}" class="card-img-top" alt="${animal.nome}">
      <div class="card-body">
        <h5 class="card-title">${animal.nome}</h5>
        <p class="card-text" data-bs-toggle="tooltip" title="${animal.curiosidade}">Passe o mouse para saber mais!</p>
      </div>
    `;
    container.appendChild(card);
  });
  const tooltipTriggerList = [].slice.call(container.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });
}

// Cria toast
function createToast(message) {
  const toastContainer = document.getElementById('toastContainer');
  const toastEl = document.createElement('div');
  toastEl.className = 'toast align-items-center text-bg-primary border-0';
  toastEl.setAttribute('role', 'alert');
  toastEl.setAttribute('aria-live', 'assertive');
  toastEl.setAttribute('aria-atomic', 'true');
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  toastContainer.appendChild(toastEl);
  const toast = new bootstrap.Toast(toastEl, { delay: 3000 });
  toast.show();
}

// Carregamento com spinner
const tabs = document.querySelectorAll('#animalTabs button');
tabs.forEach(tab => {
  tab.addEventListener('shown.bs.tab', (event) => {
    const target = event.target.getAttribute('data-bs-target').substring(1);
    const container = document.getElementById(target);
    container.innerHTML = `<div class="spinner-container"><div class="spinner-border text-primary" role="status"></div></div>`;
    setTimeout(() => {
      createCards(target);
      createToast(`Conteúdo de ${event.target.textContent} carregado!`);
    }, 1500);
  });
});

// Inicializa primeira aba
window.addEventListener('load', () => {
  createCards('mamiferos');
  createToast('Conteúdo de Mamíferos Estranhos carregado!');
});

// Toast da hora a cada 10 segundos
setInterval(() => {
  const now = new Date();
  createToast(`Hora atual: ${now.toLocaleTimeString()}`);
}, 10000);
