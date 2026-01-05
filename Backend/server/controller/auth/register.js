import User from '../models/user.js';
import sendOtp from '../utils/sendOtp.js';

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    const existingUser = await User.findOne({ email, isVerified: true });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists'
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes

    await User.findOneAndUpdate(
      { email },
      {
        name,
        email,
        password, // hashed by schema hook
        otp,
        otpExpiry,
        isVerified: false
      },
      { upsert: true, new: true }
    );

    await sendOtp(email, otp);

    res.status(200).json({
      success: true,
      message: 'OTP sent via Gmail API'
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
};

export default register;
