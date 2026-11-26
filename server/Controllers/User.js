import Users from "../Models/Users.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const signup = async (req, res) => {
  try {
    const {
      fullname,
      username,
      email,
      password,
      bio,
      country,
      state,
      website,
      socialLinks,
      isAdmin,
    } = req.body;

    if (!fullname || !username || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const exist = await Users.findOne({ email });
    if (exist) return res.status(400).json({ message: "User already exists" });

    const existingUsername = await Users.findOne({ username });
    if (existingUsername) {
      return res.status(409).json({
        success: false,
        message:
          "This username is already taken. Please choose another username.",
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new Users({
      fullname,
      username,
      email,
      password: hashedPassword,
      bio,
      country,
      state,
      website,
      socialLinks,
      isAdmin,
    });
    await newUser.save();

    const token = jwt.sign(
      {
        _id: newUser._id,
        fullname: newUser.fullname,
        email: newUser.email,
        isAdmin: newUser.isAdmin,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2d" },
    );
    res.status(200).json({ newUser, token });
  } catch (error) {
    console.log("Signup error:-- ", error);
    res.status(500).json({ message: "Signup Failed" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const user = await Users.findOne({ email });
    if (!user) return res.status(400).json({ message: "User does not exists" });

    const isPassEqual = await bcrypt.compare(password, user.password);
    if (!isPassEqual)
      return res.status(403).json({ message: "Incorrect Password" });

    const token = jwt.sign(
      {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
        isAdmin: user.isAdmin,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2d" },
    );
    res.status(200).json({ user, token, email: user.email });
  } catch (error) {
    res.status(500).json({ message: "Login Failed" });
  }
};

// profile
export const profile = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await Users.findById(userId).select("-password");
    if (!user)
      return res.status(400).json({ message: "User does not exists." });

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Profile Error:--", error });
  }
};

// Edit / Update Profile
export const editProfile = async (req, res) => {
  try {
    const userId = req.user._id;
    const {
      fullname,
      username,
      email,
      bio,
      country,
      state,
      website,
      socialLinks,
    } = req.body;

    const existingUsername = await Users.findOne({
      username,
      _id: { $ne: userId },
    });

    if (existingUsername) {
      return res.status(409).json({
        success: false,
        message:
          "This username is already taken. Please choose another username.",
      });
    }

    const updatedUser = await Users.findByIdAndUpdate(
      userId,
      { fullname, username, email, bio, country, state, website, socialLinks },
      { returnDocument: "after" },
    );

    const updatedToken = jwt.sign(
      {
        _id: updatedUser._id,
        fullname: updatedUser.fullname,
        email: updatedUser.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2d" },
    );

    res.status(200).json({
      message: "Profle updated successfully",
      success: true,
      user: updatedUser,
      token: updatedToken,
    });
  } catch (error) {
    res.status(500).json({ message: "Profile Error:--", error });
  }
};

// delete account
export const deleteAccount = async (req, res) => {
  try {
    const userId = req.user._id;

    const deletedUser = await Users.findByIdAndDelete(userId);

    if (!deletedUser)
      return res.status(400).json({ message: "User does not exist" });

    res.status(200).json(deletedUser);
  } catch (error) {
    res.status(500).json({ message: "Delete Account error:--", error });
  }
};
