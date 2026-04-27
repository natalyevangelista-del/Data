function descobrirDia() {
  let dataInput = document.getElementById("data").value;

  if (!dataInput) {
    document.getElementById("resultado").innerText = "Escolha uma data.";
    return;
  }

  let partes = dataInput.split("-");
let data = new Date(partes[0], partes[1] - 1, partes[2]);
  let diasSemana = [
    "Domingo",
    "Segunda-feira",
    "Terça-feira",
    "Quarta-feira",
    "Quinta-feira",
    "Sexta-feira",
    "Sábado"
  ];

  let dia = diasSemana[data.getDay()];

  document.getElementById("resultado").innerText =
    "Dia da semana: " + dia;
}