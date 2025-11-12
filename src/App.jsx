import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Layout from "./pages/Layout";
import CreateBlog from "./pages/CreateBlog";

export default function App() {
  return (
    <>  
      <div className="container mx-auto mt-4 px-4">
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/create" element={
                <CreateBlog />
            } />
          </Route>
        </Routes>
      </div>
    </>
  );
}
