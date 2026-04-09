const form = document.getElementById("form")
const erro = document.getElementById("erro")
const lista = document.getElementById("lista")

let doadores = []

form.addEventListener("submit", function(e){
    e.preventDefault()

    erro.textContent = ""

    let nome = document.getElementById("nome").value.trim()
    let email = document.getElementById("email").value.trim()
    let idade = parseInt(document.getElementById("idade").value)
    let peso = parseFloat(document.getElementById("peso").value)
    let tipo = document.getElementById("tipo").value
    let telefone = document.getElementById("telefone").value.trim()
    let cidade = document.getElementById("cidade").value.trim()
    let estado = document.getElementById("estado").value.trim()

    if(nome.split(" ").length < 2){
        erro.textContent = "Digite nome e sobrenome"
        return
    }

    if(!email.includes("@") || !email.includes(".")){
        erro.textContent = "Email inválido"
        return
    }

    if(idade < 16){
        erro.textContent = "Idade mínima é 16"
        return
    }

    if(peso < 50){
        erro.textContent = "Peso mínimo é 50kg"
        return
    }

    if(tipo === ""){
        erro.textContent = "Selecione o tipo sanguíneo"
        return
    }

    if(!/^\d+$/.test(telefone)){
        erro.textContent = "Telefone só pode ter números"
        return
    }

    if(!nome || !email || !cidade || !estado){
        erro.textContent = "Preencha todos os campos"
        return
    }

    let doador = {
        nome: nome,
        email: email,
        idade: idade,
        peso: peso,
        tipoSanguineo: tipo,
        telefone: telefone,
        cidade: cidade,
        estado: estado
    }

    doadores.push(doador)

    console.log(doadores)

    mostrar()

    form.reset()
})

function mostrar(){
    lista.innerHTML = ""

    doadores.forEach(d => {
        lista.innerHTML += `
        <p>${d.nome} - ${d.tipoSanguineo}</p>
        `
    })
}