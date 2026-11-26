import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import {
  isCloudAuthEnabled,
  supabase,
  supabasePublishableKey,
  supabaseUrl,
} from '../lib/supabase';

interface AuthContextValue {
  isCloudAuthEnabled: boolean;
  isAuthLoading: boolean;
  user: User | null;
  session: Session | null;
  isAuthorized: boolean;
  authError: string | null;
  requestEmailOtp: (email: string) => Promise<{ ok: boolean; error?: string }>;
  verifyEmailOtp: (email: string, token: string) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthorized, setIsAuthorized] = useState<boolean>(!isCloudAuthEnabled);
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(isCloudAuthEnabled);
  const [authError, setAuthError] = useState<string | null>(null);

  const verifyAllowlistSession = useCallback(async (nextSession: Session | null) => {
    if (!supabase || !nextSession?.user) {
      setSession(null);
      setUser(null);
      setIsAuthorized(!isCloudAuthEnabled);
      setIsAuthLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('allowed_emails')
      .select('email')
      .maybeSingle();

    if (error || !data) {
      await supabase.auth.signOut();
      setSession(null);
      setUser(null);
      setIsAuthorized(false);
      setAuthError('This email address is not authorized to access this workbook.');
      setIsAuthLoading(false);
      return;
    }

    setSession(nextSession);
    setUser(nextSession.user);
    setIsAuthorized(true);
    setAuthError(null);
    setIsAuthLoading(false);
  }, []);

  useEffect(() => {
    if (!isCloudAuthEnabled || !supabase) {
      setIsAuthLoading(false);
      setIsAuthorized(true);
      return;
    }

    let mounted = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      void verifyAllowlistSession(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      void verifyAllowlistSession(nextSession);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [verifyAllowlistSession]);

  const requestEmailOtp = useCallback(
    async (email: string): Promise<{ ok: boolean; error?: string }> => {
      const normalized = email.trim().toLowerCase();
      if (!normalized || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
        const msg = 'Please enter a valid email address.';
        setAuthError(msg);
        return { ok: false, error: msg };
      }

      if (!isCloudAuthEnabled || !supabaseUrl || !supabasePublishableKey) {
        return { ok: false, error: 'Cloud authentication is not configured.' };
      }

      setAuthError(null);
      try {
        const response = await fetch(`${supabaseUrl}/functions/v1/request-otp`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: supabasePublishableKey,
          },
          body: JSON.stringify({
            email: normalized,
            redirectTo: window.location.origin,
          }),
        });

        const body = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
        if (!response.ok) {
          const msg = body.error || 'Could not send verification code. Please try again.';
          setAuthError(msg);
          return { ok: false, error: msg };
        }

        return { ok: true };
      } catch {
        const msg = 'Network error while requesting verification code.';
        setAuthError(msg);
        return { ok: false, error: msg };
      }
    },
    []
  );

  const verifyEmailOtp = useCallback(
    async (email: string, token: string): Promise<{ ok: boolean; error?: string }> => {
      if (!supabase) {
        return { ok: false, error: 'Cloud authentication is not configured.' };
      }

      const normalizedEmail = email.trim().toLowerCase();
      const cleanedToken = token.replace(/\s+/g, '').trim();
      if (!/^\d{6,8}$/.test(cleanedToken)) {
        const msg = 'Please enter the verification code from your email.';
        setAuthError(msg);
        return { ok: false, error: msg };
      }

      setAuthError(null);
      const { data, error } = await supabase.auth.verifyOtp({
        email: normalizedEmail,
        token: cleanedToken,
        type: 'email',
      });

      if (error || !data.session) {
        const msg = error?.message || 'Invalid or expired verification code.';
        setAuthError(msg);
        return { ok: false, error: msg };
      }

      await verifyAllowlistSession(data.session);
      return { ok: true };
    },
    [verifyAllowlistSession]
  );

  const signOut = useCallback(async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
    setIsAuthorized(false);
    setAuthError(null);
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  return (
    <AuthContext.Provider
      value={{
        isCloudAuthEnabled,
        isAuthLoading,
        user,
        session,
        isAuthorized,
        authError,
        requestEmailOtp,
        verifyEmailOtp,
        signOut,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
