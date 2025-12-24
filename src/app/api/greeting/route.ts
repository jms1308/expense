import { NextResponse } from 'next/server';

export async function GET() {
  // Simulate a network delay to show the loading state
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Randomly throw an error to test the error handling on the client.
  if (Math.random() > 0.8) {
    return NextResponse.json(
      { error: 'A random error occurred on the server. Please try again.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ message: 'Hello World!' });
}
