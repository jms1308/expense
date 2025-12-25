import { NextResponse } from 'next/server';

export async function GET() {
  // In a real application, this data would come from a database.
  const expenses = [
    { id: 1, description: "Ofis anjomlari", amount: 150.75, date: "2023-12-01" },
    { id: 2, description: "Internet to'lovi", amount: 80.00, date: "2023-12-05" },
    { id: 3, description: "O'qituvchilarning oylik maoshi", amount: 5500.00, date: "2023-12-15" },
    { id: 4, description: "Kommunal to'lovlar", amount: 250.00, date: "2023-12-20" },
  ];

  return NextResponse.json(expenses);
}
