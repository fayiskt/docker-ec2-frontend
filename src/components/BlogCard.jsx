export default function BlogCard({ blog}) {
  return (
    <div className="bg-white rounded shadow p-4 mb-4">
      <h2 className="text-xl font-bold">{blog.title}</h2>
      <p className="text-gray-700">{blog.description}</p>
    </div>
  );
}
