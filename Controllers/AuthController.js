const userModel = require("../Models/UserModel");
const jwt = require("jsonwebtoken");

exports.registerUser = async (req, res) => {
  try {
    let userName = req.body.userName;
    let email = req.body.email;
    let password = req.body.password;

    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      res
        .status(409)
        .json({ message: "user with this email id is already registered" });
    } else {
      let newUser = new userModel({ userName, password, email });
      await newUser.save();
      res.status(201).json({ message: "successfully registered", newUser });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};
exports.loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    let existingUser = await userModel.findOne({ email: email });

    if (existingUser) {
      //check password

      if (existingUser.password == password) {
        //login
        let payload = {
          email: existingUser.email,
          userType: existingUser.userType,
        };
        let token = jwt.sign(payload, process.env.jwtSecret);
       if(existingUser.userType=="Admin"){
         res.status(200).json({ message: "successfully loggedin", token,isAdmin:true });
       }else{
         res.status(200).json({ message: "successfully loggedin", token,isAdmin:false });
       }
        console.log(token);
      } else {
        res.status(404).json({ message: "Invalid password" });
      }
    } else {
      res.status(404).json({
        message: "user with this email id is not registered, please register",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};
exports.googleLogin = async (req, res) => {
  try {
    let { userName, email, proPic } = req.body;
    let existingUser = await userModel.findOne({ email: email });
    if (existingUser) {
      //login logic
      let payload = {
        email: existingUser.email,
        userType: existingUser.userType,
      };
      let token = jwt.sign(payload, process.env.jwtSecret);
      res.status(200).json({ message: "successfully loggedin", token });
    } else {
      //register first ,then login logic
      let newUser = new userModel({
        userName,
        email,
        proPic,
        password: "qwertyu",
      });
      await newUser.save();
      let payload = {
        email: newUser.email,
        userType: newUser.userType,
      };
      let token = jwt.sign(payload, process.env.jwtSecret);
      res.status(200).json({ message: "successfully loggedin", token });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};

exports.getUserDetails = async (req, res) => {
  try {
    let email = req.userMail;

    let userDetails = await userModel.findOne({ email: email });
    res.status(200).json(userDetails);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    let { id } = req.params;
    let { userName, password, bio } = req.body;
    let proPic = req.file.filename;
    let updatedUser = await userModel.findByIdAndUpdate(
      { _id: id },
      { userName, password, bio, proPic },
      { new: true },
    );

    res.status(200).json(updatedUser);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in the server" });
  }
};

exports.getAllUsers = async(req,res)=>{
  try {
    console.log("df")
    let allUsers = await userModel.find({userType:'User'}).select('-password')
    res.status(200).json(allUsers)
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "something went wrong in the server" });
  }
}
