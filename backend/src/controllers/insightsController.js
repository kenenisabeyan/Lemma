const prisma = require('../config/db');

const INSIGHT_FIELDS = ['title', 'slug', 'category', 'excerpt', 'content', 'readTime', 'imageUrl', 'isFeatured', 'publishedAt'];

const pickInsightFields = (body = {}, file = null, isCreate = false) => {
  const data = {};
  for (const key of INSIGHT_FIELDS) {
    if (body[key] !== undefined) {
      data[key] = body[key];
    }
  }
  if (data.isFeatured !== undefined || isCreate) {
    data.isFeatured = data.isFeatured === true || data.isFeatured === 'true';
  }
  if (file) {
    data.imageUrl = `/uploads/${file.filename}`;
  }
  return data;
};

const buildUniqueSlug = async (rawTitle, customSlug, excludeId = null) => {
  const base = (customSlug || rawTitle || 'technical-insight')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '') || 'technical-insight';

  let candidate = base;
  let counter = 1;
  while (true) {
    const existing = await prisma.insight.findUnique({ where: { slug: candidate } });
    if (!existing || existing.id === excludeId) return candidate;
    counter += 1;
    candidate = `${base}-${counter}`;
  }
};

const getInsights = async (req, res, next) => {
  try {
    const insights = await prisma.insight.findMany({
      orderBy: { publishedAt: 'desc' }
    });
    res.json({ success: true, insights });
  } catch (err) {
    next(err);
  }
};

const getInsightBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    let insight = await prisma.insight.findUnique({ where: { slug } });
    if (!insight) {
      insight = await prisma.insight.findUnique({ where: { id: slug } });
    }
    if (!insight) {
      return res.status(404).json({ success: false, message: 'Insight article not found' });
    }
    res.json({ success: true, insight });
  } catch (err) {
    next(err);
  }
};

const createInsight = async (req, res, next) => {
  try {
    const data = pickInsightFields(req.body, req.file, true);
    if (!data.title || !data.excerpt) {
      return res.status(400).json({ success: false, message: 'Article title and excerpt are required.' });
    }
    data.slug = await buildUniqueSlug(data.title, data.slug);
    data.content = data.content || data.excerpt;
    const insight = await prisma.insight.create({ data });
    res.status(201).json({ success: true, insight });
  } catch (err) {
    next(err);
  }
};

const updateInsight = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = pickInsightFields(req.body, req.file, false);
    if (data.slug) {
      data.slug = await buildUniqueSlug(data.title, data.slug, id);
    }
    const insight = await prisma.insight.update({ where: { id }, data });
    res.json({ success: true, insight });
  } catch (err) {
    next(err);
  }
};

const deleteInsight = async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.insight.delete({ where: { id } });
    res.json({ success: true, message: 'Insight deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getInsights, getInsightBySlug, createInsight, updateInsight, deleteInsight };
