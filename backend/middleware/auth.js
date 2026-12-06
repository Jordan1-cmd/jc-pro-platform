const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.proteger = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) return res.status(401).json({ mensaje: 'No autorizado' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = await User.findById(decoded.id).select('-password');
    if (!req.usuario) return res.status(401).json({ mensaje: 'Usuario no encontrado' });
    next();
  } catch (error) {
    return res.status(401).json({ mensaje: 'Token inválido' });
  }
};

exports.soloAdmin = (req, res, next) => {
  if (req.usuario && req.usuario.rol === 'admin') next();
  else res.status(403).json({ mensaje: 'Acceso solo para administrador' });
};