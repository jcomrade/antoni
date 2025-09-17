// app/api/test/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getConnection } from '@/lib/db';

export async function GET() {
  try {
    const db = await getConnection();
    const result = await db.query`SELECT * FROM Bulletins`;
    return NextResponse.json(result.recordset);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error : any) {
    return NextResponse.json({ error: 'DB error', details: error?.message}, { status: 500 });
  }
}


export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, status, body: bulletinBody } = body;

    // Validate inputs (basic example)
    if (!title || !status || !bulletinBody) {
      return NextResponse.json(
        { error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const db = await getConnection();
    await db.query`
      INSERT INTO Bulletins (Title, Status, Body)
      VALUES (${title}, ${status}, ${bulletinBody})
    `;

    return NextResponse.json({ success: true, message: 'Bulletin created.' });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Insert error:', error);
    return NextResponse.json(
      { error: 'DB error', details: error.message },
      { status: 500 }
    );
  }
}