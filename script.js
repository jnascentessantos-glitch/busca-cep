const cep = document.getElementById("cep");
const aviso = document.getElementById("aviso");
const endereco = document.getElementById("endereco");

// quando clicar em Buscar
document.getElementById("buscar").addEventListener("click", function () {

  // tira o traço e espaços: 01001-000 vira 01001000
  const numeros = cep.value.replace("-", "").trim();

  // esconde o resultado anterior
  endereco.hidden = true;

  // o CEP precisa ter 8 números
  if (numeros.length !== 8 || isNaN(numeros)) {
    aviso.textContent = "O CEP precisa ter 8 números.";
    return;
  }

  aviso.textContent = "Buscando...";

  fetch("https://viacep.com.br/ws/" + numeros + "/json/")
    .then(function (resposta) {
      return resposta.json();
    })
    .then(function (dados) {

      // a ViaCEP responde erro quando o CEP não existe
      if (dados.erro) {
        aviso.textContent = "CEP não encontrado.";
        return;
      }

      // coloca cada dado no seu lugar da página
      document.getElementById("rua").textContent = dados.logradouro;
      document.getElementById("bairro").textContent = dados.bairro;
      document.getElementById("cidade").textContent = dados.localidade;
      document.getElementById("estado").textContent = dados.uf;
      document.getElementById("ddd").textContent = dados.ddd;

      aviso.textContent = "";
      endereco.hidden = false;
    })
    .catch(function () {
      aviso.textContent = "Não foi possível buscar. Confira a internet.";
    });

});

// quando clicar em Limpar
document.getElementById("limpar").addEventListener("click", function () {
  cep.value = "";
  aviso.textContent = "";
  endereco.hidden = true;
});