import { Usuario } from "../models/Usuario.js";
import usuarioRepository from "../repositories/usuarioRepository.js";
import bcrypt from "bcrypt";

const usuarioController = {

criar: async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                message: "Email e senha são obrigatórios"
            });
        }

        const usuarioExistente = await usuarioRepository.buscarPorEmail(email);

        if (usuarioExistente) {
            return res.status(400).json({
                message: "Usuário já cadastrado"
            });
        }

        const senhaCriptografada = await bcrypt.hash(senha, 10);

        const usuario = Usuario.criar({
            email,
            senha: senhaCriptografada
        });

        const result = await usuarioRepository.criar(usuario);

        res.status(201).json({
            message: "Usuário cadastrado com sucesso",
            usuario: result
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Erro ao cadastrar usuário",
            errorMessage: error.message
        });
    }
},


login: async (req, res) => {
    try {
        const { email, senha } = req.body;

        if (!email || !senha) {
            return res.status(400).json({
                message: "Email e senha são obrigatórios"
            });
        }

        const usuario = await usuarioRepository.buscarPorEmail(email);

        if (!usuario) {
            return res.status(404).json({
                message: "Usuário não encontrado"
            });
        }

        const senhaValida = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaValida) {
            return res.status(401).json({
                message: "Senha incorreta"
            });
        }

        res.status(200).json({
            message: "Login realizado com sucesso",
            usuario: {
                id: usuario.idUsuario,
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

export default usuarioController;""