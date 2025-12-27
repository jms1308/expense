import { NextResponse } from 'next/server';

// This is a placeholder for our in-memory data store.
// In a real app, you would import this from a shared module.
let expenses = [
    { id: '1', description: 'Ofis ijara haqi', amount: 1200.0, category: 'Ijara', date: '2024-07-01' },
    { id: '2', description: 'Internet to\'lovi', amount: 55.0, category: 'Kommunal', date: '2024-07-05' },
    { id: '3', description: 'Dasturiy ta\'minot obunasi', amount: 99.99, category: 'Dasturiy ta\'minot', date: '2024-07-10' },
    { id: '4', description: 'Ofis anjomlari', amount: 150.75, category: 'Materiallar', date: '2024-07-12' },
];

type Params = {
  params: {
    id: string;
  };
};

export async function GET(request: Request, { params }: Params) {
  const expense = expenses.find((e) => e.id === params.id);
  if (!expense) {
    return NextResponse.json({ message: 'Expense not found' }, { status: 404 });
  }
  return NextResponse.json(expense);
}


export async function PUT(request: Request, { params }: Params) {
  const id = params.id;
  const index = expenses.findIndex((e) => e.id === id);

  if (index === -1) {
    return NextResponse.json({ message: 'Expense not found' }, { status: 404 });
  }

  try {
    const updatedData = await request.json();
    expenses[index] = { ...expenses[index], ...updatedData };
    return NextResponse.json(expenses[index]);
  } catch (error) {
    return NextResponse.json({ message: 'Invalid request body' }, { status: 400 });
  }
}

export async function DELETE(request: Request, { params }: Params) {
  const id = params.id;
  const index = expenses.findIndex((e) => e.id === id);

  if (index === -1) {
    return NextResponse.json({ message: 'Expense not found' }, { status: 404 });
  }

  expenses.splice(index, 1);
  return NextResponse.json({ message: `Expense with id ${id} deleted successfully` });
}
