import { notFound } from "next/navigation";

const API_URL = "https://dummyjson.com";

const getSingleBlog = async (id) => {
  const res = await fetch(`${API_URL}/post/${id}`);
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error("Failed To fetch blog");

  return res.json();
};

const BlogDetailsPage = async ({ params }) => {
  const { id } = await params;
  const blog = await getSingleBlog(id);
  return (
  <div> 

    <h1>{blog.title}</h1>
    <p>{blog.body}</p>
  </div>
  );
};
export default BlogDetailsPage;
