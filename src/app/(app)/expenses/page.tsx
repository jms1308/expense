'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Pencil, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type Expense = {
  id: number;
  description: string;
  amount: number;
  date: string;
};

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    async function getExpenses() {
      try {
        const response = await fetch('/api/expenses');
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to fetch expenses');
        }
        const data = await response.json();
        setExpenses(data);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    getExpenses();
  }, []);

  const handleDelete = async (expenseId: number) => {
    // Optimistically remove the expense from the UI
    const originalExpenses = [...expenses];
    setExpenses(expenses.filter((expense) => expense.id !== expenseId));

    try {
      const response = await fetch(`/api/expenses/${expenseId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        // If the API call fails, revert the UI and show an error
        setExpenses(originalExpenses);
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to delete expense');
      }
      
      toast({
        title: 'Muvaffaqiyatli',
        description: 'Harajat muvaffaqiyatli oʻchirildi.',
      });

    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Xatolik',
        description: error.message || 'Harajatni oʻchirib boʻlmadi.',
      });
    }
  };

  const handleEdit = (expense: Expense) => {
    // In a real app, this would open a form/modal to edit the expense.
    // For now, we'll just log it and show a toast.
    console.log('Editing expense:', expense);
    const newAmount = prompt('Yangi summani kiriting:', expense.amount.toString());
    if (newAmount !== null && !isNaN(parseFloat(newAmount))) {
      updateExpense(expense.id, { amount: parseFloat(newAmount) });
    }
  };

  const updateExpense = async (expenseId: number, updatedData: Partial<Expense>) => {
    const originalExpenses = [...expenses];
    // Optimistically update the UI
    setExpenses(expenses.map(e => e.id === expenseId ? { ...e, ...updatedData } : e));

    try {
        const response = await fetch(`/api/expenses/${expenseId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedData),
        });

        if (!response.ok) {
            setExpenses(originalExpenses);
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to update expense');
        }
        
        const result = await response.json();

        // Update the state with the final data from the server
        setExpenses(expenses.map(e => e.id === expenseId ? result : e));

        toast({
            title: 'Muvaffaqiyatli',
            description: 'Harajat muvaffaqiyatli yangilandi.',
        });

    } catch (error: any) {
        setExpenses(originalExpenses);
        toast({
            variant: 'destructive',
            title: 'Xatolik',
            description: error.message || 'Harajatni yangilab bo‘lmadi.',
        });
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Harajatlar</h1>
      <Card>
        <CardHeader>
          <CardTitle>Barcha Harajatlar</CardTitle>
          <CardDescription>Qilingan barcha harajatlar ro&lsquo;yxati.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && <p>Yuklanmoqda...</p>}
          {error && <p className="text-destructive">Xatolik: {error}</p>}
          {!isLoading && !error && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tavsif</TableHead>
                  <TableHead>Sana</TableHead>
                  <TableHead>Summa</TableHead>
                  <TableHead className="text-right">Amallar</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expenses.map((expense) => (
                  <TableRow key={expense.id}>
                    <TableCell>{expense.description}</TableCell>
                    <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                    <TableCell>${expense.amount.toFixed(2)}</TableCell>
                    <TableCell className="text-right">
                       <Button variant="ghost" size="icon" onClick={() => handleEdit(expense)}>
                           <Pencil className="h-4 w-4" />
                       </Button>
                       <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(expense.id)}>
                           <Trash2 className="h-4 w-4" />
                       </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
