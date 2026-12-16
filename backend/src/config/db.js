const {MongoClient} = require('mongodb')

//testestaaasfsdf

// Url
const url = "mongodb+srv://luvsscorpius:January18Th*@cluster0.xlf2lsa.mongodb.net/"

const Mongo = async () => {
    try {
        const client = await MongoClient.connect(url)
        console.log('Conectado ao banco de dados')

        const db = client.db('usuarios')


        return db
    } catch (error) {
        console.error('Erro ao se conectar ao banco de dados: ', error)
    }
}

module.exports = Mongo
