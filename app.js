
const isLogado = localStorage.getItem('comprova_auth');
const currentPath = window.location.pathname;

if (!isLogado && !currentPath.includes('login.html')) {
    window.location.href = 'login.html';
}
if (isLogado === 'true' && currentPath.includes('login.html')) {
    window.location.href = 'index.html';
}

function fazerLogin(e) {
    
    if(e) e.preventDefault(); 
    
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-password').value;
    
    if (email && pass) {
        fetch('login_utilizador.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, senha: pass })
        })
        .then(res => res.json())
        .then(dados => {
            if (dados.status === 'sucesso') {
                localStorage.setItem('comprova_auth', 'true');
                localStorage.setItem('comprova_user', JSON.stringify(dados.utilizador)); 
                window.location.href = 'index.html'; 
            } else {
                alert("Atenção: " + dados.mensagem);
            }
        })
        .catch(erro => {
            alert("Erro de comunicação com o servidor. Verifica a base de dados.");
            console.error("Erro no login:", erro);
        });
    } else {
        alert("Preenche os campos de email e palavra-passe.");
    }
}

function fazerLogout() {
    localStorage.removeItem('comprova_auth');
    localStorage.removeItem('comprova_user');
    window.location.href = 'login.html';
}


function mudarParaRegisto(e) {
    e.preventDefault();
    document.getElementById('seccao-login').classList.add('hidden');
    document.getElementById('seccao-registo').classList.remove('hidden');
    document.getElementById('slogan-texto').innerText = "Crie a sua conta e comece a vender.";
}

function mudarParaLogin(e) {
    e.preventDefault();
    document.getElementById('seccao-registo').classList.add('hidden');
    document.getElementById('seccao-login').classList.remove('hidden');
    document.getElementById('slogan-texto').innerText = "Gestão de vendas.";
}

function alternarTipoConta(tipo) {
    const btnParticular = document.getElementById('btn-particular');
    const btnEmpresa = document.getElementById('btn-empresa');
    const formParticular = document.getElementById('form-particular');
    const formEmpresa = document.getElementById('form-empresa');

    if (tipo === 'particular') {
        btnParticular.classList.add('active');
        btnEmpresa.classList.remove('active');
        formParticular.classList.remove('hidden');
        formEmpresa.classList.add('hidden');
    } else {
        btnEmpresa.classList.add('active');
        btnParticular.classList.remove('active');
        formEmpresa.classList.remove('hidden');
        formParticular.classList.add('hidden');
    }
}


if (document.getElementById('form-registar-conta')) {
    document.getElementById('form-registar-conta').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isParticular = document.getElementById('btn-particular').classList.contains('active');
        const passwordField = isParticular ? document.getElementById('reg-pass-user').value : document.getElementById('reg-pass-emp').value;
        const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
        
        if (!regexPassword.test(passwordField)) {
            alert("Segurança fraca: A palavra-passe deve ter pelo menos 8 caracteres, 1 maiúscula, 1 minúscula, 1 número e 1 caráter especial.");
            return;
        }

        let dadosRegisto = {};

        if (isParticular) {
            dadosRegisto = {
                tipo: 'particular',
                nome: document.getElementById('reg-nome-user').value,
                email: document.getElementById('reg-email-user').value,
                nif: document.getElementById('reg-nif-user').value,
                telefone: document.getElementById('reg-tel-user').value,
                senha: passwordField
            };
        } else {
            dadosRegisto = {
                tipo: 'empresa',
                nome: document.getElementById('reg-nome-emp').value,
                email: document.getElementById('reg-email-emp').value,
                nif: document.getElementById('reg-nipc-emp') ? document.getElementById('reg-nipc-emp').value : '',
                telefone: document.getElementById('reg-tel-emp').value,
                senha: passwordField
            };
        }

        fetch('registar_utilizador.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosRegisto)
        })
        .then(res => res.json())
        .then(dados => {
            if (dados.status === 'sucesso') {
                alert("Conta criada com sucesso! Podes agora fazer login com os teus dados.");
                mudarParaLogin(e);
            } else {
                alert("Erro no registo: " + dados.mensagem);
            }
        })
        .catch(erro => console.error("Erro:", erro));
    });
}




const DB_VENDAS = 'cv_vendas_v2';
function getVendas() { return JSON.parse(localStorage.getItem(DB_VENDAS)) || []; }
function salvarVendas(vendas) { localStorage.setItem(DB_VENDAS, JSON.stringify(vendas)); }




function carregarStock() {
    const tbody = document.getElementById('tabela-stock-body');
    if (!tbody) return;

    fetch('get_produtos.php')
        .then(res => res.json())
        .then(produtos => {
            tbody.innerHTML = ''; 
            if (produtos.length === 0) {
                tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 30px;">O teu stock está vazio. Regista um novo produto.</td></tr>`;
                return;
            }
            produtos.forEach(prod => {
                tbody.innerHTML += `
                    <tr>
                        <td><strong>${prod.nome}</strong></td>
                        <td><span class="badge info">${prod.estado}</span></td>
                        <td>${prod.plataforma}</td>
                        <td><strong>${parseFloat(prod.preco).toFixed(2)} €</strong></td>
                        <td><button class="btn-success btn-small" onclick="window.location.href='registar_venda.html?id=${prod.id}'">Registar Venda</button></td>
                    </tr>`;
            });
        })
        .catch(erro => console.error("Erro ao carregar produtos:", erro));
}
document.addEventListener('DOMContentLoaded', carregarStock);




if (document.getElementById('form-registar-produto')) {
    const uploadBox = document.getElementById('upload-box-trigger');
    const fileInput = document.getElementById('foto-upload');
    
    uploadBox.addEventListener('click', () => fileInput.click());
    
    fileInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                const base64 = event.target.result;
                uploadBox.innerHTML = `<img src="${base64}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">`;
                document.getElementById('produto-imagem-base64').value = base64;
            };
            reader.readAsDataURL(file);
        }
    });

    document.getElementById('form-registar-produto').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const novoProduto = {
            nome: document.getElementById('prod-nome').value,
            plataforma: document.getElementById('prod-plat').value,
            preco: document.getElementById('prod-preco').value,
            estado: document.getElementById('prod-estado').value,
            desc: document.getElementById('prod-desc').value,
            imagem: document.getElementById('produto-imagem-base64').value
        };

        fetch('add_produto.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoProduto)
        })
        .then(res => res.json())
        .then(dados => {
            if (dados.status === 'sucesso') {
                window.location.href = 'produtos.html'; 
            } else {
                alert("Erro: " + dados.mensagem);
            }
        });
    });
}





if (document.getElementById('form-efetuar-venda')) {
    const urlParams = new URLSearchParams(window.location.search);
    const prodId = urlParams.get('id');
    let produtoTarget = null;

    fetch('get_produtos.php')
        .then(res => res.json())
        .then(produtos => {
            produtoTarget = produtos.find(p => p.id == prodId);
            if (produtoTarget) {
                document.getElementById('venda-nome-show').value = produtoTarget.nome;
                document.getElementById('venda-preco-show').value = parseFloat(produtoTarget.preco).toFixed(2);
                if(produtoTarget.imagem) {
                    document.getElementById('venda-foto-show').innerHTML = `<img src="${produtoTarget.imagem}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;">`;
                }
            } else {
                alert("Produto não encontrado no stock!");
                window.location.href = 'produtos.html';
            }
        });

    document.getElementById('form-efetuar-venda').addEventListener('submit', function(e) {
        e.preventDefault();
        if(!produtoTarget) return;

        const taxas = parseFloat(document.getElementById('venda-taxas').value) || 0;
        const total = parseFloat(produtoTarget.preco) + taxas;

        const novaVenda = {
            id: 'REC-' + Date.now().toString().slice(-6),
            data: new Date().toLocaleDateString('pt-PT'),
            produto_nome: produtoTarget.nome,
            produto_preco: parseFloat(produtoTarget.preco),
            taxas: taxas,
            total: total,
            cliente_nome: document.getElementById('venda-cliente-nome').value,
            cliente_email: document.getElementById('venda-cliente-email').value,
            cliente_morada: document.getElementById('venda-cliente-morada').value,
            cliente_nif: document.getElementById('venda-cliente-nif').value
        };

        const vendas = getVendas();
        vendas.push(novaVenda);
        salvarVendas(vendas);



        fetch(`apagar_produto.php?id=${prodId}`)
            .then(() => {
                window.location.href = `recibo.html?id=${novaVenda.id}`;
            });
    });
}



if (document.getElementById('tabela-vendas-body')) {
    const tbody = document.getElementById('tabela-vendas-body');
    const vendas = getVendas();
    
    if (vendas.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 30px;">Ainda não existem vendas concluídas.</td></tr>`;
    } else {
        vendas.forEach(venda => {
            tbody.innerHTML += `
                <tr>
                    <td><strong>${venda.id}</strong></td>
                    <td>${venda.produto_nome}</td>
                    <td>${venda.cliente_nome}</td>
                    <td>${venda.data}</td>
                    <td><strong>${venda.total.toFixed(2)} €</strong></td>
                    <td><button class="btn-primary btn-small" onclick="window.location.href='recibo.html?id=${venda.id}'">Ver Recibo</button></td>
                </tr>`;
        });
    }
}




if (document.getElementById('recibo-conteudo')) {
    const urlParams = new URLSearchParams(window.location.search);
    const vendaId = urlParams.get('id');
    const venda = getVendas().find(v => v.id === vendaId);

    if (venda) {
        document.getElementById('recibo-id').innerText = venda.id;
        document.getElementById('recibo-data').innerText = venda.data;
        document.getElementById('recibo-cliente').innerText = venda.cliente_nome;
        document.getElementById('recibo-nif').innerText = venda.cliente_nif || 'N/A';
        document.getElementById('recibo-morada').innerText = venda.cliente_morada || 'N/A';
        
        document.getElementById('recibo-produto-nome').innerText = venda.produto_nome;
        document.getElementById('recibo-produto-preco').innerText = venda.produto_preco.toFixed(2) + ' €';
        document.getElementById('recibo-taxas').innerText = venda.taxas.toFixed(2) + ' €';
        document.getElementById('recibo-total').innerText = venda.total.toFixed(2) + ' €';
    }
}



if (document.getElementById('graficoFaturacao')) {
    const vendas = getVendas();
    
    let receitaTotal = 0;
    let despesasTotal = 0;
    
    vendas.forEach(v => {
        receitaTotal += v.produto_preco; 
        despesasTotal += v.taxas; 
    });

    document.getElementById('kpi-receita').innerText = receitaTotal.toFixed(2) + ' €';
    document.getElementById('kpi-volume').innerText = vendas.length;
    document.getElementById('kpi-despesas').innerText = despesasTotal.toFixed(2) + ' €';

    const ctx = document.getElementById('graficoFaturacao').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mês Anterior', 'Este Mês', 'Atual (Hoje)'],
            datasets: [{
                label: 'Receita (€)',
                data: [0, 0, receitaTotal],
                borderColor: '#10b981', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderWidth: 3, fill: true, tension: 0.4
            }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
}