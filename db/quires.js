const pool = require('./pool');
require('dotenv').config();

const schema = process.env.SCHEMA_NAME;

async function getAllUsers() {
    const { rows } = await pool.query(`SELECT * FROM ${schema}.users`);
    return rows;
}

async function getAllFiles() {
    const { rows } = await pool.query(`SELECT * FROM ${schema}.files`);
    return rows;
}

async function findUserByUsername(username) {
    const { rows } = await pool.query(`SELECT * FROM ${schema}.users WHERE username = ($1)`, [username]);
    return rows[0];
}

async function findUserById(id) {
    const { rows } = await pool.query(`SELECT * FROM ${schema}.users WHERE id = ($1)`, [id]);
    return rows[0];
}

async function createUser(username, password) {
    const { rows } = await pool.query(`INSERT INTO ${schema}.users (username, password) VALUES ($1, $2)`, [username, password]);
    return rows;
}

async function addFile(file, fileContent, username) {
    const { rows } = await pool.query(`INSERT INTO ${schema}.files (filename, content, userid) VALUES ($1, $2, $3)`, [file.filename, fileContent, username.id]);
    return rows;
}

async function findUserFiles(user) {
    const { rows } = await pool.query(`SELECT * FROM ${schema}.files WHERE userid = ($1)`, [user.id]);
    return rows;
}

async function findFileById(id) {
    const { rows } = await pool.query(`SELECT * FROM ${schema}.files WHERE id = ($1)`, [id]);
    return rows[0];
}

module.exports = {
    findUserByUsername,
    findUserById,
    createUser,
    getAllUsers,
    addFile,
    getAllFiles,
    findUserFiles,
    findFileById
}