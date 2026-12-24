import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "Not Found",
  robots: { index: false, follow: false },
};

/* Uses shared utilities in globals.css so `/` never preloads `/writing/` CSS via not-found.tsx */
export default function NotFound() {
  return (
    <div className="not-found">
      <h1 className="not-found-title">404</h1>
      <p className="not-found-sub">Nothing lives at this URL.</p>
      <Link href="/" className="not-found-link">
        <ArrowLeftIcon width={14} height={14} />
        <span>Back to drewmeyer.dev</span>
      </Link>
    </div>
  );
}
