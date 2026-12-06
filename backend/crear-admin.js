require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const crearAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Conectado a MongoDB');
    const admin = await User.create({
      email: process.env.ADMIN_EMAIL,
      password: 'AdminJCPro2026!',
      nombre: 'Administrador JC PRO',
      fechaVencimiento: new Date('2099-12-31'),
      rol: 'admin',
      accesos: {
        indicadorTradingView: true, calculadoraExcel: true,
        dashboardWeb: true, scannerZonasClaves: true,
        networkMarketing: true, panelCodigos: true
      }
    });
    console.log('✅ Admin creado:', admin.email);
    console.log('Contraseña: AdminJCPro2026!');
    process.exit();
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

crearAdmin();