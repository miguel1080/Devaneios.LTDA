import express from 'express';
import cors from 'cors';
import db from './database/db.js';



const port = 3000;
const app = express();

app.use(express.json());
app.use(cors());













app.post('/cadastro', (req, res) => {
    const { password, email, name, age, phone, cpf } = req.body;
    const query = `INSERT INTO users (password, email, name, age, phone, cpf) VALUES (?, ?, ?, ?, ?, ?)`;


    db.run(query, [password, email, name, age, phone, cpf], (err) => {
        if (err) {
            console.error(err.message);
            if (err.message.includes('UNIQUE')) {
                return res.status(400).json({ message: "Email ou CPF já cadastrados." });
            }
            return res.status(500).json({ message: "Erro ao cadastrar usuário." });
        }
        
      
        res.status(201).json({ message: "Usuário cadastrado com sucesso!"});
    });
});










app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const query = `SELECT * FROM users WHERE email = ? AND password = ?`;

    db.get(query, [email, password], (err, row) => {
        if (err) {
            console.error(err.message);
            return res.status(500).json({ message: "Erro interno no servidor." });
        }

        if (row) {res.status(200).json({ 
                  message: "Login realizado com sucesso!",
                  user: {
                      id: row.id,
                      name: row.name,
                      email: row.email,
                      entrar : true }
                  });

        } else {res.status(401).json({ message: "Email ou senha incorretos.",
                user: {
                    entrar : false }
                  });
        }
    });
});










app.get('/', (req, res) => {
  const query = `SELECT * FROM users`;
  db.all(query,[], (err, rows) => {
    if (err) {
      console.error(err.message);
      return res.status(400).send('Erro ao buscar dados: ' + err.message);
    }

    res.json(rows);
  });
});













app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});