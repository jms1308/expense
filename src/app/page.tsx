'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  const getHello = async () => {
    setError('');
    setResult('');
    try {
      const response = await fetch('https://checkbackend-one.vercel.app');
      const data = await response.text();
      if (!response.ok) {
        throw new Error(data || 'An error occurred.');
      }
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Error fetching data.');
      console.error(err);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>API Test</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex w-full justify-center">
            <Button onClick={getHello}>Get Hello</Button>
          </div>
          {result && (
            <p id="result" className="mt-4 text-center text-gray-700">
              {result}
            </p>
          )}
          {error && (
            <p id="error" className="mt-4 text-center text-red-500">
              {error}
            </p>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
