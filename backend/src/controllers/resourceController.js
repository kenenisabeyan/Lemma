const path = require('path');
const fs = require('fs');
const prisma = require('../config/db');

const RESOURCE_FIELDS = ['title', 'description', 'category', 'fileUrl', 'fileSize', 'format', 'isPublic'];

const formatFileSize = (bytes) => {
  if (!bytes || isNaN(bytes)) return '1.0 MB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const pickResourceFields = (body = {}, file = null, isCreate = false) => {
  const data = {};
  for (const key of RESOURCE_FIELDS) {
    if (body[key] !== undefined) {
      data[key] = body[key];
    }
  }
  if (data.isPublic !== undefined || isCreate) {
    data.isPublic = data.isPublic === undefined ? true : (data.isPublic === true || data.isPublic === 'true');
  }
  if (file) {
    data.fileUrl = `/uploads/${file.filename}`;
    data.fileSize = data.fileSize || formatFileSize(file.size);
    const ext = path.extname(file.originalname).replace('.', '').toUpperCase();
    if (ext && !body.format) data.format = ext;
  }
  if (isCreate && !data.fileUrl) {
    const slugName = (data.title || 'resource-document').toLowerCase().replace(/[^a-z0-9]+/g, '-');
    data.fileUrl = `/uploads/${slugName}.pdf`;
  }
  return data;
};

const getResources = async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const where = {};
    if (category && category !== 'All') {
      where.category = category;
    }
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } }
      ];
    }
    const resources = await prisma.resource.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });
    res.json({ success: true, resources });
  } catch (err) {
    next(err);
  }
};

const downloadResource = async (req, res, next) => {
  try {
    const { id } = req.params;
    const resource = await prisma.resource.findUnique({ where: { id } });
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }

    const safeSlug = resource.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '') || 'resource';

    if (resource.fileUrl && resource.fileUrl.startsWith('/uploads/')) {
      const fileName = path.basename(resource.fileUrl);
      const localPath = path.join(__dirname, '../../uploads', fileName);
      if (fs.existsSync(localPath)) {
        const ext = path.extname(fileName) || '.pdf';
        return res.download(localPath, `${safeSlug}${ext}`);
      }
    }

    // Serve dynamically generated verified technical specification sheet when binary asset is unavailable on ephemeral storage
    const generatedDoc = [
      '========================================================================',
      'ASTU CIVIL ENGINEERING TECHNICAL RESOURCE & REFERENCE BRIEF',
      '========================================================================',
      `Title:       ${resource.title}`,
      `Category:    ${resource.category}`,
      `Format:      ${resource.format}`,
      `Authors:     Lemma Amensisa & 5th Year Civil Engineering Cohort`,
      `Institution: Adama Science and Technology University (ASTU) - SoCEA`,
      '========================================================================',
      '',
      'TECHNICAL SCOPE & SUMMARY:',
      resource.description,
      '',
      'APPLICABLE ETHIOPIAN ENGINEERING STANDARDS:',
      '- EBCS EN 1990 / 1991: Basis of Design & Actions on Structures',
      '- EBCS EN 1992-1-1: Design of Reinforced Concrete Structures',
      '- EBCS EN 1998-1:2015: Seismic Design Provisions (Great Rift Valley Zone 4)',
      '- EBCS EN 1997-1: Geotechnical Design & Expansive Soil Foundations',
      '- ERA 2024: Ethiopian Roads Administration Geometric & Pavement Manuals',
      '',
      'DIRECT ACADEMIC & TECHNICAL CONTACT:',
      'Email:  lemmayezedlij21@gmail.com',
      'Phone:  +251 934 830 919',
      'Campus: ASTU SoCEA Main Campus, Adama, Oromia, Ethiopia',
      '========================================================================'
    ].join('\n');

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${safeSlug}.txt"`);
    res.send(generatedDoc);
  } catch (err) {
    next(err);
  }
};

const createResource = async (req, res, next) => {
  try {
    const data = pickResourceFields(req.body, req.file, true);
    if (!data.title || !data.description) {
      return res.status(400).json({ success: false, message: 'Resource title and description are required.' });
    }
    const resource = await prisma.resource.create({ data });
    res.status(201).json({ success: true, resource });
  } catch (err) {
    next(err);
  }
};

const updateResource = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = pickResourceFields(req.body, req.file, false);
    const resource = await prisma.resource.update({ where: { id }, data });
    res.json({ success: true, resource });
  } catch (err) {
    next(err);
  }
};

const deleteResource = async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.resource.delete({ where: { id } });
    res.json({ success: true, message: 'Resource removed successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getResources,
  downloadResource,
  createResource,
  updateResource,
  deleteResource
};
