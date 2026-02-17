import { NextResponse } from 'next/server';

// In-memory storage (replace with MongoDB in production)
let contacts = [];

export async function GET() {
  try {
    const stats = {
      total: contacts.length,
      new: contacts.filter((c) => c.status === 'new').length,
      read: contacts.filter((c) => c.status === 'read').length,
      replied: contacts.filter((c) => c.status === 'replied').length,
    };

    // Sort by newest first
    const sortedContacts = [...contacts].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    return NextResponse.json({ success: true, stats, data: sortedContacts });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, subject, service, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, message: 'All fields are required' },
        { status: 400 }
      );
    }

    const newContact = {
      id: Date.now().toString(),
      name,
      email,
      subject,
      service: service || 'general',
      message,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    contacts.push(newContact);

    console.log(`New contact saved: ${name} (${email})`);
    console.log(`Total contacts: ${contacts.length}`);

    return NextResponse.json({
      success: true,
      message: 'Thank you! We will get back to you soon.',
      id: newContact.id,
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (id) {
      // Delete single contact
      contacts = contacts.filter((c) => c.id !== id);
      return NextResponse.json({ success: true, message: 'Contact deleted' });
    } else {
      // Delete all contacts
      contacts = [];
      return NextResponse.json({ success: true, message: 'All contacts deleted' });
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
