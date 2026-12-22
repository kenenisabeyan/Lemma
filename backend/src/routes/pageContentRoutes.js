const express = require('express');
const router = express.Router();
const {
  getAllPageContents,
  getPageContentsByPage,
  upsertPageSectionContent,
  resetPageSectionContent,
  uploadSectionImage,
  listUploadedMedia,
  deleteUploadedMedia
} = require('../controllers/pageContentController');
const verifyJWT = require('../middlewares/verifyJWT');
const upload = require('../middlewares/upload');

router.get('/', getAllPageContents);
router.get('/media', verifyJWT, verifyJWT.requireAdmin, listUploadedMedia);
router.delete('/media/:filename', verifyJWT, verifyJWT.requireAdmin, deleteUploadedMedia);
router.post('/upload-image', verifyJWT, verifyJWT.requireAdmin, upload.single('image'), uploadSectionImage);
router.get('/:pageKey', getPageContentsByPage);
router.put('/:pageKey/:sectionKey', verifyJWT, verifyJWT.requireAdmin, upsertPageSectionContent);
router.delete('/:pageKey/:sectionKey', verifyJWT, verifyJWT.requireAdmin, resetPageSectionContent);

module.exports = router;
