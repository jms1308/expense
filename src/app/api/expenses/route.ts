import { NextResponse } from 'next/server';

let expenses = [
    { id: 1, description: 'Ofis ijara haqi', amount: 1200.0, category: 'Ijara', date: '2024-07-01' },
    { id: 2, description: 'Internet to\'lovi', amount: 55.0, category: 'Kommunal', date: '2024-07-05' },
    { id: 3, description: 'Dasturiy ta\'minot obunasi', amount: 99.99, category: 'Dasturiy ta\'minot', date: '2024-07-10' },
    { id: 4, description: 'Ofis anjomlari', amount: 150.75, category: 'Materiallar', date: '2024-07-12' },
];

export async function GET() {
  return NextResponse.json(expenses);
}
