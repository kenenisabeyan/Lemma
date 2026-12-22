const express = require('express');
const router = express.Router();
const { getServices, createService, updateService, deleteService } = require('../controllers/servicesController');
const verifyJWT = require('../middlewares/verifyJWT');

router.get('/', getServices);
router.post('/', verifyJWT, verifyJWT.requireAdmin, createService);
router.put('/:id', verifyJWT, verifyJWT.requireAdmin, updateService);
router.delete('/:id', verifyJWT, verifyJWT.requireAdmin, deleteService);

module.exports = router;
