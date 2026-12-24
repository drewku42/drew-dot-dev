import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/SocialIcons";
import { site } from "@/content/site";
import { formatDate, getPosts } from "@/lib/posts";
import s from "./writing.module.css";

const writingTitle = "Writing";
const writingFullTitle = `${writingTitle} · ${site.name}`;
const writingDescription = "Notes on software, AI, and building by Drew Meyer.";

export const metadata: Metadata = {
  title: writingTitle,
  description: writingDescription,
  alternates: { canonical: "/writing/" },
  openGraph: {
    title: writingFullTitle,
    description: writingDescription,
    url: "/writing/",
    siteName: site.domain,
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: writingFullTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: writingFullTitle,
    description: writingDescription,
    images: ["/og.jpg"],
  },
};

export default function WritingPage() {
  const posts = getPosts();

  return (
    <div className={s.inner}>
      <div className={s.topBar}>
        <Link href="/" className={s.backLink}>
          <ArrowLeftIcon className={s.backIcon} />
          <span>Drew Meyer</span>
        </Link>
      </div>

      <header className={s.header}>
        <h1 className={s.title}>Writing</h1>
        <p className={s.subtitle}>
          Notes on software, building, and whatever I&apos;m exploring.
        </p>
      </header>

      <div className={s.body}>
        {posts.length === 0 ? (
          <div className={s.empty}>
            <p className={s.emptyTitle}>First posts coming soon.</p>
            <p className={s.emptyHint}>
              Follow along on{" "}
              <a
                href="https://x.com/drewku42"
                target="_blank"
                rel="noopener noreferrer"
                className={s.inlineLink}
              >
                X
              </a>{" "}
              or{" "}
              <a
                href="https://www.instagram.com/drewmeyer.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className={s.inlineLink}
              >
                Instagram
              </a>{" "}
              in the meantime.
            </p>
          </div>
        ) : (
          <ul className={s.list}>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/writing/${post.slug}/`} className={s.postRow}>
                  <div className={s.postHead}>
                    <span className={s.postTitle}>{post.title}</span>
                    <time className={s.postDate}>{formatDate(post.date)}</time>
                  </div>
                  {post.description && <p className={s.postDesc}>{post.description}</p>}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
