import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { AppRoutes } from './routes/AppRoutes';

const ThemedToaster = () => {
  const { theme } = useTheme();
  return (
    <Toaster 
      position="top-right"
      toastOptions={{
        style: {
          background: theme === 'dark' ? '#161B22' : '#ffffff',
          color: theme === 'dark' ? '#ffffff' : '#111111',
          border: theme === 'dark' ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid #e5e7eb',
          borderRadius: '12px',
          fontWeight: 'bold',
          fontSize: '0.875rem',
          boxShadow: theme === 'dark' ? '0 8px 30px rgba(0, 0, 0, 0.6)' : '0 4px 12px rgba(0, 0, 0, 0.08)',
          padding: '12px 16px',
        },
      }} 
    />
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
          <ThemedToaster />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
