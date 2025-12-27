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
import {
  Card,
  CardContent,
} from '@/components/ui/card';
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
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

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

  const { register, handleSubmit, reset, setValue, control } = useForm<FormValues>();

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
      // For now, just log the error. In a real app, you'd want to show a toast or a message.
      console.error(err.message);
      setError(err.message);
    }
  };

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <div className="flex flex-col">
          <h1 className="text-2xl font-semibold">Harajatlar</h1>
          <p className="text-muted-foreground">
            Barcha xarajatlaringizni kuzatib boring.
          </p>
        </div>
        <Button size="sm" onClick={handleAddNewClick} className="bg-blue-500 hover:bg-blue-600">
          <PlusCircle className="mr-2" />
          Yangi harajat
        </Button>
      </div>

      <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
        <Card className="shadow-none border-0">
          <CardContent className="p-0">
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Xatolik</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tavsif</TableHead>
                      <TableHead className="hidden sm:table-cell">Kategoriya</TableHead>
                      <TableHead className="hidden md:table-cell">Sana</TableHead>
                      <TableHead className="text-right">Miqdori</TableHead>
                      <TableHead className="w-[100px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoading ? (
                      Array.from({ length: 5 }).map((_, i) => (
                        <TableRow key={i}>
                          <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                          <TableCell className="hidden sm:table-cell"><Skeleton className="h-5 w-24" /></TableCell>
                          <TableCell className="hidden md:table-cell"><Skeleton className="h-5 w-20" /></TableCell>
                          <TableCell className="text-right"><Skeleton className="h-5 w-16 ml-auto" /></TableCell>
                          <TableCell className="text-right"><Skeleton className="h-8 w-16 ml-auto" /></TableCell>
                        </TableRow>
                      ))
                    ) : expenses.length > 0 ? (
                      expenses.map((expense) => (
                        <TableRow key={expense.id}>
                          <TableCell className="font-medium">{expense.description}</TableCell>
                          <TableCell className="hidden sm:table-cell">{expense.category}</TableCell>
                          <TableCell className="hidden md:table-cell">
                            {new Date(expense.date).toLocaleDateString()}
                          </TableCell>
                          <TableCell className="text-right">${expense.amount.toFixed(2)}</TableCell>
                          <TableCell className="text-right">
                              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => handleEditClick(expense)}>
                                  <Edit className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600" onClick={() => handleDeleteClick(expense.id)}>
                                  <Trash2 className="h-4 w-4" />
                              </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center h-24">
                          Harajatlar mavjud emas.
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
            </div>
          </CardContent>
        </Card>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>{editingExpense ? 'Harajatni tahrirlash' : 'Yangi harajat'}</SheetTitle>
            <SheetDescription>
              {editingExpense ? "Harajat ma'lumotlarini o'zgartiring." : "Yangi harajat ma'lumotlarini kiriting."}
            </SheetDescription>
          </SheetHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 py-4">
            <div className="grid gap-2">
              <Label htmlFor="description">Tavsif</Label>
              <Input id="description" {...register('description', { required: true })} placeholder="Ofis uchun qog'oz" />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="amount">Miqdori</Label>
              <Input id="amount" type="number" step="0.01" {...register('amount', { required: true, valueAsNumber: true })} placeholder="0.00" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="category">Kategoriya</Label>
               <Controller
                control={control}
                name="category"
                rules={{ required: true }}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Kategoriyani tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Food">Oziq-ovqat</SelectItem>
                      <SelectItem value="Taxi">Taksi</SelectItem>
                      <SelectItem value="Shopping">Xaridlar</SelectItem>
                      <SelectItem value="Transport">Transport</SelectItem>
                      <SelectItem value="Utilities">Kommunal to'lovlar</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="date">Sana</Label>
              <Input id="date" type="date" {...register('date', { required: true })} />
            </div>
            <Button type="submit" className="w-full bg-blue-500 hover:bg-blue-600">
                {editingExpense ? "O'zgarishlarni saqlash" : "Harajatni qo'shish"}
            </Button>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}
