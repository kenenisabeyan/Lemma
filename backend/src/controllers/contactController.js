const prisma = require('../config/db');
const { sendNotificationEmail } = require('../utils/sendEmail');

const VALID_STATUSES = ['NEW', 'IN_REVIEW', 'RESPONDED'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const submitInquiry = async (req, res, next) => {
  try {
    const name = (req.body.name || '').trim();
    const email = (req.body.email || '').trim();
    const phone = (req.body.phone || '').trim();
    const projectType = (req.body.projectType || '').trim();
    const subject = (req.body.subject || '').trim();
    const message = (req.body.message || '').trim();

    if (!name || !email || !projectType || !message) {
      return res.status(400).json({ success: false, message: 'Required fields missing: Name, Email, Project Type, and Message are required.' });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }

    const inquiry = await prisma.inquiry.create({
      data: {
        name,
        email,
        phone,
        projectType,
        subject: subject || 'Structural Engineering Consultation Inquiry',
        message,
        status: 'NEW'
      }
    });

    // Notify engineer via email log helper
    await sendNotificationEmail({
      to: process.env.NOTIFICATION_EMAIL || 'lemmayezedlij21@gmail.com',
      subject: `[New Structural Inquiry] ${projectType} - ${name}`,
      body: `Client: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nProject Type: ${projectType}\nSubject: ${inquiry.subject}\n\nMessage:\n${message}`
    });

    res.status(201).json({
      success: true,
      message: 'Consultation request submitted successfully. Our ASTU engineering team will respond within 24 hours.',
      inquiryId: inquiry.id
    });
  } catch (err) {
    next(err);
  }
};

const getInquiries = async (req, res, next) => {
  try {
    const inquiries = await prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json({ success: true, inquiries });
  } catch (err) {
    next(err);
  }
};

const updateInquiryStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: `Invalid status. Allowed values: ${VALID_STATUSES.join(', ')}` });
    }

    const inquiry = await prisma.inquiry.update({
      where: { id },
      data: { status }
    });

    res.json({ success: true, inquiry });
  } catch (err) {
    next(err);
  }
};

const deleteInquiry = async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.inquiry.delete({ where: { id } });
    res.json({ success: true, message: 'Inquiry removed' });
  } catch (err) {
    next(err);
  }
};

module.exports = { submitInquiry, getInquiries, updateInquiryStatus, deleteInquiry };
