const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  nombre: { type: String, default: 'Cliente JC PRO' },
  fechaRegistro: { type: Date, default: Date.now },
  fechaVencimiento: { type: Date, required: true },
  estado: { type: String, enum: ['activo', 'vencido', 'suspendido'], default: 'activo' },
  accesos: {
    indicadorTradingView: { type: Boolean, default: false },
    calculadoraExcel: { type: Boolean, default: false },
    dashboardWeb: { type: Boolean, default: false },
    scannerZonasClaves: { type: Boolean, default: false },
    networkMarketing: { type: Boolean, default: false },
    panelCodigos: { type: Boolean, default: false }
  },
  linkReferido: { type: String, default: '' },
  rol: { type: String, enum: ['cliente', 'admin'], default: 'cliente' }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.compararPassword = async function(passwordIngresada) {
  return await bcrypt.compare(passwordIngresada, this.password);
};

module.exports = mongoose.model('User', userSchema);