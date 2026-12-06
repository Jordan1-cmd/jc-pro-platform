const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { proteger, soloAdmin } = require('../middleware/auth');

router.use(proteger);
router.use(soloAdmin);

router.post('/registro-cliente', async (req, res) => {
  try {
    const { email, password, nombre, mesesSuscripcion = 1, accesos = {} } = req.body;
    const fechaVencimiento = new Date();
    fechaVencimiento.setMonth(fechaVencimiento.getMonth() + parseInt(mesesSuscripcion));
    const linkReferido = `https://jcpro.com/?ref=${email.replace('@', '_').replace('.', '-')}`;
    const nuevoUsuario = await User.create({
      email, password, nombre, fechaVencimiento,
      accesos: {
        indicadorTradingView: accesos.indicadorTradingView || false,
        calculadoraExcel: accesos.calculadoraExcel || false,
        dashboardWeb: accesos.dashboardWeb || false,
        scannerZonasClaves: accesos.scannerZonasClaves || false,
        networkMarketing: accesos.networkMarketing || false,
        panelCodigos: accesos.panelCodigos || false
      },
      linkReferido, rol: 'cliente'
    });
    res.status(201).json({ mensaje: '✅ Cliente registrado', cliente: nuevoUsuario });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al registrar', error: error.message });
  }
});

router.get('/clientes', async (req, res) => {
  try {
    const clientes = await User.find({ rol: 'cliente' }).select('-password').sort({ fechaRegistro: -1 });
    const clientesConInfo = clientes.map(c => {
      const hoy = new Date();
      const diasRestantes = Math.ceil((c.fechaVencimiento - hoy) / (1000 * 60 * 60 * 24));
      return { ...c.toObject(), diasRestantes, vencido: diasRestantes < 0 };
    });
    res.json({ total: clientesConInfo.length, clientes: clientesConInfo });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener clientes' });
  }
});

router.put('/cliente/:id', async (req, res) => {
  try {
    const { accesos, mesesRenovacion } = req.body;
    const cliente = await User.findById(req.params.id);
    if (!cliente) return res.status(404).json({ mensaje: 'Cliente no encontrado' });
    if (accesos) cliente.accesos = { ...cliente.accesos, ...accesos };
    if (mesesRenovacion) {
      const nuevaFecha = new Date(cliente.fechaVencimiento);
      nuevaFecha.setMonth(nuevaFecha.getMonth() + parseInt(mesesRenovacion));
      cliente.fechaVencimiento = nuevaFecha;
      cliente.estado = 'activo';
    }
    await cliente.save();
    res.json({ mensaje: '✅ Cliente actualizado', cliente });
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar' });
  }
});

router.delete('/cliente/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ mensaje: '✅ Cliente eliminado' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar' });
  }
});

module.exports = router;