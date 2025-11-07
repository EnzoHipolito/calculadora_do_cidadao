let respostaV = document.getElementById('respostaV')
let respostaF = document.getElementById('respostaF')
let respostaD = document.getElementById('respostaD')

function navegar(pagina) {
    document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"))
    document.getElementById(pagina).classList.add("active")
    history.pushState({ pagina }, "", `#${pagina}`)
}

//Fórmula Sn=((1+j)^n)*q0
function valorFuturo(){
    let meses = Number(document.getElementById('meses').value)
    let juros = Number(document.getElementById('juros').value)
    let capitalAtual = Number(document.getElementById('capitalAtual').value)
    let valorFinal = 0
    
    respostaV.innerHTML = ''
    console.log(meses)
    
    valorFinal = ((1+(juros / 100))**meses)*capitalAtual
    
    respostaV.innerHTML += `<br>O resultado é de: ${valorFinal}`
}

//Fórmula Sn=(1 + j)*(((1 + j)^n-1)/j)*p
function depositosRegulares(){
    let mesesA = Number(document.getElementById('mesesA').value)
    let jurosA = Number(document.getElementById('jurosA').value)
    let valorDeposito = Number(document.getElementById('depositoRegular').value)
    let valorFinal = 0

    console.log(mesesA)

    respostaD.innerHTML = ''
    
    valorFinal = (1 + (jurosA / 100))*(((1 + (jurosA / 100))**mesesA-1)/jurosA)*valorDeposito
    
    respostaD.innerHTML += `Valor do deposito ${valorFinal}`
}

//Fórmula q0=(((1-(1+j)^-n))/j)*p
function financiamento(){
    let mesesF = Number(document.getElementById('mesesF').value)
    let jurosF = Number(document.getElementById('jurosF').value)
    let prestacao = Number(document.getElementById('prestacao').value)
    let valorFinal = 0

    console.log(mesesF)

    respostaF.innerHTML = ''
    
    valorFinal = (((1 - (1 + jurosF)^-mesesF))/jurosF)*prestacao
    
    respostaF.innerHTML += `Valor do deposito ${valorFinal}`
}

function limpar(){
    document.querySelectorAll("input").forEach(input => {
        input.value = "";
    });
    
    respostaF.innerHTML = ''
    respostaD.innerHTML = ''
    respostaV.innerHTML = ''
}
 