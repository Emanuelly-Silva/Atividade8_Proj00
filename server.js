const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())
app.use(express.static('public'))

class User {
    constructor(id, name, email, age) {
        this.id = id
        this.name = name
        this.email = email
        this.age = age
    }
}

class UserController {
    constructor() {
        this.users = []
        this.currentId = 1
    }

    create(req, res) {
        const { name, email, age } = req.body

        if (!name || !email || !age) {
            return res.status(400).json({ message: 'Dados inválidos' })
        }

        const user = new User(this.currentId++, name, email, age)
        this.users.push(user)

        res.status(201).json({
            message: 'Usuário cadastrado com sucesso',
            data: user
        })
    }

    findAll(req, res) {
        res.json({
            count: this.users.length,
            data: this.users
        })
    }
}

const controller = new UserController()

app.post('/api/users', (req, res) => controller.create(req, res))
app.get('/api/users', (req, res) => controller.findAll(req, res))

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000')
})
