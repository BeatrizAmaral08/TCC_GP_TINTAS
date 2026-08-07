export class Usuario {

    #id;
    #email;
    #senha;
    #dataCad;

    constructor(pEmail, pSenha, pId = null) {

        this.id = pId;
        this.email = pEmail;
        this.senha = pSenha;
        this.#dataCad = new Date();

    }

    get id() {
        return this.#id;
    }
    set id(value) {

        this.#validarId(value);
        this.#id = value;

    }

    get email() {

        return this.#email;

    }

    set email(value) {

        if (!value || !value.includes("@")) {

            throw new Error("E-mail inválido");

        }

        this.#email = value.toLowerCase();

    }

    get senha() {

        return this.#senha;

    }

    set senha(value) {

        if (!value || value.length < 6) {

            throw new Error(
                "A senha deve possuir no mínimo 6 caracteres"
            );

        }

        this.#senha = value;

    }

    get dataCad() {

        return this.#dataCad;

    }

    #validarId(value) {

        if (
            value !== null &&
            value !== undefined &&
            value <= 0
        ) {

            throw new Error(
                "Verifique o ID informado"
            );

        }

    }

    static criar(dados) {

        return new Usuario(
            dados.email,
            dados.senha
        );

    }

}