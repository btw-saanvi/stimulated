export default function CourseCard({ title, description }) {
  return (
    <div className="border p-4 rounded-lg shadow-md hover:shadow-lg transition">
      <h2 className="text-lg font-bold mb-2">{title}</h2>
      <p>{description}</p>
    </div>
  );
}
