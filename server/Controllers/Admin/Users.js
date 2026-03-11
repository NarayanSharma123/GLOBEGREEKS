import Users from "../../Models/Users.js";
import jwt from "jsonwebtoken";

export const GetUserDataByAdmin = async (req, res) => {
  try {
    const user = await Users.find().select("-password");
    if (!user)
      return res.status(400).json({ message: "User does not exists." });

    res.status(200).json(user);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Fetch user data by admin error:--", error });
  }
};

export const UpdateUserDataByAdmin = async (req, res) => {
  try {
    const id = req.params.id;
    const { fullname, email } = req.body;

    if (!fullname || !email)
      return res.status(400).json({ message: "All Fields are required!" });

    const updateUser = await Users.findByIdAndUpdate(
      id,
      { fullname, email },
      { returnDocument: "after" },
    );
    if (!updateUser) return res.status(400).json({ message: "User not found" });

    const token = jwt.sign(
      {
        _id: updateUser._id,
        fullname: updateUser.fullname,
        email: updateUser.email,
      },
      process.env.JWT_SECRET,
      { expiresIn: "2d" },
    );
    res.status(200).json({
      message: "Successfull Updated User",
      success: true,
      user: updateUser,
      token,
      email: updateUser.email,
    });
  } catch (error) {
    res.status(500).json({
      message: "Update User Data Error",
      error: error.message,
    });
  }
};

export const deleteAccount = async (req, res) => {
  try {
    const id = req.params.id;

    const deletedUser = await Users.findByIdAndDelete(id);

    if (!deletedUser)
      return res.status(400).json({ message: "User does not exist" });

    res.status(200).json(deletedUser);
  } catch (error) {
    res.status(500).json({ message: "Delete account error:--", error });
  }
};

// user growth chart monthly
export const UserGrowthChart = async (req, res) => {
  try {
    const users = await Users.find();
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const growth = {};

    users.forEach((user) => {
      const monthIndex = new Date(user.createdAt).getMonth();
      const month = months[monthIndex];

      growth[month] = (growth[month] || 0) + 1;
    });

    const result = Object.keys(growth).map((month) => ({
      month,
      users: growth[month],
    }));

    res
      .status(200)
      .json({ message: "Successfully user growth data fetched", result });
  } catch (error) {
    res.status(500).json({ message: "Fetch User Growth Chart Error", error });
  }
};

// user growth chart by Days
export const UserGrowthChartbyDay = async (req, res) => {
  try {
    const users = await Users.find();

    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    const growth = {
      Sun: 0,
      Mon: 0,
      Tue: 0,
      Wed: 0,
      Thu: 0,
      Fri: 0,
      Sat: 0,
    };

    users.forEach((user) => {
      const dayIndex = new Date(user.createdAt).getDay();
      const dayName = days[dayIndex];

      growth[dayName] += 1;
    });

    const result = days.map((day) => ({
      day,
      users: growth[day],
    }));

    res.status(200).json({
      message: "Successfully user growth data by day fetched",
      result,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Fetch User Growth by day Chart Error", error });
  }
};
