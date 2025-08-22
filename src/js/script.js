// Boas-vindas
window.onload = () => {
    alert("Bem-vindo(a) ao site interativo de Tecnologias Web e JavaScript! 🚀");
    const titulo = document.getElementById('titulo');
    titulo.classList.add('blink'); // título piscando
};

// Seção 1: Alterar texto
function mudarTexto() {
    document.getElementById('texto').innerText = "Texto alterado com sucesso! 🎉";
}

// Seção 2: Contador animado
let count = 0;
function contar() {
    count++;
    const contador = document.getElementById('contador');
    let valor = 0;
    const intervalo = setInterval(() => {
        valor++;
        contador.innerText = valor;
        if(valor === count) clearInterval(intervalo);
    }, 50);
}

// Seção 3: Animação de cores de fundo
let intervaloCor;
function iniciarAnimacao() {
    const cores = ['#FF5733', '#33FF57', '#3357FF', '#F3FF33', '#FF33F6', '#33FFF3'];
    intervaloCor = setInterval(() => {
        const corAleatoria = cores[Math.floor(Math.random() * cores.length)];
        document.body.style.backgroundColor = corAleatoria;
    }, 500);
}
function pararAnimacao() {
    clearInterval(intervaloCor);
    document.body.style.backgroundColor = '#f0f0f0';
}

// Seção 4: Exibir data e hora
function mostrarData() {
    const agora = new Date();
    document.getElementById('dataHora').innerText = agora.toLocaleString();
}

// Seção 5: Somar dois números
function somar() {
    const n1 = parseFloat(document.getElementById('num1').value) || 0;
    const n2 = parseFloat(document.getElementById('num2').value) || 0;
    document.getElementById('resultado').innerText = n1 + n2;
}

// Seção 6: Validação de formulário
function validarNome() {
    const nome = document.getElementById('nome').value.trim();
    const msg = document.getElementById('mensagem');
    if(nome.length < 3) {
        msg.innerText = "Nome muito curto! 😅";
        msg.style.color = "red";
    } else {
        msg.innerText = `Olá, ${nome}! 😎`;
        msg.style.color = "green";
    }
}
