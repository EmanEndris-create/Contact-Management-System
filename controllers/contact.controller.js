const contactModel = require ('../models/contact.model');

const createContact = async (req, res)=>{
  const { first_name, last_name, notes, phone, email, address } = req.body;
  const userId = req.user.id;
  const data = [userId, first_name, last_name, notes, phone, email, address];
  try{
    const contact = await contactModel.createContact(data);

    if(!res){
      res.status(400).json({success:false,message:"contact not added"})}

    console.log('Contact created successfully.');
    return res.status(201).json({message: 'Contact created successfully.', contact});
  }catch(error){
    console.error(error.message);
    return res.status(500).json({error: error.message});
  }
};

const allContacts = async(req, res)=>{
  try{
    const contacts = await contactModel.allContacts(req.user.id);
    console.log('All contacts are displayed successfully.');
    return res.status(200).json({message:'All contacts are displayed successfully.', contacts});
  }catch(error){
    console.error(error.message);
    return res.status(500).json({error: error.message});
  }
};
module.exports = {createContact, allContacts};