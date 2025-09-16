import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Theme types
export type Theme = 'light' | 'dark' | 'system';

interface ThemeState {
    theme: Theme;
    resolvedTheme: 'light' | 'dark';
    systemTheme: 'light' | 'dark';
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
    initializeTheme: () => void;
}

// Helper function to get system theme
const getSystemTheme = (): 'light' | 'dark' => {
    if (typeof window === 'undefined') return 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

// Helper function to resolve theme
const resolveTheme = (theme: Theme, systemTheme: 'light' | 'dark'): 'light' | 'dark' => {
    return theme === 'system' ? systemTheme : theme;
};

// Helper function to apply theme to DOM
const applyTheme = (theme: 'light' | 'dark') => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;

    if (theme === 'dark') {
        root.classList.add('dark');
    } else {
        root.classList.remove('dark');
    }
};

export const useTheme = create<ThemeState>()(
    persist(
        (set, get) => ({
            theme: 'system',
            resolvedTheme: 'light',
            systemTheme: 'light',

            setTheme: (theme: Theme) => {
                const systemTheme = getSystemTheme();
                const resolvedTheme = resolveTheme(theme, systemTheme);

                applyTheme(resolvedTheme);

                set({
                    theme,
                    resolvedTheme,
                    systemTheme,
                });
            },

            toggleTheme: () => {
                const { theme, resolvedTheme } = get();

                if (theme === 'system') {
                    // If currently system, toggle to opposite of resolved theme
                    const newTheme = resolvedTheme === 'light' ? 'dark' : 'light';
                    get().setTheme(newTheme);
                } else {
                    // If already manual theme, toggle between light and dark
                    const newTheme = theme === 'light' ? 'dark' : 'light';
                    get().setTheme(newTheme);
                }
            },

            initializeTheme: () => {
                const systemTheme = getSystemTheme();
                const { theme } = get();
                const resolvedTheme = resolveTheme(theme, systemTheme);

                applyTheme(resolvedTheme);

                set({
                    systemTheme,
                    resolvedTheme,
                });

                // Listen for system theme changes
                if (typeof window !== 'undefined') {
                    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

                    const handleChange = (e: MediaQueryListEvent) => {
                        const newSystemTheme = e.matches ? 'dark' : 'light';
                        const { theme } = get();

                        if (theme === 'system') {
                            applyTheme(newSystemTheme);
                            set({
                                systemTheme: newSystemTheme,
                                resolvedTheme: newSystemTheme,
                            });
                        } else {
                            set({ systemTheme: newSystemTheme });
                        }
                    };

                    mediaQuery.addEventListener('change', handleChange);

                    // Cleanup function (you can call this in useEffect cleanup if needed)
                    return () => mediaQuery.removeEventListener('change', handleChange);
                }
            },
        }),
        {
            name: 'theme-storage',
            storage: createJSONStorage(() => {
                // Use localStorage in browser, fallback for SSR
                if (typeof window !== 'undefined') {
                    return localStorage;
                }
                // Mock storage for SSR
                return {
                    getItem: () => null,
                    setItem: () => { },
                    removeItem: () => { },
                };
            }),
            partialize: (state) => ({ theme: state.theme }),
        }
    )
);

// Hook for easy theme detection
export const useIsDark = () => {
    const resolvedTheme = useTheme((state) => state.resolvedTheme);
    return resolvedTheme === 'dark';
};

// Hook for theme classes (useful for conditional styling)
export const useThemeClasses = () => {
    const isDark = useIsDark();
    return {
        isDark,
        themeClass: isDark ? 'dark' : 'light',
        bg: isDark ? 'bg-black/10' : 'bg-white',
        text: isDark ? 'text-white' : 'text-gray-900',
        border: isDark ? 'border-black/90' : 'border-gray-200',
    };
};