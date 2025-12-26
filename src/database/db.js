import sqlite3 from 'sqlite3';

// 1. Criar e Conectar ao Banco de Dados
const db = new sqlite3.Database('src/database/data.db', (err) => {
    if (err) {
        console.error('Erro ao abrir o banco:', err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite (via configdata).');
    }
});


db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            password TEXT,
            email TEXT UNIQUE,
            name TEXT,
            age INTEGER,
            phone TEXT,
            cpf TEXT UNIQUE
            )`, (err) => {
        if (err) {
            console.error('Erro ao criar tabela:', err.message);
        } else {
            console.log('Tabela "users" verificada/criada com sucesso.');
        }
    });
});

export default db;