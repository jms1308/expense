'use client';

import { useState } from 'react';
import { doc } from 'firebase/firestore';
import { AlertTriangle, Send, Loader2 } from 'lucide-react';
import {
  useDoc,
  useFirestore,
  useMemoFirebase,
  setDocumentNonBlocking,
  useAuth,
  useUser,
  initiateAnonymousSignIn,
} from '@/firebase';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { hello_world } from '@/ai/flows/hello-world-flow';

function Spinner() {
  return (
    <svg
      aria-hidden="true"
      className="inline w-10 h-10 text-muted animate-spin fill-primary"
      viewBox="0 0 100 101"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
        fill="currentColor"
      />
      <path
        d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0492C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C88.923 37.9632 91.5421 39.6781 93.9676 39.0409Z"
        fill="var(--primary)"
      />
    </svg>
  );
}

export default function Home() {
  const [newGreeting, setNewGreeting] = useState('');
  const [isSending, setIsSending] = useState(false);
  const firestore = useFirestore();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();

  const greetingRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'greetings', 'current') : null),
    [firestore]
  );
  const {
    data: greeting,
    isLoading,
    error,
  } = useDoc<{ message: string }>(greetingRef);

  const handleSend = async () => {
    if (newGreeting.trim() === '' || !greetingRef) return;

    setIsSending(true);
    try {
      const response = await hello_world({ name: newGreeting });
      if (response.greeting) {
        setDocumentNonBlocking(
          greetingRef,
          { message: response.greeting },
          { merge: true }
        );
        setNewGreeting('');
      }
    } catch (e) {
      console.error('Error calling hello_world flow:', e);
    } finally {
      setIsSending(false);
    }
  };

  const handleSignIn = () => {
    initiateAnonymousSignIn(auth);
  };

  const renderContent = () => {
    if (isLoading || isUserLoading) {
      return (
        <div className="flex flex-col items-center gap-4 text-center">
          <Spinner />
          <p className="text-xl text-muted-foreground animate-pulse">
            Loading...
          </p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center p-4 sm:p-8 max-w-md mx-auto">
          <AlertTriangle className="mx-auto h-12 w-12 text-destructive" />
          <h2 className="mt-4 text-2xl font-bold text-foreground">
            Could not load greeting
          </h2>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            {error.message}
          </p>
        </div>
      );
    }

    if (greeting) {
      return (
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-center text-foreground drop-shadow-lg animate-fade-in">
          {greeting.message}
        </h1>
      );
    }

    return (
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground">
          No Greeting Found
        </h2>
        <p className="mt-2 text-muted-foreground">
          There is no greeting message configured in the database.
        </p>
      </div>
    );
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="bg-card/80 backdrop-blur-sm p-8 sm:p-12 md:p-16 rounded-2xl shadow-lg transition-all w-full max-w-2xl space-y-8">
        {renderContent()}
        {user ? (
          <div className="flex w-full max-w-sm items-center space-x-2 mx-auto">
            <Input
              type="text"
              placeholder="Enter a name for a new greeting"
              value={newGreeting}
              onChange={(e) => setNewGreeting(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              disabled={isSending}
            />
            <Button
              type="submit"
              onClick={handleSend}
              disabled={!newGreeting.trim() || isSending}
            >
              {isSending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span className="sr-only">Send</span>
            </Button>
          </div>
        ) : (
          <div className="flex justify-center">
            <Button onClick={handleSignIn}>Sign In Anonymously to Edit</Button>
          </div>
        )}
      </div>
    </main>
  );
}
