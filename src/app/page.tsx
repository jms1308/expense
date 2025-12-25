'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { hello_world } from '@/ai/flows/hello-world-flow';
import { Label } from '@/components/ui/label';

export default function Home() {
  const [name, setName] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const callHelloWorld = async () => {
    if (!name) {
      setError('Please enter a name.');
      return;
    }
    setError('');
    setResult('');
    setIsLoading(true);
    try {
      const response = await hello_world({ name });
      setResult(response.greeting);
    } catch (err: any) {
      setError(err.message || 'Error fetching data.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>AI Greeting</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                disabled={isLoading}
              />
            </div>
            <Button onClick={callHelloWorld} disabled={isLoading} className="w-full">
              {isLoading ? 'Generating...' : 'Get Greeting'}
            </Button>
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
