let folhas = [];
let editando = null;

const form = document.getElementById("form");
const tabela = document.getElementById("tabela");
const resumo = document.getElementById("resumo");
const btnNova = document.getElementById("novaFolha");

btnNova.addEventListener("click", () => {
  form.reset();
  resumo.innerHTML = "";
  editando = null;
});

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const funcionario = document.getElementById("funcionario").value;
  const mes = document.getElementById("mes").value;
  const ano = document.getElementById("ano").value;
  const salario = parseFloat(document.getElementById("salario").value);
  const bonus = parseFloat(document.getElementById("bonus").value) || 0;
  const desconto = parseFloat(document.getElementById("desconto").value) || 0;

  const total = salario + bonus;
  const liquido = total - desconto;

  const folha = {
    funcionario, mes, ano, salario, bonus, desconto, liquido
  };

  if (editando !== null) {
    folhas[editando] = folha;
    editando = null;
  } else {
    folhas.push(folha);
  }

  atualizarTabela();

  resumo.innerHTML = `
    Total Proventos: R$ ${total.toFixed(2)} <br>
    Descontos: R$ ${desconto.toFixed(2)} <br>
    <strong>Salário Líquido: R$ ${liquido.toFixed(2)}</strong>
  `;

  form.reset();
});

function atualizarTabela() {
  tabela.innerHTML = "";

  folhas.forEach((f, i) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${f.funcionario}</td>
      <td>${f.mes}/${f.ano}</td>
      <td>R$ ${f.salario.toFixed(2)}</td>
      <td>R$ ${f.liquido.toFixed(2)}</td>
      <td>
        <button onclick="editar(${i})">✏️</button>
        <button onclick="excluir(${i})">🗑️</button>
      </td>
    `;

    tabela.appendChild(tr);
  });
}

function excluir(i) {
  folhas.splice(i, 1);
  atualizarTabela();
}

function editar(i) {
  const f = folhas[i];

  document.getElementById("funcionario").value = f.funcionario;
  document.getElementById("mes").value = f.mes;
  document.getElementById("ano").value = f.ano;
  document.getElementById("salario").value = f.salario;
  document.getElementById("bonus").value = f.bonus;
  document.getElementById("desconto").value = f.desconto;

  editando = i;
}