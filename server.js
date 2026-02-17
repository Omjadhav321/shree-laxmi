const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const contactsFile = path.join(dataDir, 'contacts.json');
if (!fs.existsSync(contactsFile)) {
  fs.writeFileSync(contactsFile, JSON.stringify([]));
}

// ===== API ROUTES =====

// Submit contact form
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const contacts = JSON.parse(fs.readFileSync(contactsFile, 'utf8'));

    const newContact = {
      id: Date.now().toString(),
      name,
      email,
      subject,
      message,
      status: 'new',
      ip: req.ip,
      createdAt: new Date().toISOString()
    };

    contacts.push(newContact);
    fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));

    console.log(`New contact saved: ${name} (${email})`);
    console.log(`Total contacts: ${contacts.length}`);

    res.json({
      success: true,
      message: 'Thank you! We will get back to you soon.',
      id: newContact.id
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get all contacts (for admin)
app.get('/api/contact', (req, res) => {
  try {
    const contacts = JSON.parse(fs.readFileSync(contactsFile, 'utf8'));
    contacts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const stats = {
      total: contacts.length,
      new: contacts.filter(c => c.status === 'new').length,
      read: contacts.filter(c => c.status === 'read').length,
      replied: contacts.filter(c => c.status === 'replied').length
    };

    res.json({ success: true, stats, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Update contact status
app.put('/api/contact/:id', (req, res) => {
  try {
    const { status } = req.body;
    const contacts = JSON.parse(fs.readFileSync(contactsFile, 'utf8'));

    const index = contacts.findIndex(c => c.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }

    contacts[index].status = status;
    fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));

    res.json({ success: true, message: 'Status updated' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Delete contact
app.delete('/api/contact/:id', (req, res) => {
  try {
    let contacts = JSON.parse(fs.readFileSync(contactsFile, 'utf8'));
    contacts = contacts.filter(c => c.id !== req.params.id);
    fs.writeFileSync(contactsFile, JSON.stringify(contacts, null, 2));

    res.json({ success: true, message: 'Contact deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Delete all contacts
app.delete('/api/contact', (req, res) => {
  try {
    fs.writeFileSync(contactsFile, JSON.stringify([], null, 2));
    res.json({ success: true, message: 'All contacts deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ===== STATIC FILES =====

// Serve admin dashboard at /admin
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// Serve main website
app.use(express.static(path.join(__dirname, 'public')));

// Start server
app.listen(PORT, () => {
  console.log('\n🚀 SHREE LAXMI SERVER STARTED');
  console.log('==============================');
  console.log(`🌐 Website: http://localhost:${PORT}`);
  console.log(`👤 Admin:   http://localhost:${PORT}/admin`);
  console.log(`📊 API:     http://localhost:${PORT}/api/contact`);
  console.log('==============================\n');
});
