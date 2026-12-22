const express = require('express');
const router = express.Router();
const { submitInquiry, getInquiries, updateInquiryStatus, deleteInquiry } = require('../controllers/contactController');
const verifyJWT = require('../middlewares/verifyJWT');

router.post('/', submitInquiry);
router.get('/', verifyJWT, verifyJWT.requireAdmin, getInquiries);
router.patch('/:id/status', verifyJWT, verifyJWT.requireAdmin, updateInquiryStatus);
router.delete('/:id', verifyJWT, verifyJWT.requireAdmin, deleteInquiry);

module.exports = router;
