import { ToastProvider } from './toster/ToastProvider';
import { ExamplePage } from './ExamplePage';

export default function App() {
  return (
    <ToastProvider autoDismissTimeout={4000}>
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <ExamplePage />
      </div>
    </ToastProvider>
  );
}