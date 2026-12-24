import Link from "next/link";
import { ArrowLeftIcon } from "@/components/SocialIcons";
import s from "./writing/writing.module.css";

export default function NotFound() {
  return (
    <div className={s.inner}>
      <div className={s.body}>
        <h1 className={s.title}>404</h1>
        <p className={s.subtitle} style={{ marginBottom: 20 }}>
          Nothing lives at this URL.
        </p>
        <div>
          <Link href="/" className={s.backLink}>
            <ArrowLeftIcon className={s.backIcon} />
            <span>Back to drewmeyer.dev</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
