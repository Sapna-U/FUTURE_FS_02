import { NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { getDb } from '@/lib/mongodb';

export async function PATCH(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();
    const db = await getDb();

    const update = {};
    if (body.status) update.status = body.status;

    const pushOps = {};
    if (body.note) {
      pushOps.notes = { text: body.note, date: new Date().toISOString() };
    }

    const updateDoc = {};
    if (Object.keys(update).length) updateDoc.$set = update;
    if (Object.keys(pushOps).length) updateDoc.$push = pushOps;

    if (!Object.keys(updateDoc).length) {
      return NextResponse.json({ error: 'Nothing to update' }, { status: 400 });
    }

    await db.collection('leads').updateOne({ _id: new ObjectId(id) }, updateDoc);
    const lead = await db.collection('leads').findOne({ _id: new ObjectId(id) });
    return NextResponse.json({ lead });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const db = await getDb();
    await db.collection('leads').deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
