const prisma = require('../config/db');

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
    imageUrl: `/uploads/${req.file.filename}`
  });
};

module.exports = {
  getAllPageContents,
  getPageContentsByPage,
  upsertPageSectionContent,
  resetPageSectionContent,
  uploadSectionImage
};
