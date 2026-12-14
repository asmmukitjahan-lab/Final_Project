import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogInteractions from "./BlogInteractions";

const API_URL = "https://dummyjson.com";

async function BlogContent({ params }) {
  const { id } = await params;

  const [postRes, commentsRes] = await Promise.all([
    fetch(`${API_URL}/posts/${id}`),
    fetch(`${API_URL}/posts/${id}/comments`),
  ]);

  if (postRes.status === 404) notFound();
  if (!postRes.ok) throw new Error("Failed to fetch blog post");

  const blog = await postRes.json();
  const commentsData = commentsRes.ok
    ? await commentsRes.json()
    : { comments: [] };

  return (
    <article className="mx-auto w-full max-w-[840px] px-4 pb-20 pt-10 text-slate-900 sm:pt-16">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-sm text-slate-500"
      >
        <Link href="/" className="hover:text-black">
          Home
        </Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-black">
          Blog
        </Link>
        <span>/</span>
        <span className="line-clamp-1 text-slate-900">{blog.title}</span>
      </nav>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          {(blog.tags ?? []).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-teal-800"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mt-4 text-2xl font-semibold leading-tight text-slate-900 sm:text-4xl">
          {blog.title}
        </h1>

        <p className="mt-3 text-sm text-slate-500">
          {blog.views?.toLocaleString("en-US") ?? 0} views
        </p>
      </header>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded bg-slate-200">
        <Image
          src={`https://picsum.photos/seed/post-${blog.id}/1200/675`}
          alt={blog.title}
          fill
          unoptimized
          sizes="(max-width: 840px) 100vw, 840px"
          className="object-cover"
        />
      </div>

      <div className="mt-8 space-y-5 text-base leading-8 text-slate-700 sm:text-lg">
        <p>{blog.body}</p>
        <p>
          Explore more shopping tips, product deep dives, and web engineering
          stories across the Exclusive journal.
        </p>
      </div>

      <BlogInteractions
        initialComments={commentsData.comments ?? []}
        initialLikes={blog.reactions?.likes ?? 0}
      />

      <div className="mt-10">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 underline underline-offset-4 hover:text-[#DB4444]"
        >
          ← Back to all articles
        </Link>
      </div>
    </article>
  );
}

export default function BlogDetailsPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[840px] px-4 py-16">
          <div className="h-8 w-2/3 animate-pulse rounded bg-slate-200" />
          <div className="mt-6 aspect-[16/9] animate-pulse rounded bg-slate-200" />
        </div>
      }
    >
      <BlogContent params={params} />
    </Suspense>
  );
}
