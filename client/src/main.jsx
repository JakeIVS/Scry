import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import { ClerkProvider, useAuth } from '@clerk/react';
import { ConvexProviderWithClerk } from 'convex/react-clerk';
import { ConvexReactClient } from 'convex/react';

const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const convexUrl = import.meta.env.VITE_CONVEX_URL;

function Root() {
  if (!clerkPublishableKey || !convexUrl) {
    return (
      <main className="grid min-h-screen place-items-center bg-neutral-900 p-8 text-white">
        <div>
          <h1 className="text-2xl font-bold">Scry needs configuration</h1>
          <p>
            Add VITE_CLERK_PUBLISHABLE_KEY and VITE_CONVEX_URL to
            client/.env.local.
          </p>
        </div>
      </main>
    );
  }

  const convex = new ConvexReactClient(convexUrl);

  return (
    <ClerkProvider publishableKey={clerkPublishableKey} afterSignOutUrl="/">
      <ConvexProviderWithClerk client={convex} useAuth={useAuth}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ConvexProviderWithClerk>
    </ClerkProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
