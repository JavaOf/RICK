import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CardList } from "./components/CardList/CardList";
import './index.scss';

const App = () => {
  const queryClient = new QueryClient();

  return (
    <main>
      <QueryClientProvider client={queryClient}>
          <CardList />
      </QueryClientProvider>
    </main>
  );
};

export default App;
