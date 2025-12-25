import { NextResponse } from 'next/server';

// In a real application, this data would come from a database.
let expenses = [
    { id: 1, description: "Ofis anjomlari", amount: 150.75, date: "2023-12-01", category: "Office Supplies" },
    { id: 2, description: "Internet to'lovi", amount: 80.00, date: "2023-12-05", category: "Utilities" },
    { id: 3, description: "O'qituvchilarning oylik maoshi", amount: 5500.00, date: "2023-12-15", category: "Salaries" },
    { id: 4, description: "Kommunal to'lovlar", amount: 250.00, date: "2023-12-20", category: "Utilities" },
];

export async function GET(request: Request, { params }: { params: { id: string } }) {
    const id = parseInt(params.id, 10);
    const expense = expenses.find((e) => e.id === id);

    if (expense) {
        return NextResponse.json(expense);
    }

    return NextResponse.json({ message: 'Expense not found' }, { status: 404 });
}


export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const id = parseInt(params.id, 10);
  const index = expenses.findIndex((e) => e.id === id);

  if (index === -1) {
    return NextResponse.json({ message: 'Expense not found' }, { status: 404 });
  }

  try {
    const updatedData = await request.json();
    
    // Merge existing data with updated data
    expenses[index] = { ...expenses[index], ...updatedData };
    
    return NextResponse.json(expenses[index]);

  } catch (error) {
    return NextResponse.json({ message: 'Invalid request body' }, { status: 400 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    const id = parseInt(params.id, 10);
    const initialLength = expenses.length;
    expenses = expenses.filter((e) => e.id !== id);

    if (expenses.length < initialLength) {
        return NextResponse.json({ message: 'Expense deleted successfully' });
    }

    return NextResponse.json({ message: 'Expense not found' }, { status: 404 });
}
