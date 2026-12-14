'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

/* ------------------------------------------------------------------ */
/* Config                                                              */
/* ------------------------------------------------------------------ */

const API = 'https://dummyjson.com';
const PAGE_SIZE = 6;
const SEARCH_DEBOUNCE_MS = 400;

// Full list of tags: https://dummyjson.com/posts/tags
const CATEGORIES = [
  'All',
  'history',
  'crime',
  'love',
  'fiction',
  'mystery',
  'classic',
  'magical',
  'american',
];

// Fallback cover colours (used if the cover photo fails to load)
const FALLBACK_BG = [
  'bg-sky-700',
  'bg-neutral-900',
  'bg-teal-700',
  'bg-amber-500',
  'bg-rose-700',
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ------------------------------------------------------------------ */
/* API                                                                 */
/* ------------------------------------------------------------------ */

async function getJson(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

/**
 * Returns { posts, total }.
 * - no filters      -> /posts
 * - tag only        -> /posts/tag/:tag
 * - search only     -> /posts/search?q=
 * - search + tag    -> the API cannot combine them, so fetch every search
 *                      match (limit=0) and filter / page it here.
 */
async function fetchPosts({ query, tag, sort, skip, limit, signal }) {
  const qs = new URLSearchParams({
    sortBy: 'id',
    order: sort === 'newest' ? 'desc' : 'asc',
  });

  if (query && tag !== 'All') {
    qs.set('q', query);
    qs.set('limit', '0');
    const data = await getJson(`${API}/posts/search?${qs}`, signal);
    const matches = data.posts.filter((p) => p.tags?.includes(tag));
    return { posts: matches.slice(skip, skip + limit), total: matches.length };
  }

  qs.set('limit', String(limit));
  qs.set('skip', String(skip));

  let url = `${API}/posts?${qs}`;
  if (query) {
    qs.set('q', query);
    url = `${API}/posts/search?${qs}`;
  } else if (tag !== 'All') {
    url = `${API}/posts/tag/${encodeURIComponent(tag)}?${qs}`;
  }

  const data = await getJson(url, signal);
  return { posts: data.posts, total: data.total };
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const cap = (s = '') => s.charAt(0).toUpperCase() + s.slice(1);

// DummyJSON posts have no date, so derive a stable one from the id.
// Higher id = newer, which matches the "newest first" sort.
const DAY = 86_400_000;
const postDate = (id) => new Date(Date.UTC(2025, 10, 28) + Math.round(id * 1.45 * DAY));

const formatDate = (date) =>
  date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });

const postCategory = (post) => cap(post.tags?.[0] ?? 'general');

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function Cover({ post, className = '' }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex items-end overflow-hidden p-5 ${
          FALLBACK_BG[post.id % FALLBACK_BG.length]
        } ${className}`}
        aria-hidden="true"
      >
        <span className="select-none text-5xl font-semibold leading-none tracking-tight text-white/25">
          {postCategory(post)}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-200 ${className}`}>
      <Image
        src={`https://picsum.photos/seed/post-${post.id}/800/500`}
        alt=""
        fill
        unoptimized
        sizes="(min-width: 1024px) 380px, 100vw"
        className="object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}

function Meta({ post }) {
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-sm text-slate-500">
      <span className="font-medium text-teal-700">{postCategory(post)}</span>
      <span aria-hidden="true">/</span>
      <time dateTime={postDate(post.id).toISOString()}>
        {formatDate(postDate(post.id))}
      </time>
      <span aria-hidden="true">/</span>
      <span>{post.views?.toLocaleString('en-US')} views</span>
    </p>
  );
}

function PostCard({ post }) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/blog/${post.id}`}
        className="flex flex-1 flex-col rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700"
      >
        <Cover post={post} className="aspect-[16/10] w-full" />
        <div className="mt-4 flex flex-1 flex-col gap-2">
          <Meta post={post} />
          <h3 className="text-xl font-semibold leading-snug text-slate-900 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
            {cap(post.title)}
          </h3>
          <p className="line-clamp-3 text-base leading-6 text-slate-600">{post.body}</p>
        </div>
      </Link>
    </article>
  );
}

function FeaturedPost({ post }) {
  return (
    <article className="group">
      <Link
        href={`/blog/${post.id}`}
        className="grid gap-6 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700 md:grid-cols-[1.25fr_1fr] md:gap-10"
      >
        <Cover post={post} className="aspect-[16/10] w-full md:aspect-auto md:min-h-[340px]" />
        <div className="flex flex-col justify-center gap-4">
          <Meta post={post} />
          <h2 className="text-3xl font-semibold leading-tight text-slate-900 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4 md:text-4xl">
            {cap(post.title)}
          </h2>
          <p className="line-clamp-4 text-base leading-7 text-slate-600">{post.body}</p>
          <span className="inline-flex w-fit items-center gap-2 border-b border-slate-900 pb-1 font-medium text-slate-900">
            Read article
          </span>
        </div>
      </Link>
    </article>
  );
}

function PostSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="aspect-[16/10] w-full bg-slate-200" />
      <div className="mt-4 space-y-3">
        <div className="h-4 w-2/5 rounded bg-slate-200" />
        <div className="h-6 w-4/5 rounded bg-slate-200" />
        <div className="h-4 w-full rounded bg-slate-200" />
        <div className="h-4 w-3/4 rounded bg-slate-200" />
      </div>
    </div>
  );
}

function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | error | loading | success

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    try {
      // TODO: replace with your endpoint, e.g.
      // await fetch('/api/subscribe', { method: 'POST', body: JSON.stringify({ email }) });
      await new Promise((r) => setTimeout(r, 600));
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      aria-labelledby="newsletter-title"
      className="mt-24 bg-slate-900 px-6 py-14 text-white md:px-14"
    >
      <div className="grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <h2 id="newsletter-title" className="text-3xl font-semibold leading-tight">
            One email when a new post goes up
          </h2>
          <p className="mt-3 text-base leading-6 text-slate-300">
            No schedule, no digest. Unsubscribe from any email.
          </p>
        </div>

        <form onSubmit={onSubmit} noValidate>
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="newsletter-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== 'idle') setStatus('idle');
              }}
              aria-invalid={status === 'error'}
              aria-describedby="newsletter-msg"
              className="h-12 flex-1 rounded-sm border border-slate-600 bg-transparent px-4 text-white placeholder:text-slate-400 focus:border-white focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="h-12 rounded-sm bg-white px-8 font-medium text-slate-900 transition-colors hover:bg-slate-200 disabled:opacity-60"
            >
              {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
            </button>
          </div>
          <p
            id="newsletter-msg"
            role="status"
            className={`mt-3 min-h-6 text-sm ${
              status === 'error' ? 'text-rose-300' : 'text-teal-300'
            }`}
          >
            {status === 'error' && 'Enter a valid email address.'}
            {status === 'success' && 'Subscribed. Check your inbox to confirm.'}
          </p>
        </form>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function BlogPage() {
  // filters
  const [searchInput, setSearchInput] = useState('');
  const [query, setQuery] = useState(''); // debounced copy of searchInput
  const [tag, setTag] = useState('All');
  const [sort, setSort] = useState('newest'); // newest | oldest

  // data
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [loadingMore, setLoadingMore] = useState(false);
  const [moreError, setMoreError] = useState(false);
  const abortRef = useRef(null);

  // debounce the search box so we don't hit the API on every keystroke
  useEffect(() => {
    const id = setTimeout(() => setQuery(searchInput.trim()), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(id);
  }, [searchInput]);

  // the unfiltered, newest-first view gets a featured post on top
  const isDefaultView = !query && tag === 'All' && sort === 'newest';

  const load = useCallback(
    async ({ skip, append }) => {
      abortRef.current?.abort(); // cancel any in-flight request
      const controller = new AbortController();
      abortRef.current = controller;

      if (append) {
        setLoadingMore(true);
        setMoreError(false);
      } else {
        setLoadingMore(false);
        setMoreError(false);
        setStatus('loading');
      }

      // featured post + a full row of cards on the first page of the default view
      const limit = skip === 0 && isDefaultView ? PAGE_SIZE + 1 : PAGE_SIZE;

      try {
        const data = await fetchPosts({ query, tag, sort, skip, limit, signal: controller.signal });
        setItems((prev) => (append ? [...prev, ...data.posts] : data.posts));
        setTotal(data.total);
        setStatus('ready');
      } catch {
        if (controller.signal.aborted) return;
        if (append) setMoreError(true);
        else setStatus('error');
      } finally {
        if (abortRef.current === controller) setLoadingMore(false);
      }
    },
    [query, tag, sort, isDefaultView]
  );

  // first page whenever a filter changes
  useEffect(() => {
    // Starting the async request here also updates its loading state.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load({ skip: 0, append: false });
    return () => abortRef.current?.abort();
  }, [load]);

  const loadMore = () => load({ skip: items.length, append: true });

  const resetFilters = () => {
    setSearchInput('');
    setQuery('');
    setTag('All');
    setSort('newest');
  };

  const featured = isDefaultView && status === 'ready' ? items[0] : null;
  const gridItems = featured ? items.slice(1) : items;
  const remaining = total - items.length;

  return (
    <main className="mx-auto w-full max-w-[1170px] px-4 pb-24 pt-16 text-slate-900 md:pt-20">
      {/* header */}
      <header className="max-w-2xl">
        <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          Notes on building for the web
        </h1>
        <p className="mt-4 text-lg leading-7 text-slate-600">
          Short, practical write-ups on React, Next.js, CSS and the work around them.
        </p>
      </header>

      {/* controls */}
      <div className="mt-12 flex flex-col gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by tag" className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = c === tag;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setTag(c)}
                className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-300 text-slate-700 hover:border-slate-900'
                }`}
              >
                {cap(c)}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <label htmlFor="blog-search" className="sr-only">
              Search posts
            </label>
            <svg
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
              id="blog-search"
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search posts"
              className="h-10 w-full rounded-sm border border-slate-300 pl-10 pr-9 text-sm placeholder:text-slate-400 focus:border-slate-900 focus:outline-none sm:w-64"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  setQuery('');
                }}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-900"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            )}
          </div>

          <label htmlFor="blog-sort" className="sr-only">
            Sort posts
          </label>
          <select
            id="blog-sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="h-10 rounded-sm border border-slate-300 bg-white px-3 text-sm focus:border-slate-900 focus:outline-none"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {status === 'ready' && `${total} ${total === 1 ? 'post' : 'posts'} found`}
      </p>

      {/* loading */}
      {status === 'loading' && (
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <PostSkeleton key={i} />
          ))}
        </div>
      )}

      {/* error */}
      {status === 'error' && (
        <div className="mt-16 flex flex-col items-center gap-4 py-16 text-center" role="alert">
          <p className="text-xl font-semibold">Could not load posts</p>
          <p className="text-slate-600">Check your connection and try again.</p>
          <button
            type="button"
            onClick={() => load({ skip: 0, append: false })}
            className="mt-2 h-11 rounded-sm bg-slate-900 px-8 font-medium text-white hover:bg-slate-700"
          >
            Try again
          </button>
        </div>
      )}

      {/* empty */}
      {status === 'ready' && items.length === 0 && (
        <div className="mt-16 flex flex-col items-center gap-4 py-16 text-center">
          <p className="text-xl font-semibold">No posts match your search</p>
          <p className="text-slate-600">Try a different keyword or tag.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 h-11 rounded-sm bg-slate-900 px-8 font-medium text-white hover:bg-slate-700"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* featured */}
      {featured && (
        <div className="mt-10">
          <FeaturedPost post={featured} />
        </div>
      )}

      {/* grid */}
      {status === 'ready' && gridItems.length > 0 && (
        <div
          className={`grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 ${
            featured ? 'mt-16' : 'mt-10'
          }`}
        >
          {gridItems.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {/* load more */}
      {status === 'ready' && items.length > 0 && (
        <div className="mt-14 flex flex-col items-center gap-3">
          <p className="text-sm text-slate-500">
            Showing {items.length} of {total}
          </p>
          {moreError && (
            <p className="text-sm text-rose-600" role="alert">
              Could not load more posts.
            </p>
          )}
          {remaining > 0 && (
            <button
              type="button"
              onClick={loadMore}
              disabled={loadingMore}
              className="h-12 rounded-sm border border-slate-900 px-10 font-medium transition-colors hover:bg-slate-900 hover:text-white disabled:opacity-60"
            >
              {loadingMore ? 'Loading…' : moreError ? 'Try again' : 'Load more'}
            </button>
          )}
        </div>
      )}

      <Newsletter />
    </main>
  );
}