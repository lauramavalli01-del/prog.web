class Venda {
  constructor(id, vendedor, valor) {
    this.id = id;
    this.vendedor = vendedor;
    this.valor = parseFloat(valor);
    this.desconto = this.valor * 0.10;
    this.valorFinal = this.valor - this.desconto;
    this.data = new Date().toLocaleString();
  }
}

let vendas = [];
let contador = 1;

function cadastrarVenda() {
  let vendedor = document.getElementById("vendedor").value.trim();
  let valor = document.getElementById("valor").value;

  if (!vendedor || !valor) {
    alert("Preencha todos os campos!");
    return;
  }

  if (isNaN(valor) || valor <= 0) {
    alert("Valor inválido!");
    return;
  }

  let venda = new Venda(contador++, vendedor, valor);
  vendas.push(venda);

  limparCampos();
  atualizarTabela();
}

function atualizarTabela() {
  let tabela = document.getElementById("tabelaVendas");
  tabela.innerHTML = "";

  vendas.forEach((v, index) => {
    tabela.innerHTML += `
      <tr>
        <td>${v.id}</td>
        <td>${v.vendedor}</td>
        <td>R$ ${v.valor.toFixed(2)}</td>
        <td>R$ ${v.desconto.toFixed(2)}</td>
        <td>R$ ${v.valorFinal.toFixed(2)}</td>
        <td>${v.data}</td>
        <td>
          <button class="btn-remover" onclick="removerItem(${index})">
            Remover
          </button>
        </td>
      </tr>
    `;
  });
}

function removerItem(index) {
  vendas.splice(index, 1);
  atualizarTabela();
}

function removerUltimo() {
  if (vendas.length === 0) {
    alert("Lista vazia!");
    return;
  }

  vendas.pop();
  atualizarTabela();
}

function limparTudo() {
  if (vendas.length === 0) {
    alert("Lista já está vazia!");
    return;
  }

  vendas = [];
  atualizarTabela();
}

function limparCampos() {
  document.getElementById("vendedor").value = "";
  document.getElementById("valor").value = "";
}