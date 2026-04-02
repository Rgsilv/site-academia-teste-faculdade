const form = document.getElementById("formLogin");
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const perfil = document.getElementById("perfil");

const esqueci = document.getElementById("esqueci");
const criar = document.getElementById("criar");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (email.value === "" || senha.value === "" || perfil.value === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (senha.value.length < 6) {
        alert("A senha deve ter pelo menos 6 caracteres!");
        return;
    }

    alert("Formulário Validado com Sucesso!");
});

esqueci.addEventListener("click", function(event) {
    event.preventDefault();
    alert("Funcionalidade de recuperação de senha!");
});

criar.addEventListener("click", function(event) {
    event.preventDefault();
    alert("Funcionalidade de criação de conta!");
});