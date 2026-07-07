'use client';

import { Auth } from '@supabase/auth-ui-react';
import { ThemeSupa } from '@supabase/auth-ui-shared';
import { supabase } from '@/lib/supabaseClient';

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-950">
      <div className="w-full max-w-md p-8 bg-zinc-900 rounded-2xl shadow-xl border border-zinc-800">
        <div className="mb-8 text-center">
          <div className="w-12 h-12 mx-auto rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 mb-4"></div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Welcome back</h1>
          <p className="text-zinc-400 mt-2 text-sm">Sign in to your AI Inbox workspace</p>
        </div>
        <Auth
          supabaseClient={supabase}
          appearance={{
            theme: ThemeSupa,
            variables: {
              default: {
                colors: {
                  brand: '#4f46e5',
                  brandAccent: '#4338ca',
                }
              }
            },
            className: {
              container: 'text-white',
              label: 'text-zinc-300',
              button: 'bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg',
              input: 'bg-zinc-950 border-zinc-800 text-white rounded-lg',
            }
          }}
          theme="dark"
          providers={['google']}
        />
      </div>
    </div>
  );
}
