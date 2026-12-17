// Espera a página carregar para executar o código.

// Seleciona as seções do portfólio.
const secoes = document.querySelectorAll("main section");

// Seleciona os links do menu.
const linksMenu = document.querySelectorAll("nav a");

// Mostra cada seção quando ela aparece na tela.
const observador = new IntersectionObserver((itens) => {
 itens.forEach((item) => {
  if (item.isIntersecting) {
   item.target.classList.add("aparecer");

   // Destaca no menu a seção que está sendo visualizada.
   linksMenu.forEach((link) => {
    link.classList.toggle(
     "ativo",
     link.getAttribute("href") === `#${item.target.id}`
    );
   });
  }
 });
}, {
 threshold: 0.2
});

// Acompanha todas as seções da página.
secoes.forEach((secao) => {
 secao.classList.add("esconder");
 observador.observe(secao);
});

// Atualiza o ano do rodapé automaticamente.
const ano = document.querySelector("footer p");

if (ano) {
 ano.innerHTML = `Pedro — Desenvolvedor em formação <span>•</span> © ${new Date().getFullYear()}`;
}
