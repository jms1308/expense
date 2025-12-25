import { NextResponse } from 'next/server';

// The base URL for the external API
const EXTERNAL_API_URL = 'https://checkbackend-one.vercel.app/expenses';

export async function GET(request: Request, { params }: { params: { id: string } }) {
    try {
        const response = await fetch(`${EXTERNAL_API_URL}/${params.id}`);
        if (!response.ok) {
            const errorData = await response.text();
            return new NextResponse(errorData, { status: response.status });
        }
        const data = await response.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error(`Error fetching expense ${params.id}:`, error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}


export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const response = await fetch(`${EXTERNAL_API_URL}/${params.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
        const errorData = await response.text();
        return new NextResponse(errorData, { status: response.status });
    }
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error(`Error updating expense ${params.id}:`, error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
        const response = await fetch(`${EXTERNAL_API_URL}/${params.id}`, {
            method: 'DELETE',
        });
        if (!response.ok) {
            const errorData = await response.text();
            return new NextResponse(errorData, { status: response.status });
        }
        // Vercel's fetch might not return a body for a 204 response, 
        // so we return our own success message.
        if (response.status === 204 || response.headers.get('Content-Length') === '0') {
             return NextResponse.json({ message: 'Expense deleted successfully' });
        }
        const data = await response.json();
        return NextResponse.json(data);

    } catch (error) {
        console.error(`Error deleting expense ${params.id}:`, error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
