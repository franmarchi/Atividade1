const Usuario = require("./src/User");

const usuario1 = new Usuario(
    "Francielly Marchi",
    "1998-03-10",
    "francielly@email.com",
    "123456"
);

usuario1.saudacao();
usuario1.exibirDados();
usuario1.fazerLogin();

console.log("Idade:", usuario1.calcularIdade());

usuario1.alterarEmail("novoemail@email.com");
usuario1.alterarSenha("novaSenha123");