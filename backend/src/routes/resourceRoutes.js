const express = require('express');
const router = express.Router();
const {
  getResources,
  createResource,
  updateResource,
  deleteResource,
  downloadResource
} = require('../controllers/resourceController');
const verifyJWT = require('../middlewares/verifyJWT');
const upload = require('../middlewares/upload');

router.get('/', getResources);
router.get('/:id/download', downloadResource);
router.post('/', verifyJWT, verifyJWT.requireAdmin, upload.single('file'), createResource);
router.put('/:id', verifyJWT, verifyJWT.requireAdmin, upload.single('file'), updateResource);
router.delete('/:id', verifyJWT, verifyJWT.requireAdmin, deleteResource);

module.exports = router;
