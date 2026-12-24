import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/SocialIcons";
import { formatDate, getPost, getPosts } from "@/lib/posts";
import s from "../writing.module.css";

export const dynamicParams = false;

const FALLBACK_SLUG = "coming-soon";

export function generateStaticParams() {
  const posts = getPosts();
  if (posts.length === 0) {
    return [{ slug: FALLBACK_SLUG }];
  }
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Writing" };
  return { title: post.title, description: post.description };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) {
    return (
      <div className={s.inner}>
        <div className={s.topBar}>
          <Link href="/writing/" className={s.backLink}>
            <ArrowLeftIcon className={s.backIcon} />
            <span>Writing</span>
          </Link>
        </div>
        <header className={s.header}>
          <h1 className={s.title}>Coming soon</h1>
          <p className={s.subtitle}>First posts are on the way.</p>
        </header>
      </div>
    );
  }

  return (
    <div className={s.inner}>
      <div className={s.topBar}>
        <Link href="/writing/" className={s.backLink}>
          <ArrowLeftIcon className={s.backIcon} />
          <span>Writing</span>
        </Link>
      </div>

      <article>
        <header className={s.header}>
          <h1 className={s.title}>{post.title}</h1>
          <time className={s.articleDate}>{formatDate(post.date)}</time>
        </header>
        <div
          className="glass-prose"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </article>
    </div>
  );
}
