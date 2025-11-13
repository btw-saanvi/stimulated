"use client";
import toast from 'react-hot-toast';

export default function Home() {
  const handleClick = () => {
    toast.success('🎉 Toaster is working globally!');
  };

  return (
    <div className="text-center mt-10">
      <h1 className="text-3xl font-bold">Welcome to LMS Platform</h1>
      <p className="mt-3 text-gray-600">Your journey to learn starts here!</p>

      <button
        onClick={handleClick}
        className="mt-5 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Test Toast
      </button>
    </div>
  );
}
