const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { proteger } = require('../middleware/auth');

const generarToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const usuario = await User.findOne({ email });
    if (!usuario) return res.status(400).json({ mensaje: 'Credenciales inválidas' });
    const passwordValida = await usuario.compararPassword(password);
    if (!passwordValida) return res.status(400).json({ mensaje: 'Credenciales inválidas' });
    if (new Date() > usuario.fechaVencimiento) {
      usuario.estado = 'vencido';
      await usuario.save();
      return res.status(403).json({ mensaje: 'Tu suscripción ha vencido', vencido: true });
    }
    res.json({
      token: generarToken(usuario._id),
      usuario: {
        id: usuario._id, email: usuario.email, nombre: usuario.nombre,
        rol: usuario.rol, accesos: usuario.accesos,
        fechaVencimiento: usuario.fechaVencimiento, linkReferido: usuario.linkReferido
      }
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error del servidor', error: error.message });
  }
});

module.exports = router;