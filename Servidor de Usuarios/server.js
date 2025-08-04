const express = require(`express`);

const serverUsuarios = express();

const PORT = 8081;

serverUsuarios.listen(PORT, ()=>{
    console.log(`Esse é o servidor é de Usuarios`)
})