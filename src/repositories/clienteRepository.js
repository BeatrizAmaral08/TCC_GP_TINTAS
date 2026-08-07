import { connection } from "../configs/Database.js";

const clienteRepository = {

    criar: async (cliente, telefone, endereco) => {

        const conn = await connection.getConnection();

        try {

            await conn.beginTransaction();

            const sqlCliente = `
                INSERT INTO clientes 
                (nome, cpf, email, senha) 
                VALUES (?, ?, ?, ?)
            `;

            const valuesCliente = [
                cliente.nome,
                cliente.cpf,
                cliente.email,
                cliente.senha
            ];

            const [rowsCliente] = await conn.execute(
                sqlCliente,
                valuesCliente
            );

            const sqlEndereco = `
                INSERT INTO enderecos 
                (idCliente, cep, logradouro, numero, complemento, bairro, cidade, uf) 
                VALUES (?,?,?,?,?,?,?,?)
            `;

            const valuesEndereco = [
                rowsCliente.insertId,
                endereco.cep,
                endereco.logradouro,
                endereco.numero,
                endereco.complemento,
                endereco.bairro,
                endereco.cidade,
                endereco.uf
            ];

            const [rowsEndereco] = await conn.execute(
                sqlEndereco,
                valuesEndereco
            );

            const sqlTelefone = `
                INSERT INTO telefones 
                (idCliente, telefone) 
                VALUES (?,?)
            `;

            const valuesTelefone = [
                rowsCliente.insertId,
                telefone.numero
            ];

            const [rowsTelefone] = await conn.execute(
                sqlTelefone,
                valuesTelefone
            );

            await conn.commit();


            return {
                rowsCliente,
                rowsEndereco,
                rowsTelefone
            };

        } catch (error) {

            await conn.rollback();
            throw error;

        } finally {

            conn.release();
        }

    },

    selecionar: async () => {

        const conn = await connection.getConnection();

        try {

            const [clientes] = await conn.execute(
                'SELECT * FROM clientes'
            );

            for (let cliente of clientes) {

                const [telefones] = await conn.execute(
                    'SELECT telefone FROM telefones WHERE idCliente = ?',
                    [cliente.idCliente]
                );

                const [enderecos] = await conn.execute(
                    'SELECT cep, logradouro, numero, complemento, bairro, cidade, uf FROM enderecos WHERE idCliente = ?',
                    [cliente.idCliente]
                );

                cliente.telefones = telefones;

                cliente.enderecos = enderecos;
            }

            return clientes;

        } catch(error) {
            throw error;

        } finally {

            conn.release();
        }

    },

    editar: async (id, cliente, telefone, endereco) => {

        const conn = await connection.getConnection();

        try {

            await conn.beginTransaction();

            const sqlCliente = `
                UPDATE clientes 
                SET nome = ?, cpf = ?, email = ?, senha = ?
                WHERE idCliente = ?
            `;

            const valuesCliente = [
                cliente.nome,
                cliente.cpf,
                cliente.email,
                cliente.senha,
                id
            ];

            await conn.execute(
                sqlCliente,
                valuesCliente
            );

            const sqlEndereco = `
                UPDATE enderecos 
                SET cep = ?, 
                    logradouro = ?, 
                    numero = ?, 
                    complemento = ?, 
                    bairro = ?, 
                    cidade = ?, 
                    uf = ?
                WHERE idCliente = ?
            `;

            const valuesEndereco = [

                endereco.cep,
                endereco.logradouro,
                endereco.numero,
                endereco.complemento,
                endereco.bairro,
                endereco.cidade,
                endereco.uf,
                id

            ];

            await conn.execute(
                sqlEndereco,
                valuesEndereco
            );

            const sqlTelefone = `
                UPDATE telefones 
                SET telefone = ?
                WHERE idCliente = ?
            `;

            const valuesTelefone = [
                telefone.numero,
                id
            ];

            await conn.execute(
                sqlTelefone,
                valuesTelefone
            );

            await conn.commit();

            return {
                message: "Cliente atualizado com sucesso"
            };

        } catch(error) {

            await conn.rollback();

            throw error;

        } finally {

            conn.release();

        }

    },

    buscarPorId: async (id) => {

        const sql = `
            SELECT * 
            FROM clientes 
            WHERE idCliente = ?
        `;

        const [rows] = await connection.execute(
            sql,
            [id]
        );

        return rows.length > 0 ? rows[0] : null;

    },

    deletar: async (id) => {

        const conn = await connection.getConnection();

        try {

            await conn.beginTransaction();

            await conn.execute(
                'DELETE FROM telefones WHERE idCliente = ?',
                [id]
            );

            await conn.execute(
                'DELETE FROM enderecos WHERE idCliente = ?',
                [id]
            );

            await conn.execute(
                'DELETE FROM clientes WHERE idCliente = ?',
                [id]
            );

            await conn.commit();

            return {
                message: "Cliente deletado com sucesso"
            };

        } catch(error) {

            await conn.rollback();

            throw error;

        } finally {

            conn.release();

        }

    }

};

export default clienteRepository;