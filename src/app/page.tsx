'use client';

import { useState } from 'react';

export default function Home() {
  const [name, setName] = useState('');
  const [result, setResult] = useState('');

  const getStudent = async () => {
    try {
      const response = await fetch(`/api/student?name=${name}`);
      const data = await response.text();
      // The response from `NextResponse.json` is a stringified JSON.
      // We need to parse it to get the actual message.
      setResult(JSON.parse(data));
    } catch (err) {
      setResult('Error fetching data.');
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="bg-card p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4 text-center text-card-foreground">
          Student API Test
        </h2>
        <div className="flex items-center space-x-2">
          <input
            id="nameInput"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="Student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && getStudent()}
          />
          <button
            onClick={getStudent}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
          >
            Send
          </button>
        </div>
        {result && (
          <p
            id="result"
            className="mt-4 text-center text-muted-foreground"
          >
            {result}
          </p>
        )}
      </div>
    </main>
  );
}
