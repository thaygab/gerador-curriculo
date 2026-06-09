/* =========================
   BOTÃO GERAR CURRÍCULO
========================= */

/*
    Procuramos o botão pelo ID
    e ficamos "escutando" o clique.
*/
document.getElementById("gerarBtn").addEventListener("click", function () {


/* =========================
  Habilidades
========================= */


/*
    Captura as habilidades
    digitadas pelo usuário.
*/
const habilidades =
    document.getElementById("habilidades").value;

/*
    Atualiza a área
    de habilidades.
*/
document.getElementById(
    "previewHabilidades"
).textContent = habilidades;

    /* =========================
       CAPTURAR DADOS DO FORMULÁRIO
    ========================== */

    /*
        Pegamos o valor digitado
        em cada campo.
    */
    const nome = document.getElementById("nome").value;

    const email = document.getElementById("email").value;

    const endereco = document.getElementById("endereco").value;

    const telefone = document.getElementById("telefone").value;

    const objetivo = document.getElementById("objetivo").value;

    const formacao = document.getElementById("formacao").value;

    const experiencia = document.getElementById("experiencia").value;

    const foto = document.getElementById("foto");


    /* =========================
       ATUALIZAR A PRÉVIA
    ========================== */

    /*
        Alteramos o conteúdo dos
        elementos da prévia.
    */

    document.getElementById("previewNome").textContent = nome;

    document.getElementById("previewEmail").textContent = email;

    document.getElementById("previewTelefone").textContent = telefone;

    document.getElementById("previewEndereco").textContent = endereco;

    document.getElementById("previewObjetivo").textContent = objetivo;

    document.getElementById("previewFormacao").textContent = formacao;

    document.getElementById("previewExperiencia").textContent = experiencia;


    /* =========================
   FOTO DE PERFIL
========================= */

if (foto.files.length > 0) {

    const leitor = new FileReader();

    leitor.onload = function (evento) {

        document.getElementById("previewFoto").src =
            evento.target.result;

    };

    leitor.readAsDataURL(foto.files[0]);

}

});

/* =========================
   GERAR PDF
========================= */

document.getElementById("pdfBtn").addEventListener("click", () => {
    window.print();

});

/* =========================
   TROCAR MODELOS
========================= */

/*
    Pegamos a área do currículo
    para alterar sua aparência.
*/
const curriculo =
    document.querySelector(".curriculo");

/*
    Quando clicar no botão
    "Modelo Clássico".
*/
document.getElementById("classico")
.addEventListener("click", () => {

    /*
        Remove todos os modelos
        existentes.
    */
    curriculo.classList.remove(
        "moderno",
        "dark"
    );

    /*
        Adiciona o modelo clássico.
    */
    curriculo.classList.add("classico");

});

/*
    Quando clicar no botão
    "Modelo Moderno".
*/
document.getElementById("moderno")
.addEventListener("click", () => {

    /*
        Remove os outros modelos.
    */
    curriculo.classList.remove(
        "classico",
        "dark"
    );

    /*
        Ativa o modelo moderno.
    */
    curriculo.classList.add("moderno");

});

/*
    Quando clicar no botão
    "Modelo Dark".
*/
document.getElementById("dark")
.addEventListener("click", () => {

    /*
        Remove os outros modelos.
    */
    curriculo.classList.remove(
        "classico",
        "moderno"
    );

    /*
        Ativa o tema escuro.
    */
    curriculo.classList.add("dark");

});

/* =========================
   MODELO INICIAL
========================= */

/*
    Quando a página abrir,
    o currículo começará
    no modelo clássico.
*/
curriculo.classList.add("classico");