import { NextResponse } from 'next/server';

// In a real application, this data would be calculated from a database.
export async function GET() {
  const dashboardData = {
    totalRevenue: 45231.89,
    totalExpenses: 12131.49,
    activeStudents: 573,
    topDebtorAmount: 1234.12,
  };

  // Simulate a network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return NextResponse.json(dashboardData);
}
