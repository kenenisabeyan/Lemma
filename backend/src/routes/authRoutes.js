const express = require('express');
const router = express.Router();
const { login, getMe, register, changePassword, updateEmail } = require('../controllers/authController');
const verifyJWT = require('../middlewares/verifyJWT');

router.post('/login', login);
router.post('/register', verifyJWT, verifyJWT.requireAdmin, register);
router.put('/password', verifyJWT, changePassword);
router.put('/email', verifyJWT, updateEmail);
router.get('/me', verifyJWT, getMe);

module.exports = router;
