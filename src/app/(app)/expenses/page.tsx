'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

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
                  <TableHead className="text-right">Summa</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expenses.map((expense) => (
                  <TableRow key={expense.id}>
                    <TableCell>{expense.description}</TableCell>
                    <TableCell>{new Date(expense.date).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">${expense.amount.toFixed(2)}</TableCell>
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
