// Variáveis globais
const produtos = [
  {codigo: 1, nome: "Notebook", preco: 3500, img: "img/notebook.jpg"},
  {codigo: 2, nome: "Mouse Gamer", preco: 150, img: "img/mouse.jpg"},
  {codigo: 3, nome: "Teclado Mecânico", preco: 250, img: "img/teclado.jpg"},
  {codigo: 4, nome: "Monitor 24''", preco: 900, img: "img/monitor.jpg"},
  {codigo: 5, nome: "Headset", preco: 200, img: "img/headset.jpg"}
];
let carrinho = [];

// Login simples
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const msg = document.getElementById("loginMsg");

  if (user === "admin" && pass === "123") {
    msg.textContent = "Login realizado com sucesso!";
    document.getElementById("loginBox").classList.add("hidden");
    document.getElementById("shopBox").classList.remove("hidden");
    listarProdutosDisponiveis(); // 👈 Mostra a lista de produtos ao logar
  } else {
    msg.textContent = "Usuário ou senha inválidos!";
  }
  
}

// Mostrar produtos disponíveis
function listarProdutosDisponiveis() {
  const div = document.getElementById("produtosDisponiveis");
  div.innerHTML = ""; // limpa antes de listar

  produtos.forEach(produto => {
    div.innerHTML += `
      <div style="display:inline-block; text-align:center; margin:10px; border:1px solid #ccc; padding:10px; border-radius:5px;">
        <img src="${produto.img}" alt="${produto.nome}" width="120"><br>
        <strong>${produto.nome}</strong><br>
        R$ ${produto.preco}<br>
        <button onclick="adicionarProduto(${produto.codigo})">Adicionar</button>
      </div>
    `;
  });
}

// Buscar produto
function buscarProduto() {
  const termo = document.getElementById("search").value.toLowerCase();
  const resultado = document.getElementById("searchResult");
  const produto = produtos.find(p => p.nome.toLowerCase().includes(termo));

  if (produto) {
    resultado.innerHTML = `
      <div>
        <img src="${produto.img}" alt="${produto.nome}" width="120"><br>
        ${produto.nome} - R$ ${produto.preco}
        <br><button onclick="adicionarProduto(${produto.codigo})">Adicionar</button>
      </div>
    `;
  } else {
    resultado.textContent = "Produto não encontrado!";
  }
}

// Adicionar produto
function adicionarProduto(codigo) {
  const produto = produtos.find(p => p.codigo === codigo);
  const item = carrinho.find(i => i.codigo === codigo);

  if (item) {
    item.qtd++;
  } else {
    carrinho.push({ ...produto, qtd: 1 });
  }
  listarCarrinho();
}

// Remover produto
function removerProduto(codigo) {
  carrinho = carrinho.filter(item => item.codigo !== codigo);
  listarCarrinho();
}

// Listar carrinho
function listarCarrinho() {
  const div = document.getElementById("cart");
  if (carrinho.length === 0) {
    div.innerHTML = "<p>O carrinho está vazio.</p>";
    return;
  }

  let tabela = `
    <table>
      <tr><th>Produto</th><th>Imagem</th><th>Qtd</th><th>Preço</th><th>Total</th><th>Ação</th></tr>
  `;

  carrinho.forEach(item => {
    tabela += `
      <tr>
        <td>${item.nome}</td>
        <td><img src="${item.img}" alt="${item.nome}" width="80"></td>
        <td>${item.qtd}</td>
        <td>R$ ${item.preco}</td>
        <td>R$ ${item.qtd * item.preco}</td>
        <td><button onclick="removerProduto(${item.codigo})">Remover</button></td>
      </tr>
    `;
  });

  tabela += "</table>";
  div.innerHTML = tabela;
}

// Finalizar compra
function finalizarCompra() {
  const resumo = document.getElementById("summary");
  if (carrinho.length === 0) {
    resumo.textContent = "Carrinho vazio. Não é possível finalizar.";
    return;
  }

  let total = 0;
  carrinho.forEach(item => total += item.qtd * item.preco);

  resumo.innerHTML = `
    <h3>Resumo do Pedido</h3>
    <p>Itens: ${carrinho.length}</p>
    <p>Valor total: R$ ${total}</p>
  `;
}
