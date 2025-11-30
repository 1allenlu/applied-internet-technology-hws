import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const User = mongoose.model('User');

const startAuthenticatedSession = (req, user) => {
  return new Promise((fulfill, reject) => {
    req.session.regenerate((err) => {
      if (!err) {
        req.session.user = user; 
        fulfill(user);
      } else {
        reject(err);
      }
    });
  });
};

const endAuthenticatedSession = req => {
  return new Promise((fulfill, reject) => {
    req.session.destroy(err => err ? reject(err) : fulfill(null));
  });
};


const register = async (username, email, password) => {
  // console.log('DEBUG:', { username, email, password, uLen: username.length, pLen: password.length });
  if (username.length < 8 || password.length < 8){
    throw { message: 'USERNAME PASSWORD TOO SHORT' };
  }
  if (await User.findOne({username: username})){
    throw { message: 'USERNAME ALREADY EXISTS' }; 
  }

  const hashedPassword = bcrypt.hashSync(password, 10);
  const newUser = new User({
    username: username,
    email: email, 
    password: hashedPassword
  }); 

  await newUser.save();
  return newUser;
};

const login = async (username, password) => {
  const user = await User.findOne({ username: username });

  if (!user) {
    throw { message: "USER NOT FOUND" };
  }

  if (!bcrypt.compareSync(password, user.password)) {
    throw { message: "PASSWORDS DO NOT MATCH" };
  }

  return user;
};

export{
  startAuthenticatedSession,
  endAuthenticatedSession,
  register,
  login
};
