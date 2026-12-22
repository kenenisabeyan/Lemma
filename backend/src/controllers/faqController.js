const prisma = require('../config/db');

const getFaqs = async (req, res, next) => {
  try {
    const { category } = req.query;
    const where = {};
    if (category && category !== 'All') {
      where.category = category;
    }
    const faqs = await prisma.faq.findMany({
      where,
      orderBy: { order: 'asc' }
    });
    res.json({ success: true, faqs });
  } catch (err) {
    next(err);
  }
};

const FAQ_FIELDS = ['question', 'answer', 'category', 'order'];

const pickFaqFields = (body = {}) => {
  const data = {};
  for (const key of FAQ_FIELDS) {
    if (body[key] !== undefined) {
      data[key] = body[key];
    }
  }
  if (data.order !== undefined) {
    const ord = Number(data.order);
    data.order = Number.isFinite(ord) ? ord : 0;
  }
  return data;
};

const createFaq = async (req, res, next) => {
  try {
    const data = pickFaqFields(req.body);
    if (!data.question || !data.answer) {
      return res.status(400).json({ success: false, message: 'FAQ question and answer are required.' });
    }
    const faq = await prisma.faq.create({ data });
    res.status(201).json({ success: true, faq });
  } catch (err) {
    next(err);
  }
};

const updateFaq = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = pickFaqFields(req.body);
    const faq = await prisma.faq.update({ where: { id }, data });
    res.json({ success: true, faq });
  } catch (err) {
    next(err);
  }
};

const deleteFaq = async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.faq.delete({ where: { id } });
    res.json({ success: true, message: 'FAQ deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getFaqs,
  createFaq,
  updateFaq,
  deleteFaq
};
