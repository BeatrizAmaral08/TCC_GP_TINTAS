import { Cliente } from "../models/Cliente.js";
import { Endereco } from "../models/Endereco.js";
import { Telefone } from "../models/Telefone.js";
import clienteRepository from "../repositories/clienteRepository.js";
import axios from "axios";
import { validarCPF } from "../utils/validarCpf.js";
import { limparNumero } from "../utils/limparNumero.js";

const clienteController = {

    criar: async (req, res) => {

        try {

            const {
                nome,
                cpf,
                email,
                senha,
                telefone,
                cep,
                numero,
                complemento
            } = req.body;

            const cepLimpo = limparNumero(cep);

            if (!validarCPF(cpf)) {

                throw new Error("CPF inválido!");

            }

            // valida o cep com 8 digitos
            const cepRegex = /^[0-9]{8}$/;

            if (!cepRegex.test(cep)) {

                return res.status(400).json({
                    message: 'Verifique o CEP informado'
                });

            }

            const respApi = await axios.get(
                `https://viacep.com.br/ws/${cep}/json/`
            );

            if (respApi.data.erro) {

                return res.status(400).json({
                    message: 'CEP não encontrado na API ViaCEP'
                });

            }

            const endereco = Endereco.criar({

                logradouro: respApi.data.logradouro,

                bairro: respApi.data.bairro,

                cidade: respApi.data.localidade,

                uf: respApi.data.uf,

                cep: cepLimpo,

                numero: numero,

                complemento: complemento

            });

            // valida se telefone é um array
            const telefones = [];

            if (Array.isArray(telefone)) {


                for (let numeroTelefone of telefone) {

                    telefones.push(new Telefone(numeroTelefone));

                }

            } else {

                telefones.push(new Telefone(telefone));

            }

            // agora envia email e senha junto com os dados do cliente
            const cliente = Cliente.criar({

                nome,

                cpf,

                email,

                senha,

                cepLimpo,

                telefone: telefones

            });

            cliente.endereco = endereco;

            const result = await clienteRepository.criar(
                cliente,
                telefones[0],
                endereco
            );

            res.status(201).json({ result });

        } catch (error) {

            console.error(error);

            res.status(500).json({

                message: 'Ocorreu um erro no servidor',

                errorMessage: error.message

            });

        }

    },

    // seleciona um ou mais clientes pelo id dele
    selecionar: async (req, res) => {

        try {

            const { id } = req.params;

            if (id) {

                const cliente = await clienteRepository.buscarPorId(id);


                if (!cliente) {

                    return res.status(404).json({
                        message: 'Cliente não encontrado'
                    });

                }


                return res.status(200).json(cliente);

            }

            const clientes = await clienteRepository.selecionar();

            res.status(200).json(clientes);

        } catch (error) {

            res.status(500).json({

                message: 'Erro ao buscar clientes',

                errorMessage: error.message

            });

        }

    },


    // edita os dados do cliente
    editar: async (req, res) => {

        try {

            const { id } = req.params;

            const {
                nome,
                cpf,
                telefone,
                cep,
                numero,
                complemento
            } = req.body;

            const clienteExistente = await clienteRepository.buscarPorId(id);

            if (!clienteExistente) {

                return res.status(404).json({
                    message: 'Cliente não encontrado'
                });

            }

            let enderecoAtualizado = clienteExistente.endereco;


            if (cep) {

                const cepRegex = /^[0-9]{8}$/;

                if (!cepRegex.test(cep)) {

                    return res.status(400).json({
                        message: 'CEP inválido'
                    });

                }

                const respApi = await axios.get(
                    `https://viacep.com.br/ws/${cep}/json/`
                );


                if (respApi.data.erro) {

                    return res.status(400).json({
                        message: 'CEP não encontrado'
                    });

                }

                enderecoAtualizado = new Endereco(

                    respApi.data.logradouro,

                    respApi.data.bairro,

                    respApi.data.localidade,

                    respApi.data.uf,

                    respApi.data.cep,

                    numero,

                    complemento

                );


                enderecoAtualizado.cep = limparNumero(cep);

            }

            let telefonesAtualizados = clienteExistente.telefone;



            if (telefone) {


                telefonesAtualizados = [];


                if (Array.isArray(telefone)) {


                    for (let numeroTelefone of telefone) {

                        telefonesAtualizados.push(
                            new Telefone(numeroTelefone)
                        );

                    }


                } else {


                    telefonesAtualizados.push(
                        new Telefone(telefone)
                    );

                }

            }

            const clienteAtualizado = {

                nome: nome || clienteExistente.nome,

                cpf: cpf || clienteExistente.cpf

            };

            const result = await clienteRepository.editar(

                id,

                clienteAtualizado,

                telefonesAtualizados[0],

                enderecoAtualizado

            );

            res.status(200).json(result);



        } catch (error) {


            res.status(500).json({

                message: 'Erro ao atualizar cliente',

                errorMessage: error.message

            });


        }

    },



    deletar: async (req, res) => {


        try {

            const { id } = req.params;

            const clienteExistente = await clienteRepository.buscarPorId(id);

            if (!clienteExistente) {


                return res.status(404).json({

                    message: 'Cliente não encontrado'

                });

            }

            await clienteRepository.deletar(id);

            res.status(200).json({

                message: 'Cliente deletado com sucesso'

            });


        } catch (error) {


            res.status(500).json({

                message: 'Erro ao deletar cliente',

                errorMessage: error.message

            });


        }


    }


};



export default clienteController;