class Usuario {
    constructor(nome, dataNascimento, email, senha) {
        this.nome = nome;
        this.dataNascimento = dataNascimento;
        this.email = email;
        this.senha = senha;
        this.ultimoLogin = null;
    }

    exibirDados() {
        console.log("Nome: " + this.nome);
        console.log("Data de nascimento: " + this.dataNascimento);
        console.log("Email: " + this.email);
    }

    alterarSenha(novaSenha) {
        this.senha = novaSenha;
        console.log("Senha alterada com sucesso!");
    }

    alterarEmail(novoEmail) {
        this.email = novoEmail;
        console.log("Email alterado com sucesso!");
    }

    calcularIdade() {
        const anoAtual = new Date().getFullYear();
        const anoNascimento = new Date(this.dataNascimento).getFullYear();
        return anoAtual - anoNascimento;
    }

    fazerLogin() {
        this.ultimoLogin = new Date();
        console.log("Login realizado em: " + this.ultimoLogin);
    }

    saudacao() {
        console.log(`Olá, ${this.nome}! Seja bem-vindo(a).`);
    }
}

module.exports = Usuario;