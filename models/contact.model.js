const pool = require ('../database/db');

const createContact = async (data)=>{
  const[userId, firstName, lastName, notes, phone, email, address]=data;
  const insertContact =`INSERT INTO contacts (user_id, first_name, last_name, notes)
  VALUES ($1, $2, $3, $4)
  RETURNING *;`;
  const insertPhone = `INSERT INTO contact_phones(contact_id,phone)
  VALUES($1,$2)`;
  const insertEmail = `INSERT INTO contact_emails(contact_id,email)
  VALUES($1,$2)`;
  const insertAddress = `INSERT INTO contact_addresses(contact_id,address)
  VALUES($1,$2)`;

  const value1 = [userId, firstName, lastName||null, notes||null];
  
  const contactResult  = await pool.query(insertContact, value1);
  const contact = contactResult.rows[0];
  if(phone){
    const value2 = [contact.id, phone];
    const phoneResult  = await pool.query(insertPhone, value2);
  }
  if(email){
    const value3 = [contact.id, email];
    const emailResult  = await pool.query(insertEmail, value3);
  }
  if(address){
    const value4 = [contact.id, address];
    const addressResult  = await pool.query(insertAddress, value4);
  }
  
  return {...contact, phone: phone || null, email: email || null, address: address || null};
};

const allContacts = async (userId)=>{
  const searchCmd = `SELECT c.id, c.user_id, c.first_name, c.last_name, c.notes, cp.phone, ce.email, ca.address
  FROM contacts c
  LEFT JOIN contact_phones cp
    ON c.id = cp.contact_id
  LEFT JOIN contact_emails ce
    ON c.id = ce.contact_id
  LEFT JOIN contact_addresses ca
    ON c.id = ca.contact_id
  WHERE c.user_id = $1
  ORDER BY c.first_name ASC;`;
  const result = await pool.query(searchCmd, [userId]);
  return result.rows;
};

module.exports = {createContact, allContacts};
