'use client';

import { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const months = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'
];

const days = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];

// Mock data for an employee
const employeeData = {
  name: 'Azizbek Anvarov',
  profession: 'O‘qituvchi',
  schedule: {
    Dushanba: 8,
    Seshanba: 6,
    Chorshanba: 8,
    Payshanba: 6,
    Juma: 8,
    Shanba: 4,
  }
};


export default function EmployeesPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [schedule, setSchedule] = useState(employeeData.schedule);

  const handleHourChange = (day: string, hours: string) => {
    const newHours = parseInt(hours, 10);
    if (!isNaN(newHours)) {
      setSchedule(prev => ({
        ...prev,
        [day]: newHours
      }));
    }
  };
  
  const totalHours = Object.values(schedule).reduce((sum, hour) => sum + hour, 0);
  // Assuming a sample rate for calculation
  const monthlySalary = totalHours * 4 * 15; // 4 weeks, $15/hour


  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-semibold">Xodimlar</h1>
        <Select
            value={months[currentMonth]}
            onValueChange={(value) => setCurrentMonth(months.indexOf(value))}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Oy tanlang" />
          </SelectTrigger>
          <SelectContent>
            {months.map((month, index) => (
              <SelectItem key={index} value={month}>
                {month}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      <Card>
        <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-4">{employeeData.name}</h2>
            <p className="text-muted-foreground mb-6">{employeeData.profession}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {days.map(day => (
                    <div key={day} className="space-y-2">
                        <Label htmlFor={day}>{day}</Label>
                        <Input 
                            id={day}
                            type="number"
                            value={schedule[day as keyof typeof schedule]}
                            onChange={(e) => handleHourChange(day, e.target.value)}
                        />
                    </div>
                ))}
            </div>

            <div className="mt-8 pt-6 border-t">
                <h3 className="text-lg font-semibold">Oylik Hisoboti ({months[currentMonth]})</h3>
                <div className="flex justify-between items-center mt-4">
                    <p className="text-muted-foreground">Jami ish soati (haftasiga):</p>
                    <p className="font-bold text-lg">{totalHours} soat</p>
                </div>
                 <div className="flex justify-between items-center mt-2">
                    <p className="text-muted-foreground">Taxminiy oylik maosh:</p>
                    <p className="font-bold text-lg text-primary">${monthlySalary.toLocaleString()}</p>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
