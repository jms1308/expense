'use client';

import { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Edit, Trash2, AlertCircle } from 'lucide-react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export type Expense = {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
};

type FormValues = Omit<Expense, 'id'>;

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  const { register, handleSubmit, reset, setValue } = useForm<FormValues>();

  const fetchExpenses = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/expenses');
      if (!response.ok) {
        throw new Error('Failed to fetch expenses');
      }
      const data = await response.json();
      setExpenses(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleEditClick = (expense: Expense) => {
    setEditingExpense(expense);
    setValue('description', expense.description);
    setValue('amount', expense.amount);
    setValue('category', expense.category);
    setValue('date', expense.date.split('T')[0]); // Format for date input
    setIsSheetOpen(true);
  };

  const handleDeleteClick = async (id: string) => {
    if (!confirm('Are you sure you want to delete this expense?')) {
      return;
    }
    try {
      const response = await fetch(`/api/expenses/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete expense');
      }
      fetchExpenses(); // Refresh the list
    } catch (err: any) {
      setError(err.message);
    }
  };
  
  const handleAddNewClick = () => {
    setEditingExpense(null);
    reset({
        description: '',
        amount: 0,
        category: '',
        date: new Date().toISOString().split('T')[0]
    });
    setIsSheetOpen(true);
  }

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    const url = editingExpense
      ? `/api/expenses/${editingExpense.id}`
      : '/api/expenses';
    const method = editingExpense ? 'PUT' : 'POST';

    try {
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({...data, amount: Number(data.amount)}),
      });

      if (!response.ok) {
        throw new Error(
          editingExpense ? 'Failed to update expense' : 'Failed to create expense'
        );
      }
      setIsSheetOpen(false);
      fetchExpenses(); // Refresh data
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (isLoading) {
    return <div>Yuklanmoqda...</div>;
  }

  return (
    <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Harajatlar ({expenses.length})</CardTitle>
           <Button size="sm" onClick={handleAddNewClick}>
              <PlusCircle className="mr-2" />
              Harajat qo'shish
            </Button>
        </CardHeader>
        <CardContent>
          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Xatolik</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tavsif</TableHead>
                <TableHead>Miqdori</TableHead>
                <TableHead>Kategoriya</TableHead>
                <TableHead>Sana</TableHead>
                <TableHead className="text-right">Amallar</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {expenses.length > 0 ? (
                expenses.map((expense) => (
                  <TableRow key={expense.id}>
                    <TableCell>{expense.description}</TableCell>
                    <TableCell>${expense.amount.toFixed(2)}</TableCell>
                    <TableCell>{expense.category}</TableCell>
                    <TableCell>
                      {new Date(expense.date).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleEditClick(expense)}>
                            <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteClick(expense.id)}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center">
                    Harajatlar mavjud emas.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>{editingExpense ? 'Harajatni tahrirlash' : 'Yangi harajat'}</SheetTitle>
          <SheetDescription>
            {editingExpense ? 'Harajat ma\'lumotlarini o\'zgartiring.' : 'Yangi harajat ma\'lumotlarini kiriting.'}
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Tavsif
            </Label>
            <Input id="description" {...register('description', { required: true })} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="amount" className="text-right">
              Miqdori
            </Label>
            <Input id="amount" type="number" {...register('amount', { required: true, valueAsNumber: true })} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="category" className="text-right">
              Kategoriya
            </Label>
            <Input id="category" {...register('category', { required: true })} className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="date" className="text-right">
              Sana
            </Label>
            <Input id="date" type="date" {...register('date', { required: true })} className="col-span-3" />
          </div>
          <Button type="submit">{editingExpense ? 'Saqlash' : 'Qo\'shish'}</Button>
        </form>
      </SheetContent>
    </Sheet>
  );
}
