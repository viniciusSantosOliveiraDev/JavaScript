const express = require('express') // Importando a dependencia do express para a variavel express
const OngController = require('./controllers/OngController') // Importando o arquivo de conexao com o banco de dados
const IncidentController = require('./controllers/IncidentController') // Importando o arquivo de conexao com o banco de dados
const ProfileController = require('./controllers/ProfileController') // Importando o arquivo de conexao com o banco de dados
const SessionController = require('./controllers/SessionController') // Importando o arquivo de conexao com o banco de dados

const routes = express.Router() // Criando a variavel routes para armazenar as rotas

routes.post('/sessions', SessionController.create) // Criando a rota de criacao de ONGs e chamando a funcao create do OngController

//Criando a Rota da minha aplicacao
// Rota de Listagem de ONGs
routes.get('/ongs', OngController.index) // Criando a rota de listagem de ONGs e chamando a funcao index do OngController
//Criando a Rota da minha aplicacao
// Definindo sendo a rota raiz com a "/"
routes.post('/ongs', OngController.create) // Criando a rota de criacao de ONGs e chamando a funcao create do OngController

routes.get('/profile', ProfileController.index) // Criando a rota de criacao de Incidents e chamando a funcao create do IncidentController

routes.get('/incidents', IncidentController.index) // Criando a rota de criacao de Incidents e chamando a funcao create do IncidentController 
routes.post('/incidents', IncidentController.create) // Criando a rota de criacao de Incidents e chamando a funcao create do IncidentController 
routes.delete('/incidents/:id', IncidentController.delete) // Criando a rota de criacao de Incidents e chamando a funcao create do IncidentController


//Exportando as rotas para o arquivo index.js
module.exports = routes