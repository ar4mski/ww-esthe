import type { Metadata } from "next";

import { PostGrid } from "@/components/blog/post-grid";
import { BookingCta } from "@/components/booking-cta";
import {
  blogPageContent,
  getActiveCategories,
  getAllPosts,
  getFeaturedPost,
} from "@/data/blog";
import { createPageMetadata } from "@/data/page-metadata";

import { BlogEmptyState } from "./components/blog-empty-state";
import { CategoryNav } from "./components/category-nav";
import { FeaturedPost } from "./components/featured-post";

const title = "Blog – porady o makijażu permanentnym i estetyce";

export const metadata: Metadata = createPageMetadata({
  title,
  description: blogPageContent.description,
  path: "/blog",
});

export default async function BlogPage() {
  const [posts, featuredPost, categories] = await Promise.all([
    getAllPosts(),
    getFeaturedPost(),
    getActiveCategories(),
  ]);
  const otherPosts = posts.filter((post) => post.slug !== featuredPost?.slug);

  return (
    <>
      <section className="section-shell" aria-labelledby="blog-title">
        <header className="section-heading">
          <h1 id="blog-title">{blogPageContent.title}</h1>
          <p>{blogPageContent.description}</p>
        </header>
        <CategoryNav categories={categories} />
        {featuredPost ? (
          <FeaturedPost post={featuredPost} />
        ) : (
          <BlogEmptyState />
        )}
      </section>

      {otherPosts.length > 0 && (
        <section className="section-shell" aria-labelledby="latest-posts-title">
          <header className="section-heading">
            <h2 id="latest-posts-title">{blogPageContent.latestTitle}</h2>
          </header>
          <PostGrid posts={otherPosts} />
        </section>
      )}

      <BookingCta variant="blog" />
    </>
  );
}
