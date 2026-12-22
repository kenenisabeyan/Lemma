const prisma = require('../config/db');

const getSettings = async (req, res, next) => {
  try {
    let settings = await prisma.siteSettings.findUnique({ where: { id: 'default' } });
    if (!settings) {
      settings = await prisma.siteSettings.create({
        data: { id: 'default' }
      });
    }
    res.json({ success: true, settings });
  } catch (err) {
    next(err);
  }
};

const SETTINGS_FIELDS = [
  'engineerName', 'title', 'heroTagline', 'heroBio', 'introVideoUrl',
  'yearsExp', 'projectsCount', 'safetyRecord', 'clientsCount',
  'email', 'phone', 'officeAddress', 'metaTitle', 'metaDescription'
];

const updateSettings = async (req, res, next) => {
  try {
    const data = {};
    for (const key of SETTINGS_FIELDS) {
      if (req.body && req.body[key] !== undefined) {
        data[key] = req.body[key];
      }
    }

    if (req.file) {
      data.introVideoUrl = `/uploads/${req.file.filename}`;
    }

    const settings = await prisma.siteSettings.upsert({
      where: { id: 'default' },
      update: data,
      create: { id: 'default', ...data }
    });

    res.json({ success: true, settings });
  } catch (err) {
    next(err);
  }
};

module.exports = { getSettings, updateSettings };
