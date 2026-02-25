
const imagens  = ["./imagens/cachorro1.jpg", "./imagens/cachorro2.jpg", "./imagens/cachorro3.jpg"];

//addEventListener("evento", funcao);
// () => {}
document.getElementById("btn-galeria").addEventListener("click", () => {
    const galeria = document.getElementById("imagens-galeria");

    galeria.innerHTML = "";//limpa o conteudo anterior

    imagens.forEach((src)=> {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "Foto de um cachorro";
        galeria.appendChild(img);
    })
} )



