const express = require('express');
const router = express.Router();
const { getInsights, getInsightBySlug, createInsight, updateInsight, deleteInsight } = require('../controllers/insightsController');
const verifyJWT = require('../middlewares/verifyJWT');
const upload = require('../middlewares/upload');

router.get('/', getInsights);
router.get('/:slug', getInsightBySlug);
router.post('/', verifyJWT, verifyJWT.requireAdmin, upload.single('image'), createInsight);
router.put('/:id', verifyJWT, verifyJWT.requireAdmin, upload.single('image'), updateInsight);
router.delete('/:id', verifyJWT, verifyJWT.requireAdmin, deleteInsight);

module.exports = router;
