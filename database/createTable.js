const pool = require("./db");

async function createTables() {

  const usersTable = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      first_name VARCHAR(50) NOT NULL,
      last_name VARCHAR(50) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL
    );
  `;

  const contactsTable = `
    CREATE TABLE IF NOT EXISTS contacts (
      id SERIAL PRIMARY KEY,
      user_id INT NOT NULL,
      first_name VARCHAR(50) NOT NULL,
      last_name VARCHAR(50),
      notes TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `;

  const phonesTable = `
    CREATE TABLE IF NOT EXISTS contact_phones (
      id SERIAL PRIMARY KEY,
      contact_id INT NOT NULL,
      phone VARCHAR(20),
      FOREIGN KEY (contact_id) REFERENCES contacts(id) ON DELETE CASCADE
    );
  `;

  const emailsTable = `
    CREATE TABLE IF NOT EXISTS contact_emails (
      id SERIAL PRIMARY KEY,
      contact_id INT NOT NULL,
      email VARCHAR(100),
      FOREIGN KEY (contact_id) REFERENCES contacts(id) ON DELETE CASCADE
    );
  `;

  const addressesTable = `
    CREATE TABLE IF NOT EXISTS contact_addresses (
      id SERIAL PRIMARY KEY,
      contact_id INT NOT NULL,
      address TEXT,
      FOREIGN KEY (contact_id) REFERENCES contacts(id) ON DELETE CASCADE
    );
  `;

  try {
      console.log("Creating tables...");

      await pool.query(usersTable);
      await pool.query(contactsTable);
      await pool.query(phonesTable);
      await pool.query(emailsTable);
      await pool.query(addressesTable);

      console.log("Tables created successfully.");
  } catch (error) {
      console.log("Error creating tables:", error);
  }
}

module.exports = createTables;