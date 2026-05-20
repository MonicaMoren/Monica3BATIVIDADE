//PRIMEIRA VARIAVEL - selecionei o id da tag titulo
let titulo = document.getElementById('titulo');
//SEGUNDA VARIAVEL - selecionei o id meu botão
let botao = document.getElementById('meuBotao');
//TERCEIRA VARIAVEL - selecionei o id conteudo
let conteudo = document.getElementById('conteudo');
//ADICIONEI - conteudo na tag h1
titulo.textContent = "titulo modificado";
//ADICIONEI - um click nele, e adicionei o comando
botao.addEventListener("click", function(){
conteudo.textContent = "O botão foi clicado!";

});
//ADICIONANDO - a classe no paragrafo do id conteudo
conteudo.classList.add ('conteudoClasse');
//ADICONANDO - a classe no titulo com id titulo 
titulo.classList.add('tituloClasse');
