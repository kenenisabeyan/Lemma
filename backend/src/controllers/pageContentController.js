const fs = require('fs');
const path = require('path');
const prisma = require('../config/db');

const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');
const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg', '.ico']);
const VIDEO_EXTENSIONS = new Set(['.mp4', '.webm', '.mov']);

const classifyMediaKind = (ext) => {
  if (IMAGE_EXTENSIONS.has(ext)) return 'image';
  if (VIDEO_EXTENSIONS.has(ext)) return 'video';
  return 'file';
};

const parseJsonSafe = (raw) => {
  if (!raw || typeof raw !== 'string') return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

const getAllPageContents = async (req, res, next) => {
  try {
    const records = await prisma.pageContent.findMany({
      orderBy: [{ pageKey: 'asc' }, { sectionKey: 'asc' }]
    });

    const contents = {};
    for (const rec of records) {
      if (!contents[rec.pageKey]) contents[rec.pageKey] = {};
      contents[rec.pageKey][rec.sectionKey] = parseJsonSafe(rec.data);
    }

    res.json({ success: true, contents, records });
  } catch (err) {
    next(err);
  }
};

const getPageContentsByPage = async (req, res, next) => {
  try {
    const { pageKey } = req.params;
    const records = await prisma.pageContent.findMany({
      where: { pageKey },
      orderBy: { sectionKey: 'asc' }
    });

    const sections = {};
    for (const rec of records) {
      sections[rec.sectionKey] = parseJsonSafe(rec.data);
    }

    res.json({ success: true, pageKey, sections, records });
  } catch (err) {
    next(err);
  }
};

const upsertPageSectionContent = async (req, res, next) => {
  try {
    const { pageKey, sectionKey } = req.params;
    if (!pageKey || !sectionKey) {
      return res.status(400).json({ success: false, message: 'pageKey and sectionKey are required.' });
    }

    const incoming = req.body && typeof req.body.data === 'object' && req.body.data !== null
      ? req.body.data
      : req.body;

    if (!incoming || typeof incoming !== 'object' || Array.isArray(incoming)) {
      return res.status(400).json({ success: false, message: 'Section data must be a JSON object.' });
    }

    const serialized = JSON.stringify(incoming);
    const record = await prisma.pageContent.upsert({
      where: { pageKey_sectionKey: { pageKey, sectionKey } },
      update: { data: serialized },
      create: { pageKey, sectionKey, data: serialized }
    });

    res.json({
      success: true,
      pageKey,
      sectionKey,
      data: parseJsonSafe(record.data),
      record
    });
  } catch (err) {
    next(err);
  }
};

const resetPageSectionContent = async (req, res, next) => {
  try {
    const { pageKey, sectionKey } = req.params;
    await prisma.pageContent.deleteMany({
      where: { pageKey, sectionKey }
    });
    res.json({ success: true, message: 'Section content reset to default.' });
  } catch (err) {
    next(err);
  }
};

const uploadSectionImage = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Image file is required.' });
  }
  return res.status(201).json({
    success: true,
    filename: req.file.filename,
    imageUrl: `/uploads/${req.file.filename}`
  });
};

const listUploadedMedia = async (req, res, next) => {
  try {
    await fs.promises.mkdir(UPLOADS_DIR, { recursive: true });
    const entries = await fs.promises.readdir(UPLOADS_DIR, { withFileTypes: true });
    const files = [];

    for (const entry of entries) {
      if (!entry.isFile() || entry.name.startsWith('.')) continue;
      const ext = path.extname(entry.name).toLowerCase();
      const fullPath = path.join(UPLOADS_DIR, entry.name);
      const stat = await fs.promises.stat(fullPath);
      files.push({
        filename: entry.name,
        url: `/uploads/${entry.name}`,
        kind: classifyMediaKind(ext),
        ext: ext.replace(/^\./, '').toUpperCase(),
        sizeBytes: stat.size,
        updatedAt: stat.mtime.toISOString()
      });
    }

    files.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    res.json({ success: true, files });
  } catch (err) {
    next(err);
  }
};

const deleteUploadedMedia = async (req, res, next) => {
  try {
    const rawName = String(req.params.filename || '');
    const safeName = path.basename(rawName);
    if (!safeName || safeName !== rawName || safeName.startsWith('.')) {
      return res.status(400).json({ success: false, message: 'Invalid media filename.' });
    }

    const targetPath = path.resolve(UPLOADS_DIR, safeName);
    if (!targetPath.startsWith(UPLOADS_DIR + path.sep)) {
      return res.status(400).json({ success: false, message: 'Invalid media path.' });
    }

    try {
      const stat = await fs.promises.stat(targetPath);
      if (!stat.isFile()) {
        return res.status(404).json({ success: false, message: 'Media file not found.' });
      }
      await fs.promises.unlink(targetPath);
      return res.json({ success: true, deleted: safeName });
    } catch (err) {
      if (err && err.code === 'ENOENT') {
        return res.status(404).json({ success: false, message: 'Media file not found.' });
      }
      throw err;
    }
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllPageContents,
  getPageContentsByPage,
  upsertPageSectionContent,
  resetPageSectionContent,
  uploadSectionImage,
  listUploadedMedia,
  deleteUploadedMedia
};
