import { NextResponse } from 'next/server';

const BACKEND_URL = 'https://8081-firebase-backend-1766600687210.cluster-l6vkdperq5ebaqo3qy4ksvoqom.cloudworkstations.dev/expenses';

export async function GET() {
  try {
    const response = await fetch(BACKEND_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch expenses from external API: ${response.statusText}`);
    }
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error fetching from external API:', error.message);
    return NextResponse.json({ message: 'Error fetching expenses from backend' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newExpenseData = await request.json();
    const response = await fetch(BACKEND_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(newExpenseData)
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to create expense and could not parse error response' }));
        throw new Error(errorData.message || 'Failed to create expense');
    }
    
    const data = await response.json();
    return NextResponse.json(data, { status: 201 });
  } catch (error: any) {
    console.error('Error posting to external API:', error.message);
    return NextResponse.json({ message: error.message || 'Error creating expense' }, { status: 500 });
  }
}
