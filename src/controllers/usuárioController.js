import usuarioRepository from "../repositories/usuarioRepository.js";
import bcrypt from "bcrypt";

const usuarioController = {

    login: async (req, res) => {
        try {

            const { email, senha } = req.body;

            // verifica se os campos foram preenchidos
            if (!email || !senha) {
                return res.status(400).json({
                    message: "E-mail e senha são obrigatórios"
                });
            }


            // busca o usuário pelo email
            const usuario = await usuarioRepository.buscarPorEmail(email);


            // verifica se o usuário existe
            if (!usuario) {
                return res.status(404).json({
                    message: "Usuário não encontrado"
                });
            }


            // compara a senha digitada com a senha cadastrada
            const senhaValida = await bcrypt.compare(
                senha,
                usuario.senha
            );


            if (!senhaValida) {
                return res.status(401).json({
                    message: "Senha incorreta"
                });
            }


            // retorna dados do usuário autenticado
            res.status(200).json({

                message: "Login realizado com sucesso",

                usuario: {
                    id: usuario.id,
                    nome: usuario.nome,
                    email: usuario.email
                }

            });


        } catch (error) {

            console.error(error);

            res.status(500).json({

                message: "Erro ao realizar login",

                errorMessage: error.message

            });

        }
    }

};


export default usuarioController;