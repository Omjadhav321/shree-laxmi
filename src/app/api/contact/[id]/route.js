import { NextResponse } from 'next/server';

// In-memory storage (replace with MongoDB in production)
let contacts = [];

export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const { status } = body;

    const index = contacts.findIndex((c) => c.id === id);

    if (index === -1) {
      return NextResponse.json(
        { success: false, message: 'Contact not found' },
        { status: 404 }
      );
    }

    contacts[index].status = status;

    return NextResponse.json({ success: true, message: 'Status updated' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;

    const initialLength = contacts.length;
    contacts = contacts.filter((c) => c.id !== id);

    if (contacts.length === initialLength) {
      return NextResponse.json(
        { success: false, message: 'Contact not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, message: 'Contact deleted' });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
