import { connection } from "../configs/Database.js";

const usuarioRepository = {

criar: async (usuario) => {
    const conn = await connection.getConnection();

    try {

        const sql = `
            INSERT INTO usuarios (email, senha)
            VALUES (?, ?)
        `;

        const values = [
            usuario.email,
            usuario.senha
        ];


        const [result] = await conn.execute(sql, values);


        return {
            idUsuario: result.insertId,
            email: usuario.email
        };


    } catch (error) {

        throw error;

    } finally {

        conn.release();

    }
},



buscarPorEmail: async (email) => {

    const sql = `
        SELECT * 
        FROM usuarios 
        WHERE email = ?
    `;


    const [rows] = await connection.execute(
        sql,
        [email]
    );


    return rows.length > 0 ? rows[0] : null;

}


};


export default usuarioRepository;