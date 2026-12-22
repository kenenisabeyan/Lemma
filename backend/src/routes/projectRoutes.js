const express = require('express');
const router = express.Router();
const {
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject
} = require('../controllers/projectController');
const verifyJWT = require('../middlewares/verifyJWT');
const upload = require('../middlewares/upload');

router.get('/', getProjects);
router.get('/:slug', getProjectBySlug);

router.post('/', verifyJWT, verifyJWT.requireAdmin, upload.single('image'), createProject);
router.put('/:id', verifyJWT, verifyJWT.requireAdmin, upload.single('image'), updateProject);
router.delete('/:id', verifyJWT, verifyJWT.requireAdmin, deleteProject);

module.exports = router;
