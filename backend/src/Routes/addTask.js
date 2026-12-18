
const express = require('express')
const router = express.Router()
const Mongo = require('../config/db')
const { ObjectId } = require('mongodb')

router.put('/:user', async (req, res) => {
    try {
        const { user } = req.params

        console.log('ID recebido:', user)

        // Verificando se o ID é válido
        if (!ObjectId.isValid(user)) {
            return res.status(400).json({
                error: 'ID do usuário inválido',
                receivedId: user
            })
        }

        const userId = new ObjectId(user)
        const novaTarefa = req.body

        const db = await Mongo()

        const result = await db.collection('usuarios').updateOne(
            { _id: userId },
            { $push: { tasks: novaTarefa } }
        )

        if (result.matchedCount === 0) {
            return res.status(404).json({
                error: 'Usuário não encontrado'
            })
        }

        console.log('Tarefa adicionada com sucesso')

        return res.status(201).json({
            message: 'Tarefa adicionada com sucesso'
        })

    } catch (error) {
        console.error('Erro ao adicionar tarefa:', error)

        return res.status(500).json({
            error: 'Erro interno ao adicionar tarefa'
        })
    }
})

module.exports = router
