
// --- Função para analisar o formato estrito h x 10^a ---
function parseStrictScientific(str) {
    str = str.trim();
    const regex = /^([+-]?\d+(\.\d+)?) x 10\^([+-]?\d+)$/;
    const match = str.match(regex);
    if (!match) return null;
    return {
        mantissa: parseFloat(match[1]),
        exponent: parseInt(match[3], 10)
    };
}

// --- Função para normalizar números científicos ---
function normalize(scientific) {
    let m = scientific.mantissa;
    let e = scientific.exponent;

    if (m === 0) return { mantissa: 0, exponent: 0 };

    const sign = m < 0 ? -1 : 1;
    m = Math.abs(m);

    while (m >= 10) {
        m /= 10;
        e += 1;
    }

    while (m < 1) {
        m *= 10;
        e -= 1;
    }

    return { mantissa: sign * m, exponent: e };
}

// --- Função para converter objeto científico em string ---
function toScientificString(scientific, sig = 5) {
    const normalized = normalize(scientific);
    return normalized.mantissa.toPrecision(sig) + ' x 10^' + normalized.exponent;
}

// --- Operações Matemáticas ---
function addScientific(a, b) {
    const expMax = Math.max(a.exponent, b.exponent);
    const mA = a.mantissa * Math.pow(10, a.exponent - expMax);
    const mB = b.mantissa * Math.pow(10, b.exponent - expMax);
    return normalize({ mantissa: mA + mB, exponent: expMax });
}

function subScientific(a, b) {
    const expMax = Math.max(a.exponent, b.exponent);
    const mA = a.mantissa * Math.pow(10, a.exponent - expMax);
    const mB = b.mantissa * Math.pow(10, b.exponent - expMax);
    return normalize({ mantissa: mA - mB, exponent: expMax });
}

function mulScientific(a, b) {
    return normalize({ mantissa: a.mantissa * b.mantissa, exponent: a.exponent + b.exponent });
}

function divScientific(a, b) {
    if (b.mantissa === 0) return null;
    return normalize({ mantissa: a.mantissa / b.mantissa, exponent: a.exponent - b.exponent });
}

// --- Função de cálculo ---
function calcular() {
    const val1Str = document.getElementById('entrada1').value;
    const val2Str = document.getElementById('entrada2').value;
    const operacao = document.getElementById('operacao').value;
    const mensagem = document.getElementById('mensagem');
    const sig = 5; // Limite de 5 casas significativas

    const val1 = parseStrictScientific(val1Str);
    const val2 = parseStrictScientific(val2Str);

    if (!val1 || !val2) {
        mensagem.textContent = '❌ Formato inválido! Use exatamente h x 10^a';
        mensagem.className = 'msg erro';
        return;
    }

    let resultado = null;

    switch (operacao) {
        case 'add':
            resultado = addScientific(val1, val2);
            break;
        case 'sub':
            resultado = subScientific(val1, val2);
            break;
        case 'mul':
            resultado = mulScientific(val1, val2);
            break;
        case 'div':
            resultado = divScientific(val1, val2);
            if (!resultado) {
                mensagem.textContent = '❌ Divisão por zero!';
                mensagem.className = 'msg erro';
                return;
            }
            break;
        default:
            mensagem.textContent = '❌ Operação inválida!';
            mensagem.className = 'msg erro';
            return;
    }

    mensagem.textContent = '✅ Resultado: ' + toScientificString(resultado, sig);
    mensagem.className = 'msg ok';
}

// --- Função para limpar campos ---
function limpar() {
    document.getElementById('entrada1').value = '';
    document.getElementById('entrada2').value = '';
    document.getElementById('mensagem').textContent = '';
}

// --- Event Listeners ---
document.getElementById('calcular').addEventListener('click', calcular);
document.getElementById('limpar').addEventListener('click', limpar);
