import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Forward the request to the external API
    const response = await fetch('https://checkbackend-one.vercel.app/dashboard');

    if (!response.ok) {
      // If the external API call fails, forward its error
      const errorData = await response.text();
      return new NextResponse(errorData, { status: response.status });
    }

    // Forward the successful response from the external API
    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error('Error fetching from external dashboard API:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
