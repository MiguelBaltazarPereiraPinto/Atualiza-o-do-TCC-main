const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nome: String,
  email: String,
  idade: Number,
});

module.exports = mongoose.model('User', userSchema);
