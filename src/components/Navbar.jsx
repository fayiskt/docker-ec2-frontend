import { Link } from "react-router-dom";

export default function Navbar() {

  return (
    <nav className="bg-gray-800 text-white px-4 py-3 flex justify-between">
      <div>
        <Link to="/" className="font-bold text-lg">BlogApp</Link>
      </div>
      <div className="flex gap-4 items-center">
            <Link to="/">Home</Link>
            <Link to="/create">New Blog</Link>
      </div>
    </nav>
  );
}
