import { NextResponse } from 'next/server';

let expenses = [
    { id: '1', description: 'Ofis ijara haqi', amount: 1200.0, category: 'Ijara', date: '2024-07-01' },
    { id: '2', description: 'Internet to\'lovi', amount: 55.0, category: 'Kommunal', date: '2024-07-05' },
    { id: '3', description: 'Dasturiy ta\'minot obunasi', amount: 99.99, category: 'Dasturiy ta\'minot', date: '2024-07-10' },
    { id: '4', description: 'Ofis anjomlari', amount: 150.75, category: 'Materiallar', date: '2024-07-12' },
];

export async function GET() {
  // In a real app, you would fetch from a database.
  // For now, we return the in-memory array.
  try {
    const response = await fetch('https://8081-firebase-backend-1766600687210.cluster-l6vkdperq5ebaqo3qy4ksvoqom.cloudworkstations.dev/expenses');
    if (!response.ok) {
      throw new Error(`Failed to fetch expenses from external API: ${response.statusText}`);
    }
    const externalExpenses = await response.json();
    // Simple merge, real app might need more sophisticated logic
    const allExpenses = [...externalExpenses.map((e: any) => ({...e, id: String(e.id)}))];
    const expenseIds = new Set(allExpenses.map(e => e.id));
    expenses.forEach(localExpense => {
        if (!expenseIds.has(localExpense.id)) {
            allExpenses.push(localExpense);
        }
    });
    expenses = allExpenses;

    return NextResponse.json(expenses);
  } catch (error: any) {
    console.error('Error fetching from external API, serving local data:', error.message);
    return NextResponse.json(expenses);
  }
}

export async function POST(request: Request) {
  try {
    const newExpenseData = await request.json();
    if (!newExpenseData.description || !newExpenseData.amount || !newExpenseData.category || !newExpenseData.date) {
      return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
    }
    const newExpense = {
      id: String(Date.now()), // simple unique ID
      ...newExpenseData,
    };
    expenses.push(newExpense);
    return NextResponse.json(newExpense, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'Invalid request body' }, { status: 400 });
  }
}
