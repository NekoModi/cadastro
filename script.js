//evento de quando clicar em buscar
document.getElementById("buscar").addEventListener("click", (evento) => {
  const cepInformado = document.getElementById("cep").value;

  //validar cep
  if (!(cepInformado.length === 8)) return;

  //fazer busca viacep
  fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
    .then((response) => response.json())
    .then((data) => {
      //processamento da pagina
      if (!data.erro) {
        document.getElementById("logradouro").value = data.logradouro;
        document.getElementById("bairro").value = data.bairro;
        document.getElementById("cidade").value = data.localidade;
        document.getElementById("estado").value = data.uf;

        //salvar no local storage
        localStorage.setItem("cep", cepInformado);
        localStorage.setItem("logradouro", data.logradouro);
        localStorage.setItem("bairro", data.bairro);
        localStorage.setItem("cidade", data.localidade);
        localStorage.setItem("estado", data.uf);
      } else {
        alert("CEP não encontrado");
      }
    })
    .catch((error) => console.error("Erro ao buscar o CEP:", error));
});

//local storage quando a pagina for carregada
window.addEventListener("DOMContentLoaded", carregarDados);
function carregarDados() {
  const cep = localStorage.getItem("cep");
  const logradouro = localStorage.getItem("logradouro");
  const bairro = localStorage.getItem("bairro");
  const cidade = localStorage.getItem("cidade");
  const estado = localStorage.getItem("estado");

  if (cep) document.getElementById("cep").value = cep;
  if (logradouro) document.getElementById("logradouro").value = logradouro;
  if (bairro) document.getElementById("bairro").value = bairro;
  if (cidade) document.getElementById("cidade").value = cidade;
  if (estado) document.getElementById("estado").value = estado;
}
