const pool = require('../database/db');

const createUser = async(first_name, last_name, email, password) =>{
  const insertCmd = `INSERT INTO users (first_name, last_name, email, password)
  VALUES ($1, $2, $3, $4)
  RETURNING *;
  `;
  const values = [first_name, last_name, email, password];
  const result = await pool.query(insertCmd, values);
  return result.rows[0];
};

const findUser = async(email)=>{
  const findEmailCmd = `SELECT * FROM users WHERE email = $1;`;
  const result = await pool.query(findEmailCmd, [email]);
  return result.rows[0];
};

module.exports ={createUser, findUser};