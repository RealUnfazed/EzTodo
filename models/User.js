const mongoose = require("mongoose");
const bcryptor = require("../controllers/bcryptController");

const usersSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  joined_at: { type: Date, required: false, default: Date.now() },
});

usersSchema.methods.comparePassword = function (password) {
  return bcryptor.compareKey(password, this.password);
};

const users = mongoose.model("users", usersSchema);

module.exports = users;
