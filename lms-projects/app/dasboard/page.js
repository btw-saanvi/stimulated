"use client";
import { useSession } from "next-auth/react";
import CourseCard from "@/components/CourseCard";

export default function Dashboard() {
  const { data: session } = useSession();

  if (!session)
    return <p className="text-center mt-20">Please log in to access dashboard.</p>;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Welcome, {session.user.name} 👋</h1>
      <p className="text-gray-600 mb-6">Role: {session.user.role}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <CourseCard title="React Basics" description="Learn fundamentals of React.js" />
        <CourseCard title="Next.js Advanced" description="Build modern apps with Next.js" />
      </div>
    </div>
  );
}
