// script.js - Versão Final Corrigida

const produtosPadrao = [
    { id: 1, nome: "Nike Air Jordan 1 High", preco: 1199.90, img: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=500" },
    { id: 3, nome: "Puma RS-X Future", preco: 549.90, img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500" },
    { id: 4, nome: "Vans Old Skool Classic", preco: 399.90, img: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500" },
    { id: 5, nome: "New Balance 574", preco: 499.90, img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=500" },
    { id: 6, nome: "Nike Air Max 90", preco: 699.90, img: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500" },
    { id: 7, nome: "Converse All Star", preco: 299.90, img: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500" },
    { id: 8, nome: "Yeezy Boost 350", preco: 1899.90, img: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500" },
    { id: 9, nome: "Nike Dunk Low Panda", preco: 899.90, img: "https://images.unsplash.com/photo-1637844527273-068287ea8858?w=500" },
    { id: 17, nome: "Adidas Stan Smith", preco: 449.90, img: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500" },
    { id: 18, nome: "Fila Disruptor II", preco: 399.90, img: "https://images.unsplash.com/photo-1555274175-75f4056dfd05?w=500" },
    { id: 19, nome: "Under Armour Curry", preco: 999.90, img: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=500" },
    { id: 20, nome: "Mizuno Wave Prophecy", preco: 1599.90, img: "https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=500" },
    { id: 2, nome: "Adidas Ultraboost DNA", preco: 799.90, img: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=500" },
    { id: 10, nome: "Adidas Forum Low", preco: 649.90, img: "https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?w=500" },
    { id: 11, nome: "Air Jordan 4 Retro", preco: 1499.90, img: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=500" },
    { id: 12, nome: "Vans Sk8-Hi", preco: 449.90, img: "https://images.unsplash.com/photo-1520256862855-39825308b261?w=500" },
    { id: 13, nome: "Puma Suede Classic", preco: 399.90, img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500" },
    { id: 14, nome: "Asics Gel-Lyte III", preco: 599.90, img: "https://images.unsplash.com/photo-1562183241-b937e95585b6?w=500" },
    { id: 15, nome: "Nike Blazer Mid", preco: 699.90, img: "https://images.unsplash.com/photo-1588117260148-44b8a8841565?w=500" },
    { id: 16, nome: "Reebok Club C 85", preco: 499.90, img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500" },
];

function getProdutos() {
    const stored = localStorage.getItem('ws_produtos');
    return stored ? JSON.parse(stored) : produtosPadrao;
}

function mostrarNotificacao(msg, tipo = 'sucesso') {
    const container = document.getElementById('toast-container') || criarContainerToast();
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.innerText = msg;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.5s forwards';
        setTimeout(() => toast.remove(), 500);
    }, 3500);
}

function criarContainerToast() {
    const div = document.createElement('div');
    div.id = 'toast-container';
    document.body.appendChild(div);
    return div;
}

function renderizarCatalogo() {
    const container = document.getElementById("grade-produtos");
    if (!container) return;
    container.innerHTML = "";
    const lista = getProdutos();
    lista.forEach(p => {
        container.innerHTML += `
            <div class="produto-card">
                <img src="${p.img}" alt="${p.nome}" onerror="this.src='https://via.placeholder.com/300?text=Foto+Indisponivel'">
                <h4>${p.nome}</h4>
                <p>R$ ${parseFloat(p.preco).toFixed(2)}</p>
               <button class="btn" onclick="window.location.href='produtos02.html?id=${p.id}'">Ver Detalhes</button>
            </div>
        `;
    });
}

function carregarDetalhesProduto() {
    const container = document.getElementById("produto-container");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const lista = getProdutos();
    const produto = lista.find(p => p.id == id);

    if (!produto) {
        container.innerHTML = "<h2>Produto não encontrado.</h2>";
        return;
    }

    let tamanhosHTML = "";
    if (produto.tamanhos && produto.tamanhos.length > 0) {
        tamanhosHTML = produto.tamanhos.map(t => `
            <button class="btn tamanho-btn" onclick="selecionarTamanho(this)">${t.size}</button>
        `).join("");
    } else {
        tamanhosHTML = "<p style='color:#888;'>Este produto não possui tamanhos cadastrados.</p>";
    }

    container.innerHTML = `
        <div class="produto-detalhes">
            <img src="${produto.img}" class="produto-img">
            <div class="produto-info">
                <h1>${produto.nome}</h1>
                <p class="preco">R$ ${parseFloat(produto.preco).toFixed(2)}</p>

                <h3>Escolha o tamanho:</h3>
                <div id="tamanhos-container">${tamanhosHTML}</div>

                <button class="btn" onclick="comprarComTamanho(${produto.id})">
                    Adicionar ao Carrinho
                </button>
            </div>
        </div>
    `;

    window.tamanhoSelecionado = null;
}

function selecionarTamanho(btn) {
    document.querySelectorAll(".tamanho-btn").forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");
    window.tamanhoSelecionado = btn.innerText;
}

function comprarComTamanho(id) {
    if (!window.tamanhoSelecionado) {
        mostrarNotificacao("Selecione um tamanho!", "erro");
        return;
    }

    const lista = getProdutos();
    const produto = lista.find(p => p.id == id);

    let carrinho = JSON.parse(localStorage.getItem('ws_carrinho')) || [];

    carrinho.push({
        ...produto,
        tamanho: window.tamanhoSelecionado
    });

    localStorage.setItem('ws_carrinho', JSON.stringify(carrinho));

    mostrarNotificacao(`Adicionado tamanho ${window.tamanhoSelecionado} ao carrinho!`);
    atualizarContador();
}

(function initTamanhoRows(){
    adicionarLinhaTamanho();
})();

function adicionarCarrinho(id) {
    const lista = getProdutos();
    const produto = lista.find(p => p.id == id);
    let carrinho = JSON.parse(localStorage.getItem('ws_carrinho')) || [];
    carrinho.push(produto);
    localStorage.setItem('ws_carrinho', JSON.stringify(carrinho));
    atualizarContador();
    mostrarNotificacao(`${produto.nome} adicionado ao carrinho!`);
}

function atualizarContador() {
    const carrinho = JSON.parse(localStorage.getItem('ws_carrinho')) || [];
    const badge = document.getElementById('carrinho-count');
    if(badge) badge.innerText = carrinho.length;
}

function renderizarCarrinhoPage() {
    const tbody = document.getElementById("itens-carrinho");
    if(!tbody) return;
    const carrinho = JSON.parse(localStorage.getItem('ws_carrinho')) || [];
    tbody.innerHTML = "";
    let total = 0;
    carrinho.forEach((item, index) => {
        total += parseFloat(item.preco);
        tbody.innerHTML += `
            <tr>
                <td><img src="${item.img}"></td>
                <td>${item.nome} ${item.tamanho ? `- Tamanho: ${item.tamanho}` : ''}</td>
                <td>R$ ${parseFloat(item.preco).toFixed(2)}</td>
                <td><button class="btn btn-danger" onclick="removerItem(${index})">X</button></td>
            </tr>
        `;
    });
    document.getElementById("subtotal").innerText = total.toFixed(2);
    const freteAtual = parseFloat(document.getElementById('frete-valor').innerText) || 0;
    atualizarTotalFinal(total + freteAtual);
}

function removerItem(index) {
    let carrinho = JSON.parse(localStorage.getItem('ws_carrinho'));
    carrinho.splice(index, 1);
    localStorage.setItem('ws_carrinho', JSON.stringify(carrinho));
    renderizarCarrinhoPage();
    atualizarContador();
}

function buscarCep() {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    if (cep.length !== 8) return mostrarNotificacao("CEP inválido! Digite 8 números.", "erro");

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(res => res.json())
        .then(data => {
            if(data.erro) return mostrarNotificacao("CEP não encontrado!", "erro");
            const frete = 25.00;
            document.getElementById('frete-valor').innerText = frete.toFixed(2);
            const endereco = `${data.logradouro}, ${data.bairro} - ${data.localidade}/${data.uf}`;
            mostrarNotificacao(`Entrega para: ${endereco}`);
            const subtotal = parseFloat(document.getElementById("subtotal").innerText);
            atualizarTotalFinal(subtotal + frete);
        })
        .catch(() => mostrarNotificacao("Erro ao conectar com ViaCEP", "erro"));
}

function atualizarTotalFinal(valor) {
    document.getElementById("total-final").innerText = valor.toFixed(2);
}

function selecionarPagamento(opcao) {
    document.querySelectorAll('.pagamento-card').forEach(el => el.classList.remove('selected'));
    document.getElementById(`pag-${opcao}`).classList.add('selected');
    localStorage.setItem('ws_pagamento', opcao);
}

function finalizarCompra() {
    const logado = localStorage.getItem('ws_logado'); 
    const carrinho = JSON.parse(localStorage.getItem('ws_carrinho')) || [];

    if (!logado) {
        mostrarNotificacao("Você precisa fazer LOGIN para finalizar!", "erro");
        setTimeout(() => window.location.href = "login.html", 2000);
        return;
    }
    
    if (carrinho.length === 0) {
        mostrarNotificacao("Seu carrinho está vazio!", "erro");
        return;
    }

    let vendas = JSON.parse(localStorage.getItem('ws_vendas_total')) || 0;
    vendas += carrinho.length;
    localStorage.setItem('ws_vendas_total', vendas);

    localStorage.removeItem('ws_carrinho');
    mostrarNotificacao("Compra realizada! Enviamos os detalhes para seu e-mail.", "sucesso");
    setTimeout(() => window.location.href = "index.html", 2500);
}

function abrirExclusaoProdutos() {
    const box = document.getElementById("lista-exclusao");
    box.style.display = box.style.display === "none" ? "block" : "none";
    carregarListaExclusao();
}

function carregarListaExclusao() {
    const tbody = document.getElementById("tbody-excluir");
    if (!tbody) return;

    const produtos = getProdutos();
    tbody.innerHTML = "";

    produtos.forEach(prod => {
        const tamanhosStr = (prod.tamanhos && prod.tamanhos.length)
            ? prod.tamanhos.map(t => `${t.size}(${t.qty})`).join(", ")
            : "-";
        tbody.innerHTML += `
            <tr>
                <td><img src="${prod.img}" style="width:70px;border-radius:6px;"></td>
                <td>${prod.nome}</td>
                <td>R$ ${parseFloat(prod.preco).toFixed(2)}</td>
                <td>${tamanhosStr}</td>
                <td><button class="btn-excluir" onclick="excluirProduto(${prod.id})">Excluir</button></td>
            </tr>
        `;
    });
}

function excluirProduto(id) {
    let produtos = getProdutos();
    produtos = produtos.filter(p => p.id !== id);

    localStorage.setItem("ws_produtos", JSON.stringify(produtos));

    mostrarNotificacao("Produto excluído!");
    carregarListaExclusao();
    carregarAdminStats();
}

function protegerMenu() {
    const logado = localStorage.getItem('ws_logado');

    const linkPerfil = document.getElementById("menu-perfil");
    const linkLogout = document.getElementById("menu-logout");
    const linkLogin = document.getElementById("menu-login");

    if (logado) {
        if (linkPerfil) linkPerfil.style.display = "block";
        if (linkLogout) linkLogout.style.display = "block";
        if (linkLogin) linkLogin.style.display = "none";
    } else {
        if (linkPerfil) linkPerfil.style.display = "none";
        if (linkLogout) linkLogout.style.display = "none";
        if (linkLogin) linkLogin.style.display = "block";
    }
}

function carregarAdminStats() {
    if(!document.getElementById('vendas-count')) return;
    const vendas = localStorage.getItem('ws_vendas_total') || 0;
    const prods = getProdutos().length;
    document.getElementById('vendas-count').innerText = vendas;
    document.getElementById('produtos-count').innerText = prods;
}

function realizarLogin(event) {
    event.preventDefault();
    localStorage.setItem('ws_logado', 'true');
    mostrarNotificacao("Login realizado! Redirecionando...", "sucesso");
    setTimeout(() => window.location.href = "index.html", 1500);
}

function enviarContato(event) {
    event.preventDefault();
    mostrarNotificacao("Mensagem enviada! Entraremos em contato.", "sucesso");
    document.querySelector('form').reset();
}

function atualizarAno() {
    const anoElement = document.getElementById('ano-atual');
    if(anoElement) {
        anoElement.innerText = new Date().getFullYear();
    }
}

function adicionarLinhaTamanho(size = "", qty = 0) {
    const container = document.getElementById('tamanhos-dinamicos');
    if (!container) return;

    const idx = Date.now() + Math.random();
    const div = document.createElement('div');
    div.className = 'row-tamanho';
    div.dataset.idx = idx;
    div.innerHTML = `
        <input type="text" placeholder="Tamanho (ex: 38, M, 9.5)" class="input-tamanho" value="${size}" style="width:120px;">
        <input type="number" placeholder="Quantidade" class="input-qty" value="${qty}" min="0" style="width:120px;">
        <button type="button" class="btn-remover-linha" onclick="removerLinhaTamanho('${idx}')">Remover</button>
    `;
    container.appendChild(div);
}

function removerLinhaTamanho(idx) {
    const container = document.getElementById('tamanhos-dinamicos');
    if (!container) return;
    const node = container.querySelector(`div[data-idx="${idx}"]`);
    if (node) container.removeChild(node);
}

function salvarNovoProduto(event) {
    event.preventDefault();

    const nome = document.getElementById('prod-nome').value.trim();
    const preco = document.getElementById('prod-preco').value;
    const img = document.getElementById('prod-img').value.trim();

    const tamanhos = [];
    const container = document.getElementById('tamanhos-dinamicos');
    if (container) {
        container.querySelectorAll('.row-tamanho').forEach(row => {
            const size = row.querySelector('.input-tamanho').value.trim();
            const qty = parseInt(row.querySelector('.input-qty').value) || 0;
            if (size !== "" ) {
                tamanhos.push({ size: String(size), qty: qty });
            }
        });
    }

    let lista = getProdutos();

    lista.push({
        id: Date.now(),
        nome,
        preco,
        img,
        tamanhos
    });

    localStorage.setItem('ws_produtos', JSON.stringify(lista));

    mostrarNotificacao("Produto cadastrado com sucesso!");
    document.getElementById('form-produto').reset();

    if (container) {
        container.innerHTML = "";
        adicionarLinhaTamanho();
    }

    carregarAdminStats();
}

window.onload = function() {
    atualizarContador();
    renderizarCatalogo();
    renderizarCarrinhoPage();
    carregarAdminStats();
    atualizarAno();
    protegerMenu();
};



// Variável global para controle do frete
let freteSelecionado = 15.90;
let tipoEntregaSelecionada = 'padrao';

// Função para buscar CEP e preencher automaticamente
function buscarCep() {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    
    if (cep.length !== 8) {
        mostrarNotificacao("CEP inválido! Digite 8 números.", "erro");
        return;
    }

    // Formatar CEP
    document.getElementById('cep').value = cep.replace(/(\d{5})(\d{3})/, '$1-$2');

    mostrarNotificacao("Buscando endereço...", "sucesso");

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(res => res.json())
        .then(data => {
            if(data.erro) {
                mostrarNotificacao("CEP não encontrado!", "erro");
                return;
            }
            
            // Preencher campos automaticamente
            document.getElementById('endereco').value = data.logradouro || '';
            document.getElementById('bairro').value = data.bairro || '';
            document.getElementById('cidade').value = data.localidade || '';
            document.getElementById('estado').value = data.uf || '';
            
            // Focar no campo número
            document.getElementById('numero').focus();
            
            const enderecoCompleto = `${data.logradouro}, ${data.bairro} - ${data.localidade}/${data.uf}`;
            mostrarNotificacao(`Endereço encontrado: ${enderecoCompleto}`);
            
            // Atualizar o resumo do pedido
            atualizarResumoPedido();
        })
        .catch(() => {
            mostrarNotificacao("Erro ao conectar com ViaCEP", "erro");
        });
}

// Função para selecionar tipo de entrega
function selecionarEntrega(tipo, valor) {
    tipoEntregaSelecionada = tipo;
    freteSelecionado = valor;
    
    // Atualizar visualmente as opções
    document.querySelectorAll('.opcao-entrega').forEach(opcao => {
        opcao.classList.remove('selecionada');
    });
    
    const opcaoSelecionada = document.querySelector(`[onclick="selecionarEntrega('${tipo}', ${valor})"]`);
    if (opcaoSelecionada) {
        opcaoSelecionada.classList.add('selecionada');
    }
    
    // Atualizar valor do frete
    document.getElementById('frete-valor').innerText = valor.toFixed(2);
    
    // Atualizar total
    atualizarResumoPedido();
}

// Função para selecionar forma de pagamento
function selecionarPagamento(opcao) {
    document.querySelectorAll('.pagamento-card').forEach(el => el.classList.remove('selected'));
    document.getElementById(`pag-${opcao}`).classList.add('selected');
    localStorage.setItem('ws_pagamento', opcao);
    
    // Mostrar/ocultar desconto do PIX
    const descontoPix = document.getElementById('desconto-pix');
    if (opcao === 'pix') {
        descontoPix.style.display = 'flex';
    } else {
        descontoPix.style.display = 'none';
    }
    
    atualizarResumoPedido();
}

// Função para atualizar o resumo do pedido
function atualizarResumoPedido() {
    const subtotal = parseFloat(document.getElementById("subtotal").innerText) || 0;
    const formaPagamento = localStorage.getItem('ws_pagamento');
    
    let desconto = 0;
    if (formaPagamento === 'pix') {
        desconto = subtotal * 0.05; // 5% de desconto no PIX
    }
    
    const total = subtotal + freteSelecionado - desconto;
    
    document.getElementById("valor-desconto").innerText = desconto.toFixed(2);
    document.getElementById("total-final").innerText = total.toFixed(2);
}

// Função para validar o formulário de entrega
function validarEndereco() {
    const camposObrigatorios = [
        'nome-destinatario', 'cep', 'endereco', 'numero', 
        'bairro', 'cidade', 'estado', 'telefone'
    ];
    
    for (const campo of camposObrigatorios) {
        const input = document.getElementById(campo);
        if (!input.value.trim()) {
            mostrarNotificacao(`Preencha o campo: ${input.previousElementSibling.innerText}`, "erro");
            input.focus();
            return false;
        }
    }
    
    // Validar CEP
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    if (cep.length !== 8) {
        mostrarNotificacao("CEP inválido!", "erro");
        return false;
    }
    
    // Validar telefone (mínimo 10 dígitos)
    const telefone = document.getElementById('telefone').value.replace(/\D/g, '');
    if (telefone.length < 10) {
        mostrarNotificacao("Telefone inválido!", "erro");
        return false;
    }
    
    return true;
}

// Função finalizar compra atualizada
function finalizarCompra() {
    const logado = localStorage.getItem('ws_logado'); 
    const carrinho = JSON.parse(localStorage.getItem('ws_carrinho')) || [];

    if (!logado) {
        mostrarNotificacao("Você precisa fazer LOGIN para finalizar!", "erro");
        setTimeout(() => window.location.href = "login.html", 2000);
        return;
    }
    
    if (carrinho.length === 0) {
        mostrarNotificacao("Seu carrinho está vazio!", "erro");
        return;
    }
    
    // Validar endereço
    if (!validarEndereco()) {
        return;
    }
    
    // Coletar dados do endereço
    const dadosEntrega = {
        destinatario: document.getElementById('nome-destinatario').value,
        cep: document.getElementById('cep').value,
        endereco: document.getElementById('endereco').value,
        numero: document.getElementById('numero').value,
        complemento: document.getElementById('complemento').value,
        bairro: document.getElementById('bairro').value,
        cidade: document.getElementById('cidade').value,
        estado: document.getElementById('estado').value,
        telefone: document.getElementById('telefone').value,
        tipoEntrega: tipoEntregaSelecionada,
        valorFrete: freteSelecionado
    };
    
    // Salvar dados da entrega
    localStorage.setItem('ws_ultima_entrega', JSON.stringify(dadosEntrega));
    
    // Processar venda
    let vendas = JSON.parse(localStorage.getItem('ws_vendas_total')) || 0;
    vendas += carrinho.length;
    localStorage.setItem('ws_vendas_total', vendas);

    // Limpar carrinho
    localStorage.removeItem('ws_carrinho');
    
    // Mostrar confirmação
    const mensagem = `Pedido confirmado! Entrega para ${dadosEntrega.destinatario} em ${dadosEntrega.endereco}, ${dadosEntrega.numero}`;
    mostrarNotificacao(mensagem, "sucesso");
    
    setTimeout(() => window.location.href = "index.html", 3000);
}

// Atualizar a função renderizarCarrinhoPage para incluir o resumo
function renderizarCarrinhoPage() {
    const tbody = document.getElementById("itens-carrinho");
    if(!tbody) return;
    
    const carrinho = JSON.parse(localStorage.getItem('ws_carrinho')) || [];
    tbody.innerHTML = "";
    let total = 0;
    
    carrinho.forEach((item, index) => {
        total += parseFloat(item.preco);
        tbody.innerHTML += `
            <tr>
                <td><img src="${item.img}"></td>
                <td>${item.nome} ${item.tamanho ? `- Tamanho: ${item.tamanho}` : ''}</td>
                <td>R$ ${parseFloat(item.preco).toFixed(2)}</td>
                <td><button class="btn btn-danger" onclick="removerItem(${index})">X</button></td>
            </tr>
        `;
    });
    
    document.getElementById("subtotal").innerText = total.toFixed(2);
    
    // Carregar último endereço se existir
    carregarUltimoEndereco();
    
    // Inicializar resumo
    atualizarResumoPedido();
}

// Função para carregar último endereço salvo
function carregarUltimoEndereco() {
    const ultimaEntrega = localStorage.getItem('ws_ultima_entrega');
    if (ultimaEntrega) {
        const dados = JSON.parse(ultimaEntrega);
        document.getElementById('nome-destinatario').value = dados.destinatario || '';
        document.getElementById('cep').value = dados.cep || '';
        document.getElementById('endereco').value = dados.endereco || '';
        document.getElementById('numero').value = dados.numero || '';
        document.getElementById('complemento').value = dados.complemento || '';
        document.getElementById('bairro').value = dados.bairro || '';
        document.getElementById('cidade').value = dados.cidade || '';
        document.getElementById('estado').value = dados.estado || '';
        document.getElementById('telefone').value = dados.telefone || '';
        
        // Selecionar tipo de entrega anterior
        if (dados.tipoEntrega) {
            selecionarEntrega(dados.tipoEntrega, dados.valorFrete || 15.90);
        }
    }
}

// Máscaras para os campos
function aplicarMascaras() {
    // Máscara para CEP
    const cepInput = document.getElementById('cep');
    if (cepInput) {
        cepInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 5) {
                value = value.replace(/(\d{5})(\d{0,3})/, '$1-$2');
            }
            e.target.value = value;
        });
    }
    
    // Máscara para telefone
    const telInput = document.getElementById('telefone');
    if (telInput) {
        telInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 10) {
                value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
            } else if (value.length > 6) {
                value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
            } else if (value.length > 2) {
                value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
            }
            e.target.value = value;
        });
    }
}

// Atualizar o window.onload para incluir as máscaras
window.onload = function() {
    atualizarContador();
    renderizarCatalogo();
    renderizarCarrinhoPage();
    carregarAdminStats();
    atualizarAno();
    protegerMenu();
    aplicarMascaras();
};