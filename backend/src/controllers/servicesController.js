const prisma = require('../config/db');

const SERVICE_FIELDS = ['title', 'icon', 'summary', 'description', 'features', 'order'];

const pickServiceFields = (body = {}) => {
  const data = {};
  for (const key of SERVICE_FIELDS) {
    if (body[key] !== undefined) {
      data[key] = body[key];
    }
  }
  if (data.features !== undefined && typeof data.features === 'object') {
    data.features = JSON.stringify(data.features);
  }
  if (data.order !== undefined) {
    const ord = Number(data.order);
    data.order = Number.isFinite(ord) ? ord : 0;
  }
  return data;
};

const getServices = async (req, res, next) => {
  try {
    const services = await prisma.service.findMany({
      orderBy: { order: 'asc' }
    });
    res.json({ success: true, services });
  } catch (err) {
    next(err);
  }
};

const createService = async (req, res, next) => {
  try {
    const data = pickServiceFields(req.body);
    if (!data.title || !data.summary) {
      return res.status(400).json({ success: false, message: 'Service title and summary are required.' });
    }
    data.description = data.description || data.summary;
    data.features = data.features || '[]';
    const service = await prisma.service.create({ data });
    res.status(201).json({ success: true, service });
  } catch (err) {
    next(err);
  }
};

const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = pickServiceFields(req.body);
    const service = await prisma.service.update({ where: { id }, data });
    res.json({ success: true, service });
  } catch (err) {
    next(err);
  }
};

const deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.service.delete({ where: { id } });
    res.json({ success: true, message: 'Service deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getServices, createService, updateService, deleteService };
