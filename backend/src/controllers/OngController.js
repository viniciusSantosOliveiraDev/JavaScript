const crypto = require('crypto') // Importando a dependencia do crypto para a variavel crypto
const connection = require('../database/connection') //Importando o arquivo de conexao com o banco de dados

module.exports = {
    async index (request, response) {
        const ongs = await connection('ongs').select('*')
    
        return response.json(ongs)
    },

    async create(request, response) {
        const { name, email, whatsapp, city, uf } = request.body

        const id = crypto.randomBytes(4).toString('HEX')

        await connection('ongs').insert({
            id,
            name,
            email,
            whatsapp,
            city,
            uf
        }).then(() => {
            return response.json({ id })
        })

        return response.json()
    }
};