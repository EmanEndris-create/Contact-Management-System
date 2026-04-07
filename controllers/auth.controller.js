const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');
const{generateAccessToken, generateRefreshToken} =  require('../utils/token');

const signup = async (req, res)=>{
  try{
    const {first_name, last_name, email, password} = req.body;

    if (!first_name || !last_name || !email || !password) {
    return res.status(400).json({message: 'please fill all required inputs.'});
    }

    const existingUser = await userModel.findUser(email);
    if(existingUser){
      console.log('User already exists.');
      return res.status(400).json({message: 'User already exists.'});
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.createUser(first_name, last_name, email, hashedPassword);

    console.log(' User Signed up successfully');
    res.status(201).json({message: 'User Signed up successfully', user:{
      id: newUser.id,
      first_name: newUser.first_name,
      last_name: newUser.last_name,
      email: newUser.email}
    });
  }catch(error){
    res.status(500).json({ message: 'Server error', error: error.message });
    console.error('Server error', error.message);
  }
};

const signin = async (req, res)=>{
  try{
    const{email, password} = req.body;

    if (!email || !password) {
    return res.status(400).json({message: 'Email and password are required'});
    }

    const user = await userModel.findUser(email);

    if(!user){
      console.log('User not found!');
      return res.status(404).json({message: 'User not found!'});
    }

    const match = await bcrypt.compare(password, user.password);

    if(!match){
      console.log('Incorrect password!');
      return res.status(401).json({message: 'Incorrect password!'});
    }
    
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });

    console.log('User Signed in successfully.');
    res.status(200).json({message: 'User Signed in successfully.', accessToken});
  }catch(error){
    res.status(500).json({ message: 'Server error', error: error.message});
    console.error('Server error', error.message);
  }
};

const refreshToken = async (req, res)=>{
  try{
    const token = req.cookies.refreshToken;

    if(!token){return res.status(401).json({message: "Refresh token not found."});
    }
    const decoded = jwt.verify(token, process.env.REFRESH_TOKEN_SECRET);
    const accessToken = generateAccessToken({
      id: decoded.id
    });
    console.log('refresh token is used.');
    return res.status(200).json({accessToken});

  }catch(error){
    return res.status(403).json({message: "Invalid refresh token."});
  }
};
module.exports = {signup, signin, refreshToken};