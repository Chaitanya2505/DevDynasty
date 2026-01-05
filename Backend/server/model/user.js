import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  password: {
    type: String,
    required: true,
    minlength: 8
  },

  // OTP verification
  otp: String,
  otpExpiry: Date,
  isVerified: { type: Boolean, default: false },

  // Authorization
  role: {
    type: String,
    enum: ['customer', 'admin'],
    default: 'customer'
  },

  phone: String,

  savedAddresses: [{
    street: String,
    city: String,
    pincode: String,
    isDefault: { type: Boolean, default: false }
  }],

  resetPasswordToken: String,
  resetPasswordExpire: Date

}, { timestamps: true });


// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});


// Compare password
userSchema.methods.comparePassword = function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
