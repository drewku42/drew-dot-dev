import type { SVGProps } from "react";
import type { SocialPlatform } from "@/content/site";

type IconProps = SVGProps<SVGSVGElement>;

/** Authentic full-color Instagram app icon (gradient squircle + crisp camera glyph) */
export function InstagramAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <defs>
        <radialGradient id="ig-grad-1" cx="28%" cy="105%" r="128%">
          <stop offset="0%" stopColor="#FFDD55" />
          <stop offset="14%" stopColor="#FFCC4D" />
          <stop offset="35%" stopColor="#FF543E" />
          <stop offset="68%" stopColor="#C837AB" />
          <stop offset="100%" stopColor="#3771C8" />
        </radialGradient>
        <radialGradient id="ig-grad-2" cx="12%" cy="8%" r="72%">
          <stop offset="0%" stopColor="#3771C8" />
          <stop offset="38%" stopColor="#5E4FD1" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#6600FF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#ig-grad-1)" />
      <rect width="40" height="40" rx="11" fill="url(#ig-grad-2)" />
      <rect
        x="10.25"
        y="10.25"
        width="19.5"
        height="19.5"
        rx="5.6"
        stroke="#FFFFFF"
        strokeWidth="2.2"
      />
      <circle cx="20" cy="20" r="4.6" stroke="#FFFFFF" strokeWidth="2.2" />
      <circle cx="25.65" cy="14.35" r="1.35" fill="#FFFFFF" />
    </svg>
  );
}

/** Authentic X app icon (deep jet black squircle + official X glyph) */
export function XAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <rect width="40" height="40" rx="11" fill="#09090B" />
      <path
        d="M22.02 18.42L29.15 10.14H27.46L21.27 17.33L16.33 10.14H10.63L18.1 21.02L10.63 29.71H12.32L18.85 22.11L24.07 29.71H29.77L22.02 18.42ZM19.71 21.11L18.95 20.02L12.93 11.41H15.52L20.38 18.37L21.14 19.45L27.46 28.49H24.87L19.71 21.11Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Authentic LinkedIn app icon (official #0A66C2 blue squircle + crisp 'in' mark) */
export function LinkedInAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <rect width="40" height="40" rx="11" fill="#0A66C2" />
      <path
        d="M14.78 14.36C15.86 14.36 16.73 13.49 16.73 12.41C16.73 11.33 15.86 10.46 14.78 10.46C13.7 10.46 12.83 11.33 12.83 12.41C12.83 13.49 13.7 14.36 14.78 14.36Z"
        fill="#FFFFFF"
      />
      <path
        d="M13.1 16.48H16.46V27.32H13.1V16.48ZM18.58 16.48H21.8V17.96H21.85C22.3 17.11 23.39 16.21 25.03 16.21C28.43 16.21 29.06 18.45 29.06 21.37V27.32H25.7V22.05C25.7 20.79 25.68 19.18 23.95 19.18C22.2 19.18 21.93 20.55 21.93 21.96V27.32H18.58V16.48Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/** Authentic GitHub app icon (official #181717 charcoal squircle + Invertocat mark) */
export function GitHubAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" {...props}>
      <rect width="40" height="40" rx="11" fill="#181717" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20 9.4C14.14 9.4 9.4 14.18 9.4 20.08C9.4 24.8 12.44 28.8 16.65 30.22C17.18 30.32 17.37 29.99 17.37 29.71C17.37 29.46 17.36 28.62 17.36 27.72C14.41 28.36 13.79 26.46 13.79 26.46C13.31 25.23 12.61 24.9 12.61 24.9C11.65 24.24 12.68 24.25 12.68 24.25C13.74 24.33 14.3 25.35 14.3 25.35C15.25 26.98 16.78 26.51 17.39 26.24C17.49 25.55 17.76 25.08 18.06 24.81C15.71 24.54 13.23 23.62 13.23 19.53C13.23 18.36 13.65 17.41 14.33 16.66C14.22 16.39 13.85 15.3 14.43 13.83C14.43 13.83 15.33 13.54 17.35 14.92C18.2 14.68 19.1 14.56 20 14.56C20.9 14.56 21.8 14.68 22.65 14.92C24.67 13.54 25.56 13.83 25.56 13.83C26.14 15.3 25.77 16.39 25.67 16.66C26.35 17.41 26.76 18.36 26.76 19.53C26.76 23.63 24.28 24.54 21.92 24.8C22.3 25.13 22.64 25.78 22.64 26.78C22.64 28.21 22.63 29.36 22.63 29.71C22.63 29.99 22.82 30.33 23.36 30.22C27.57 28.8 30.6 24.8 30.6 20.08C30.6 14.18 25.86 9.4 20 9.4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M19 12H5" />
      <path d="M11 6l-6 6 6 6" />
    </svg>
  );
}

export function PenIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  );
}

export function SocialAppIcon({ platform, ...props }: { platform: SocialPlatform } & IconProps) {
  switch (platform) {
    case "instagram":
      return <InstagramAppIcon {...props} />;
    case "x":
      return <XAppIcon {...props} />;
    case "linkedin":
      return <LinkedInAppIcon {...props} />;
    case "github":
      return <GitHubAppIcon {...props} />;
  }
}
