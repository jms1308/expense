import { NextResponse } from 'next/server';

// let expenses = [
//     { id: 1, description: 'Ofis ijara haqi', amount: 1200.0, category: 'Ijara', date: '2024-07-01' },
//     { id: 2, description: 'Internet to\'lovi', amount: 55.0, category: 'Kommunal', date: '2024-07-05' },
//     { id: 3, description: 'Dasturiy ta\'minot obunasi', amount: 99.99, category: 'Dasturiy ta\'minot', date: '2024-07-10' },
//     { id: 4, description: 'Ofis anjomlari', amount: 150.75, category: 'Materiallar', date: '2024-07-12' },
// ];

export async function GET() {
  try {
    const response = await fetch('http://checkbackend-one.vercel.app/firestore-expenses/');
    if (!response.ok) {
      throw new Error(`Failed to fetch expenses from external API: ${response.statusText}`);
    }
    const expenses = await response.json();
    return NextResponse.json(expenses);
  } catch (error: any) {
    console.error('Error fetching from external API:', error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}