let amigos = [];

let listaDeAmigos = document.getElementById("listaAmigos");

function adicionarAmigo() {
    let amigoInput = document.getElementById("amigo").value;
    if (amigoInput === 0 | amigoInput === null) {
        alert("Por favor, insira um nome válido.")
    }
    else {
        amigos.push(amigoInput);
        listaDeAmigos.innerHTML += `<li>${amigoInput}</li>`;
    }
    document.getElementById("amigo").value = ""; 
}

function sortearAmigo() {
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    limite = amigos.length - 1;

    amigoSorteado = Math.round(Math.random() * limite, 0);
    resultado.innerHTML += `<li>O amigo secreto sorteado é: ${amigos[amigoSorteado]}!</li>`;
}

