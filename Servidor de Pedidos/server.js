const express = require(`express`);

const server = express();

const PORT = 8081;

server.listen(PORT, ()=>{
    console.log(`Esse Servidor é de Pedidos, está rodando na porta ${PORT} `)
})