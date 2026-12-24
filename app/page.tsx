import Link from "next/link";
import {
  ArrowUpRightIcon,
  PenIcon,
  SocialAppIcon,
} from "@/components/SocialIcons";
import { site } from "@/content/site";
import { asset } from "@/lib/asset";
import { getPosts } from "@/lib/posts";
import s from "./home.module.css";

export default function Home() {
  const hasWriting = getPosts().length > 0;

  return (
    <div className={s.inner}>
      <header className={s.profile}>
        <div className={s.avatarWrap}>
          <picture>
            <source srcSet={asset(site.avatarWebp)} type="image/webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(site.avatarFallback)}
              alt={site.name}
              width={78}
              height={78}
              className={s.avatar}
              decoding="sync"
              fetchPriority="high"
            />
          </picture>
        </div>
        <h1 className={s.name}>{site.name}</h1>
        <p className={s.tagline}>{site.tagline}</p>
      </header>

      <nav className={s.socials} aria-label="Social links">
        {site.socials.map((item) => (
          <a
            key={item.id}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className={s.socialRow}
          >
            <span className={s.iconWrap} aria-hidden="true">
              <SocialAppIcon platform={item.id} className={s.appIcon} />
            </span>
            <span className={s.meta}>
              <span className={s.label}>{item.label}</span>
              <span className={s.handle}>{item.handle}</span>
            </span>
            <ArrowUpRightIcon className={s.arrow} />
          </a>
        ))}
      </nav>

      {hasWriting && (
        <footer className={s.footer}>
          <Link href="/writing/" className={s.footerPill}>
            <PenIcon className={s.smallIcon} />
            <span>Writing</span>
          </Link>
        </footer>
      )}
    </div>
  );
}
