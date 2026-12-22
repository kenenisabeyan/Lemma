const prisma = require('../config/db');

const TESTIMONIAL_FIELDS = ['clientName', 'clientRole', 'clientCompany', 'avatarUrl', 'content', 'rating', 'isFeatured', 'order'];

const pickTestimonialFields = (body = {}, file = null, isCreate = false) => {
  const data = {};
  for (const key of TESTIMONIAL_FIELDS) {
    if (body[key] !== undefined) {
      data[key] = body[key];
    }
  }
  if (data.rating !== undefined) {
    const num = Number(data.rating);
    data.rating = Number.isFinite(num) ? Math.min(5, Math.max(1, Math.round(num))) : 5;
  }
  if (data.order !== undefined) {
    const ord = Number(data.order);
    data.order = Number.isFinite(ord) ? ord : 0;
  }
  if (data.isFeatured !== undefined || isCreate) {
    data.isFeatured = data.isFeatured === undefined ? true : (data.isFeatured === true || data.isFeatured === 'true');
  }
  if (file) {
    data.avatarUrl = `/uploads/${file.filename}`;
  }
  return data;
};

const getTestimonials = async (req, res, next) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { order: 'asc' }
    });
    res.json({ success: true, testimonials });
  } catch (err) {
    next(err);
  }
};

const createTestimonial = async (req, res, next) => {
  try {
    const data = pickTestimonialFields(req.body, req.file, true);
    if (!data.clientName || !data.content) {
      return res.status(400).json({ success: false, message: 'Client name and endorsement content are required.' });
    }
    data.clientRole = data.clientRole || '';
    data.clientCompany = data.clientCompany || '';
    const testimonial = await prisma.testimonial.create({ data });
    res.status(201).json({ success: true, testimonial });
  } catch (err) {
    next(err);
  }
};

const updateTestimonial = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = pickTestimonialFields(req.body, req.file, false);
    const testimonial = await prisma.testimonial.update({ where: { id }, data });
    res.json({ success: true, testimonial });
  } catch (err) {
    next(err);
  }
};

const deleteTestimonial = async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.testimonial.delete({ where: { id } });
    res.json({ success: true, message: 'Testimonial deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTestimonials, createTestimonial, updateTestimonial, deleteTestimonial };
