const prisma = require('../config/db');

const PROJECT_FIELDS = [
  'title', 'slug', 'category', 'location', 'year', 'client', 'role',
  'structuralSystem', 'materials', 'description', 'challenge',
  'engineeringApproach', 'solution', 'result', 'imageUrl', 'diagramUrl',
  'videoUrl', 'documentUrl', 'softwareUsed', 'isFeatured', 'isPublic', 'order'
];

const parseBool = (val, defaultVal = false) => {
  if (val === undefined) return defaultVal;
  return val === true || val === 'true';
};

const pickProjectFields = (body = {}, file = null, isCreate = false) => {
  const data = {};
  for (const key of PROJECT_FIELDS) {
    if (body[key] !== undefined) {
      data[key] = body[key];
    }
  }

  if (data.softwareUsed !== undefined && typeof data.softwareUsed === 'object') {
    data.softwareUsed = JSON.stringify(data.softwareUsed);
  } else if (isCreate && !data.softwareUsed) {
    data.softwareUsed = JSON.stringify(['ETABS', 'AutoCAD']);
  }

  if (data.isFeatured !== undefined || isCreate) {
    data.isFeatured = parseBool(data.isFeatured, false);
  }
  if (data.isPublic !== undefined || isCreate) {
    data.isPublic = parseBool(data.isPublic, true);
  }
  if (data.order !== undefined) {
    const parsedOrder = Number(data.order);
    data.order = Number.isFinite(parsedOrder) ? parsedOrder : 0;
  }

  if (file) {
    data.imageUrl = `/uploads/${file.filename}`;
  } else if (isCreate && !data.imageUrl) {
    data.imageUrl = 'https://images.unsplash.com/photo-1541971875076-8f970d573be6?auto=format&fit=crop&q=80';
  }

  return data;
};

const buildUniqueSlug = async (rawTitle, customSlug, excludeId = null) => {
  const base = (customSlug || rawTitle || 'structural-project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '') || 'structural-project';

  let candidate = base;
  let counter = 1;
  while (true) {
    const existing = await prisma.project.findUnique({ where: { slug: candidate } });
    if (!existing || existing.id === excludeId) return candidate;
    counter += 1;
    candidate = `${base}-${counter}`;
  }
};

const getProjects = async (req, res, next) => {
  try {
    const { category, featured, search } = req.query;

    const where = {};
    if (category && category !== 'All') {
      where.category = category;
    }
    if (featured === 'true') {
      where.isFeatured = true;
    }
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { description: { contains: search } },
        { location: { contains: search } },
        { structuralSystem: { contains: search } }
      ];
    }

    const projects = await prisma.project.findMany({
      where,
      orderBy: { order: 'asc' }
    });

    res.json({ success: true, projects });
  } catch (err) {
    next(err);
  }
};

const getProjectBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    let project = await prisma.project.findUnique({
      where: { slug }
    });
    if (!project) {
      project = await prisma.project.findUnique({ where: { id: slug } });
    }

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.json({ success: true, project });
  } catch (err) {
    next(err);
  }
};

const createProject = async (req, res, next) => {
  try {
    const data = pickProjectFields(req.body, req.file, true);
    if (!data.title || !data.structuralSystem) {
      return res.status(400).json({ success: false, message: 'Project title and structural system are required.' });
    }

    data.slug = await buildUniqueSlug(data.title, data.slug);
    data.category = data.category || 'Structural & Buildings';
    data.location = data.location || 'Adama, Ethiopia';
    data.year = data.year || new Date().getFullYear().toString();
    data.materials = data.materials || 'Reinforced Concrete & Structural Steel';
    data.description = data.description || '';
    data.challenge = data.challenge || '';
    data.engineeringApproach = data.engineeringApproach || '';
    data.solution = data.solution || '';
    data.result = data.result || '';

    const project = await prisma.project.create({ data });
    res.status(201).json({ success: true, project });
  } catch (err) {
    next(err);
  }
};

const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = pickProjectFields(req.body, req.file, false);
    if (data.slug) {
      data.slug = await buildUniqueSlug(data.title, data.slug, id);
    }

    const project = await prisma.project.update({
      where: { id },
      data
    });

    res.json({ success: true, project });
  } catch (err) {
    next(err);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.project.delete({ where: { id } });
    res.json({ success: true, message: 'Project deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject
};
