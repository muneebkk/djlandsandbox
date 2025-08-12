"use client";

export default function LoginPage() {
  return (
    <form method="POST" action="/api/auth/login.php" className="space-y-3 max-w-sm mx-auto">
      <input name="username" placeholder="Username" className="border p-2 w-full" />
      <input name="password" type="password" placeholder="Password" className="border p-2 w-full" />
      <button type="submit" className="border px-3 py-2 bg-blue-500 text-white">Sign In</button>
    </form>
  );
}
