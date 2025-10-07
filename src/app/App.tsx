import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppRouter } from './Router';

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRouter />
    </QueryClientProvider>
  );
}
