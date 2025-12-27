import { NextResponse } from 'next/server';

const BACKEND_URL = 'https://8081-firebase-backend-1766600687210.cluster-l6vkdperq5ebaqo3qy4ksvoqom.cloudworkstations.dev/expenses';

type Params = {
  params: {
    id: string;
  };
};

export async function GET(request: Request, { params }: Params) {
    try {
        const response = await fetch(`${BACKEND_URL}/${params.id}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch expense from external API: ${response.statusText}`);
        }
        const data = await response.json();
        return NextResponse.json(data);
    } catch (error: any) {
        console.error(`Error fetching expense ${params.id} from external API:`, error.message);
        return NextResponse.json({ message: `Error fetching expense ${params.id}` }, { status: 500 });
    }
}


export async function PUT(request: Request, { params }: Params) {
  try {
    const updatedData = await request.json();
    const response = await fetch(`${BACKEND_URL}/${params.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData)
    });
     if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Failed to update expense and could not parse error response' }));
        throw new Error(errorData.message || 'Failed to update expense');
    }
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error(`Error updating expense ${params.id}:`, error.message);
    return NextResponse.json({ message: error.message || 'Error updating expense' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: Params) {
    try {
        const response = await fetch(`${BACKEND_URL}/${params.id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({ message: 'Failed to delete expense and could not parse error response' }));
            throw new Error(errorData.message || 'Failed to delete expense');
        }

        if (response.status === 204) { // No Content
             return NextResponse.json({ message: `Expense with id ${params.id} deleted successfully` });
        }
        
        const data = await response.json();
        return NextResponse.json(data);

    } catch (error: any) {
        console.error(`Error deleting expense ${params.id}:`, error.message);
        return NextResponse.json({ message: error.message || 'Error deleting expense' }, { status: 500 });
    }
}
