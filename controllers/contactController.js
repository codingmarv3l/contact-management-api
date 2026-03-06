const prisma = require('../config/db');

// @desc    Get all contacts for logged in user
// @route   GET /api/contacts
// @access  Private
const getContacts = async (req, res) => {
  try {
    const contacts = await prisma.contact.findMany({
      where: {
        userId: req.user.id,
      },
    });

    res.status(200).json(contacts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error retrieving contacts' });
  }
};

// @desc    Create a new contact
// @route   POST /api/contacts
// @access  Private
const createContact = async (req, res) => {
  try {
    const { name, email, phone, company } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Please provide at least a name for the contact' });
    }

    const contact = await prisma.contact.create({
      data: {
        name,
        email,
        phone,
        company,
        userId: req.user.id,
      },
    });

    res.status(201).json(contact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error creating contact' });
  }
};

// @desc    Update a contact
// @route   PUT /api/contacts/:id
// @access  Private
const updateContact = async (req, res) => {
  try {
    const contactId = parseInt(req.params.id);

    // Check if contact exists
    const contact = await prisma.contact.findUnique({
      where: { id: contactId },
    });

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    // Ensure user owns the contact
    if (contact.userId !== req.user.id) {
      return res.status(403).json({ message: 'User not authorized to update this contact' });
    }

    const updatedContact = await prisma.contact.update({
      where: { id: contactId },
      data: req.body, 
    });

    res.status(200).json(updatedContact);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error updating contact' });
  }
};

// @desc    Delete a contact
// @route   DELETE /api/contacts/:id
// @access  Private
const deleteContact = async (req, res) => {
  try {
    const contactId = parseInt(req.params.id);

    const contact = await prisma.contact.findUnique({
      where: { id: contactId },
    });

    if (!contact) {
      return res.status(404).json({ message: 'Contact not found' });
    }

    if (contact.userId !== req.user.id) {
      return res.status(403).json({ message: 'User not authorized to delete this contact' });
    }

    await prisma.contact.delete({
      where: { id: contactId },
    });

    res.status(200).json({ message: 'Contact removed', id: contactId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error deleting contact' });
  }
};

module.exports = {
  getContacts,
  createContact,
  updateContact,
  deleteContact,
};
