import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name');

  if (!name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 });
  }

  try {
    const apiResponse = await fetch(
      `https://checkbackend-one.vercel.app/student?name=${encodeURIComponent(name)}`
    );

    if (!apiResponse.ok) {
      throw new Error(`External API error! status: ${apiResponse.status}`);
    }

    const data = await apiResponse.text();
    return new Response(data, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      { error: error.message || 'Failed to fetch from external API' },
      { status: 500 }
    );
  }
}
