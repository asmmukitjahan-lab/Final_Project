"use client";

import { useState } from "react";
import { useToast } from "@/app/components/common/toastcontext";

export default function BlogInteractions({ initialComments = [], initialLikes = 0 }) {
  const [comments, setComments] = useState(initialComments);
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const { showToast } = useToast();

  const toggleLike = () => {
    setLiked((v) => !v);
    setLikes((n) => (liked ? Math.max(0, n - 1) : n + 1));
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (!body.trim()) return;
    setComments((prev) => [
      {
        id: Date.now(),
        body: body.trim(),
        user: { fullName: author.trim() || "Guest Reader" },
      },
      ...prev,
    ]);
    setBody("");
    setAuthor("");
    showToast("Comment posted!");
  };

  return (
    <div className="mt-10 border-t border-slate-200 pt-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={toggleLike}
          className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
            liked
              ? "border-[#DB4444] bg-[#DB4444] text-white"
              : "border-slate-300 text-slate-800 hover:border-slate-900"
          }`}
        >
          <span>{liked ? "♥" : "♡"}</span>
          <span>{likes} Likes</span>
        </button>

        <span className="text-sm text-slate-500">
          {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
        </span>
      </div>

      {/* Add comment */}
      <form
        onSubmit={handleComment}
        className="mt-8 rounded border border-slate-200 bg-slate-50 p-4 sm:p-6"
      >
        <h3 className="text-base font-semibold text-slate-900">
          Leave a comment
        </h3>
        <div className="mt-4 space-y-3">
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your name (optional)"
            className="h-10 w-full rounded border border-slate-300 bg-white px-3 text-sm outline-none focus:border-slate-900"
          />
          <textarea
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            required
            placeholder="Write your thoughts..."
            className="w-full rounded border border-slate-300 bg-white p-3 text-sm outline-none focus:border-slate-900"
          />
          <button
            type="submit"
            className="cursor-pointer rounded bg-[#DB4444] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#E07575]"
          >
            Post Comment
          </button>
        </div>
      </form>

      {/* Comments list */}
      <div className="mt-8 space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-slate-500">
            No comments yet. Start the conversation!
          </p>
        ) : (
          comments.map((c) => (
            <div
              key={c.id}
              className="rounded border border-slate-200 p-4"
            >
              <p className="text-sm font-semibold text-slate-900">
                {c.user?.fullName || c.user?.username || "Reader"}
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-700">{c.body}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
