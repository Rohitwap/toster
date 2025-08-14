"use client"
import { useToast } from './toster/ToastProvider';

export const ExamplePage = () => {
  const { addToast } = useToast();

  return (
    <div className="p-8 space-y-4">
      <h2 className="text-2xl font-bold">Toast System Demo</h2>
      <div className="flex flex-col space-y-2 max-w-sm">
        <button
          className="bg-green-600 text-white font-bold py-2 px-4 rounded hover:bg-green-700 transition"
          onClick={() => addToast('Success operation!', 'success')}
        >
          Show Success Toast
        </button>
        <button
          className="bg-red-600 text-white font-bold py-2 px-4 rounded hover:bg-red-700 transition"
          onClick={() => addToast('Something went wrong!', 'error')}
        >
          Show Error Toast
        </button>
        <button
          className="bg-blue-600 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition"
          onClick={() => addToast("Here's some information", 'info')}
        >
          Show Info Toast
        </button>
      </div>
    </div>
  );
};