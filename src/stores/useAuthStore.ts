import { create } from 'zustand';
import { supabase } from '@/lib/supabaseClient';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'customer';
}

interface AuthState {
  user: User | null;
  isAdmin: boolean;
  loading: boolean;
  initialized: boolean;
  login: (email: string, password: string) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
  signUp: (email: string, password: string, name: string, phone: string) => Promise<{ error: string | null }>;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAdmin: false,
  loading: false,
  initialized: false,

  login: async (email, password) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        set({ loading: false });
        return { error: error.message };
      }

      if (!data.user) {
        set({ loading: false });
        return { error: 'تعذر جلب بيانات المستخدم' };
      }

      // Fetch user profile role from profiles table
      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();

      if (profileError || !profile) {
        // Fallback: If no profile exists yet, create a default customer profile
        const defaultProfile = {
          id: data.user.id,
          name: data.user.user_metadata?.name || 'مستخدم جديد',
          email: data.user.email || email,
          phone: data.user.user_metadata?.phone || '',
          role: 'customer',
        };

        await supabase.from('profiles').insert([defaultProfile]);

        const newUser: User = {
          id: defaultProfile.id,
          name: defaultProfile.name,
          email: defaultProfile.email,
          phone: defaultProfile.phone,
          role: 'customer',
        };

        set({ user: newUser, isAdmin: false, loading: false });
        return { error: null };
      }

      const newUser: User = {
        id: profile.id,
        name: profile.name || 'مستخدم',
        email: profile.email || data.user.email || '',
        phone: profile.phone || '',
        role: profile.role || 'customer',
      };

      set({
        user: newUser,
        isAdmin: profile.role === 'admin',
        loading: false,
      });

      return { error: null };
    } catch (err: any) {
      set({ loading: false });
      return { error: err.message || 'حدث خطأ غير متوقع أثناء تسجيل الدخول' };
    }
  },

  signUp: async (email, password, name, phone) => {
    set({ loading: true });
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
            phone,
          },
        },
      });

      if (error) {
        set({ loading: false });
        return { error: error.message };
      }

      if (!data.user) {
        set({ loading: false });
        return { error: 'تعذر إنشاء الحساب' };
      }

      // Create profile record
      const newProfile = {
        id: data.user.id,
        name,
        email,
        phone,
        role: 'customer', // default role
      };

      const { error: profileError } = await supabase.from('profiles').insert([newProfile]);

      if (profileError) {
        console.error('Error creating profile:', profileError.message);
      }

      const newUser: User = {
        id: data.user.id,
        name,
        email,
        phone,
        role: 'customer',
      };

      set({ user: newUser, isAdmin: false, loading: false });
      return { error: null };
    } catch (err: any) {
      set({ loading: false });
      return { error: err.message || 'حدث خطأ غير متوقع أثناء إنشاء الحساب' };
    }
  },

  logout: async () => {
    try {
      await supabase.auth.signOut();
    } catch (err) {
      console.error('Sign out error:', err);
    } finally {
      set({ user: null, isAdmin: false });
    }
  },

  initializeAuth: async () => {
    if (get().initialized) return;

    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();

        if (profile) {
          set({
            user: {
              id: profile.id,
              name: profile.name || '',
              email: profile.email || session.user.email || '',
              phone: profile.phone || '',
              role: profile.role || 'customer',
            },
            isAdmin: profile.role === 'admin',
          });
        }
      }
    } catch (err) {
      console.error('Auth initialization error:', err);
    } finally {
      set({ initialized: true });
    }
  },
}));
