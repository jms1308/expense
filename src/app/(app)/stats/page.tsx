'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart, LineChart, PieChart } from 'lucide-react';

export default function StatsPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
       <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            Jami Harajatlar
          </CardTitle>
          <span className="text-muted-foreground">$</span>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">$45,231.89</div>
          <p className="text-xs text-muted-foreground">
            +20.1% from last month
          </p>
        </CardContent>
      </Card>
        <Card>
            <CardHeader>
                <CardTitle>Statistika</CardTitle>
                <CardDescription>Bu yerda harajatlar statistikasi ko'rinadi.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
                <BarChart className="h-16 w-16 text-gray-300" />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Kategoriyalar</CardTitle>
                <CardDescription>Harajatlarning kategoriyalar bo'yicha taqsimlanishi.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
                <PieChart className="h-16 w-16 text-gray-300" />
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Oylik Dinamika</CardTitle>
                <CardDescription>Harajatlarning oylar bo'yicha o'zgarishi.</CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
                <LineChart className="h-16 w-16 text-gray-300" />
            </CardContent>
        </Card>
    </div>
  );
}
