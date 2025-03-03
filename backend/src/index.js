
const express = require('express') //Importando a dependencia do express para a variavel express
const routes = require('./routes') //Importando as rotas do arquivo routes.js // utilizando o ./ para informar que esta na mesma pasta
const cors = require('cors') //Importando a dependencia do cors para a variavel cors

const app = express() //criado a aplicacao aonde vai ter toda a configuracao

app.use(cors()) //Informando para a aplicacao que ela vai utilizar o cors
app.use(express.json()) //Informando para a aplicacao que ela vai utilizar o formato json

//Utilizando as rotas
//Todas as rotas que estao no arquivo routes.js vao ser utilizadas
//O app.use tem que ser abaixo do app.use(express.json()) para que ele consiga pegar o corpo da requisicao
app.use(routes)
app.listen(3333)//Mandando a aplicacao ouvir a porta 3333
