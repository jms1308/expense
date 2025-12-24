import { NextRequest, NextResponse } from 'next/server';

/**
 * Handles GET requests to fetch a student's name.
 * @param {NextRequest} request - The incoming request object.
 * @returns {NextResponse} The response containing the student's name or an error message.
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const name = searchParams.get('name');

  if (name) {
    return NextResponse.json(`Student name is ${name}`);
  } else {
    return NextResponse.json('Please provide a student name.', { status: 400 });
  }
}
