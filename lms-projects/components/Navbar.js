export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl">LMS Platform</h1>
      <div>
        <a href="/dashboard" className="px-3 hover:underline">Dashboard</a>
        <a href="/login" className="px-3 hover:underline">Login</a>
      </div>
    </nav>
  );
}
