export class Cliente {

    #id;
    #nome;
    #cpf;
    #email;
    #senha;
    #dataCad;


    // armazena CPFs já cadastrados
    static cpfsCadastrados = [];


    constructor(
        pNome,
        pCpf = null,
        pEmail = null,
        pSenha = null,
        pId = null
    ) {

        this.id = pId;
        this.nome = pNome;
        this.cpf = pCpf;
        this.email = pEmail;
        this.senha = pSenha;
        this.#dataCad = new Date();

    }


    // GET E SET

    get id() {
        return this.#id;
    }

    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }


    get nome() {
        return this.#nome;
    }

    set nome(value) {

        this.validarNome(value);

        this.#nome = value.trim();

    }


    get cpf() {
        return this.#cpf;
    }

    set cpf(value) {

        const cpfLimpo = value.replace(/\D/g, '');

        this.#cpf = cpfLimpo;


        if (!Cliente.cpfsCadastrados.includes(cpfLimpo)) {

            Cliente.cpfsCadastrados.push(cpfLimpo);

        }

    }


    // NOVO - EMAIL

    get email() {
        return this.#email;
    }


    set email(value) {

        if (!value || !value.includes("@")) {

            throw new Error("E-mail inválido");

        }

        this.#email = value.toLowerCase();

    }



    // NOVO - SENHA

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



    validarNome(value) {

        if (
            !value ||
            value.trim().length < 3 ||
            value.trim().length > 100
        ) {

            throw new Error(
                'Nome deve ter entre 3 e 100 caracteres'
            );

        }

        return true;

    }



    #validarId(value) {

        if (
            value !== null &&
            value !== undefined &&
            value <= 0
        ) {

            throw new Error(
                'Verifique o ID informado'
            );

        }

    }



    static criar(dados) {

        return new Cliente(

            dados.nome,
            dados.cpf,
            dados.email,
            dados.senha

        );

    }

}