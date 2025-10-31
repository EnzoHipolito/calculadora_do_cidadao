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
    
    respostaF.innerHTML = ''
    
    valorFinal = ((1+(juros / 100))**meses)*capitalAtual
    
    resposta.innerHTML += `<br>O resultado é de: ${valorFinal}`
}

//Fórmula Sn=(1 + j)*(((1 + j)^n-1)/j)*p
function depositosRegulares(){
    let meses = Number(document.getElementById('meses').value)
    let juros = Number(document.getElementById('juros').value)
    let valorDeposito = Number(document.getElementById('depositoRegular').value)
    let valorFinal = 0

    respostaD.innerHTML = ''
    
    valorFinal = (1 + (juros / 100))*(((1 + (juros / 100))**meses-1)/j)*valorDeposito
    
    respostaD.innerHTML += `Valor do deposito ${valorFinal}`
}
