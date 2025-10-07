const express = require("express");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
const port = 5001;

app.use(cors());
app.use(express.json());

const SECRET_KEY="123456789";

//LOCAL DO ARQUIVO(SIMULA O BANCO DE DADOS)
const localUsuarios = path.join(__dirname,'usuarios.json')

//FUNÇÃO PARA LER O ARQUIVO USUÁRIOS
const consultarUsuarios = ()=>{
    const data = fs.readFileSync(localUsuarios,"utf-8")
    return JSON.parse(data)
}

//FUNÇÃO PARA GRAVAR DADOS NO AQUIVO USUÁRIOS
const salvarUsuarios = (users)=>{
    fs.writeFileSync(localUsuarios,JSON.stringify(users,null,2))
}


app.listen(port,()=>{
    console.log(`Servidor rodando na port http://localhost:${port}`)
})