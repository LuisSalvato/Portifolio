document.getElementById('form-contato').addEventListener('submit', function (e) {
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const assunto = document.getElementById('assunto').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  if (!nome || !email || !assunto || !mensagem) {
    alert('Por favor, preencha todos os campos!');
    e.preventDefault(); // Impede o envio do formulário
  }
});
