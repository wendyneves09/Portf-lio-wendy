// Alternar tema claro/escuro
const btnTema = document.getElementById('toggle-theme');
btnTema.addEventListener('click', () => {
  const body = document.body;
  body.classList.toggle('light');

  
// Trocar imagens conforme o tema
  const imagens = document.querySelectorAll('.imagem-tema');
  imagens.forEach(img => { 
    const claro = img.getAttribute('data-claro');
    const escuro = img.getAttribute('data-escuro');
    img.src = body.classList.contains('light') ? claro : escuro;
  });
  
});

// Confirmação de mensagem
const form = document.getElementById('form-contato');
const confirmacao = document.getElementById('confirmacao');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  confirmacao.classList.remove('escondido');
  form.reset();

  setTimeout(() => {
    confirmacao.classList.add('escondido');
  }, 3000);
});
const music =document.getElementById("olay-music");
btnTema.addEventListener("click",() => { 
if(music.paused){ music.onplay();
    btnTema,textContent = " pausar musica" ;
}else{
    music.pause ();
    btnTema.textContent =" ATIVAR MUSICA";

}
});
