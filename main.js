const numeroSenha = document.querySelector('.parametro-senha__texto');
let tamanhoSenha = 12;
numeroSenha.textContent = tamanhoSenha;

const letrasMaiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const letrasMinusculas = 'abcdefghijklmnopqrstuvwxyz';
const numeros = '0123456789';
const simbolos = '!@#$%&*?';

const botoes = document.querySelectorAll('.parametro-senha__botao');
const campoSenha = document.querySelector('#campo-senha');
const checkboxes = document.querySelectorAll('.checkbox');

botoes[0].onclick = diminuiTamanho;
botoes[1].onclick = aumentaTamanho;

checkboxes.forEach(function(caixinha) {
    caixinha.onclick = geraSenha;
});

function diminuiTamanho() {
    if (tamanhoSenha > 1) {
        tamanhoSenha = tamanhoSenha - 1;
        numeroSenha.textContent = tamanhoSenha;
        geraSenha();
    }
}

function aumentaTamanho() {
    tamanhoSenha = tamanhoSenha + 1;
    numeroSenha.textContent = tamanhoSenha;
    geraSenha();
}

function geraSenha() {
    let alfabeto = '';

    if (checkboxes[0].checked) {
        alfabeto = alfabeto + letrasMaiusculas;
    }
    if (checkboxes[1].checked) {
        alfabeto = alfabeto + letrasMinusculas;
    }
    if (checkboxes[2].checked) {
        alfabeto = alfabeto + numeros;
    }
    if (checkboxes[3].checked) {
        alfabeto = alfabeto + simbolos;
    }

    if (alfabeto.length == 0) {
        campoSenha.value = 'marque alguma coisa';
        document.querySelector('.entropia').textContent = '0';
        document.querySelector('.forca').className = 'forca';
        return;
    }

    let senha = '';

    for (let i = 0; i < tamanhoSenha; i++) {
        let sorteado = Math.floor(Math.random() * alfabeto.length);
        senha = senha + alfabeto[sorteado];
    }

    campoSenha.value = senha;
    classificaSenha(alfabeto.length);
}

function classificaSenha(tamanhoAlfabeto) {
    let entropia = tamanhoSenha * Math.log2(tamanhoAlfabeto);
    let barra = document.querySelector('.forca');

    barra.className = 'forca';

    if (entropia > 57) {
        barra.classList.add('forte');
    } else if (entropia > 35) {
        barra.classList.add('media');
    } else {
        barra.classList.add('fraca');
    }

    let dias = (2 ** Math.floor(entropia)) / (100e6 * 60 * 60 * 24);

    if (dias < 0.01) {
        document.querySelector('.entropia').textContent = 'quase nada';
    } else {
        document.querySelector('.entropia').textContent = dias.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
    }
}

geraSenha();
