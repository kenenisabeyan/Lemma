const express = require('express');
const router = express.Router();
const {
  getFaqs,
  createFaq,
  updateFaq,
  deleteFaq
} = require('../controllers/faqController');
const verifyJWT = require('../middlewares/verifyJWT');

router.get('/', getFaqs);
router.post('/', verifyJWT, verifyJWT.requireAdmin, createFaq);
router.put('/:id', verifyJWT, verifyJWT.requireAdmin, updateFaq);
router.delete('/:id', verifyJWT, verifyJWT.requireAdmin, deleteFaq);

module.exports = router;
