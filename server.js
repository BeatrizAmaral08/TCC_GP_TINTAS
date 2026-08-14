import express from 'express';
import clienteRoutes from './src/routes/clienteRoutes.js';
import usuarioRoutes from './src/routes/usuarioRoutes.js';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/cliente', clienteRoutes);
app.use('/usuario', usuarioRoutes);

app.listen(process.env.SERVER_PORT, () => {
    console.log(`Servidor rodando em: http://localhost:${process.env.SERVER_PORT}`);
});