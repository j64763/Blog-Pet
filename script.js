
const imagens = ["./imagens/cachorro1.jpg", "./imagens/cachorro2.jpg", "./imagens/cachorro3.jpg"];

//addEventListener("evento", funcao);
// () => {}
document.getElementById("btn-galeria").addEventListener("click", () => {
    const galeria = document.getElementById("imagens-galeria");

    galeria.innerHTML = "";//limpa o conteudo anterior

    imagens.forEach((src) => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "Foto de um cachorro";
        galeria.appendChild(img);
    })
})


//pesquisa
// para criar listas usamos um array []
const listaRacas = [
    {
        nome: "Labrador Retriever",
        caracteristica: "Uma das raças mais populares do mundo, o labrador é conhecido por ser amigável, leal e inteligente"
    },
    {
        nome: "Golden Retriever",
        caracteristica: "outro favorito popular, o golden retriever é um cachorro amigável e afetuoso que adora brincar."
    },
    {
        nome: "Poodle",
        caracteristica: "uma raça inteligente e brincalhona, o poodle vem em três tamanhos diferentes e é uma ótima opção para pessoas com alergias."
    },
    {
        nome: "Bulldog Inglês",
        caracteristica: "um cachorro amigável e leal, o bulldog inglês é uma raça tranquila e de baixa energia."
    },
    {
        nome: "Pastor Alemão",
        caracteristica: "uma raça inteligente e corajosa, o pastor alemão é frequentemente usado como cão policial ou de guarda"
    }


];

document.getElementById("campo-filtro").addEventListener("input", (e) => {
    console.log("digitando", e.target.value)
    const valor = e.target.value.toLowerCase();
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    listaRacas
        .filter((raca) => raca.nome.toLowerCase().includes(valor))
        .forEach((raca) => {
            const li = document.createElement("li");
            li.textContent = `${raca.nome} - ${raca.caracteristica}`;
            resultado.appendChild(li);
        });
});