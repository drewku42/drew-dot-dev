export type SocialPlatform = "instagram" | "x" | "linkedin" | "github";

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  handle: string;
  href: string;
}

export interface CityScene {
  id: string;
  slug: string;
  landmark: string;
  city: string;
  alt: string;
  position?: string;
  lqip: string;
}

export const site = {
  name: "Drew Meyer",
  domain: "drewmeyer.dev",
  url: "https://www.drewmeyer.dev",
  tagline: "2x AI startup engineer · Breaking down AI\u00A0&\u00A0tech",
  description: "Drew Meyer — 2x AI startup engineer breaking down AI and tech.",
  avatarWebp: "/avatar.webp",
  avatarFallback: "/avatar.jpg",
  github: "https://github.com/drewku42",
  scenesCaption: "Favorite places I've traveled",
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      handle: "@drewmeyer.dev",
      href: "https://www.instagram.com/drewmeyer.dev/",
    },
    {
      id: "x",
      label: "X",
      handle: "@drewku42",
      href: "https://x.com/drewku42",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/drewku42",
      href: "https://www.linkedin.com/in/drewku42/",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "@drewku42",
      href: "https://github.com/drewku42",
    },
  ] satisfies SocialLink[],
  scenes: [
    {
      id: "rainier",
      slug: "rainier",
      landmark: "Mount Rainier National Park",
      city: "Seattle, WA",
      alt: "Mount Rainier rising above Cascade evergreen valleys and glacial river",
      position: "center 40%",
      lqip: "data:image/webp;base64,UklGRo4AAABXRUJQVlA4IIIAAAAQBQCdASogABYAPtFcpEyoJSOrMBgIAWAaCUAVhCQAMCfXLQVAL5VhEu+sdGuagMwAAP4hUexz1QA4GYwI28aAHkBQ3awDaeU8HdFMWGcYV02dWN+EUBvmxrdO5krJQEcPwFwfNR4czyXuEfFOBS8RAeUsbo1lf4PMgir4LYM5YAAA",
    },
    {
      id: "fishermans-wharf",
      slug: "fishermans-wharf",
      landmark: "Fisherman's Wharf",
      city: "San Francisco, CA",
      alt: "Classic fishing boats moored along Fisherman's Wharf in San Francisco",
      position: "center 52%",
      lqip: "data:image/webp;base64,UklGRhQBAABXRUJQVlA4IAgBAACwBQCdASogABYAPtFWo0uoJKMhsAgBABoJaACxHyGvWTSYwIyufDFtdqzFH9kO9QRFQ1XOTPAA+NwgPF9AnglpMHNsjHZ8jh9T0T9+G5aWF0BSFFMuTFX/SRLSwEe1KQVpeIWrqk7TbSayGvXKAdjakAmcbVZQXBQpzFdvbyqdc6QFoCBydh+QuWMAazBKdghOc0QlTR4ZyAA/3/nxORD3cRusKCJPvbP4E0rwZfjkM8pxL/S9kGLSyuqjUYuPZOHQk5a8g4Nh6opbF3MWnA7HgzyW2xblorqQVifHAOQjTzIAdRSL2SA19nT4hy0wyINevH+bO/S2+U4dboP8GHY9AjQEeL+AAAA=",
    },
    {
      id: "austin-skyline",
      slug: "austin-skyline",
      landmark: "Lady Bird Lake",
      city: "Austin, TX",
      alt: "Downtown Austin skyline sweeping along Lady Bird Lake and the boardwalk",
      position: "center 46%",
      lqip: "data:image/webp;base64,UklGRuQAAABXRUJQVlA4INgAAACQBQCdASogABYAPr1SnkunJSKht/qoAOAXiWoAsO2MdtvKKQX//hin/SnAwOA9u0368P4OIAD6XnZ6JwJI6CXQsdPuK/biHl8KB00yg3CH+Y6SMyyKuL4/bfHRGIoQ9ll/gj6h3FBUwa06VUS4A2W3sMLDsA38AFDixQnKCFbVe+j0sfbOt3m7yh1xgajwpWiiAZCZ0nRPXYGgoleC9Q1LvsKXi6JOG0oh6YytSjjX+WxCH4mNVcUE7jaIbV7r3vWpMbslPMBRBbuLKSjeKLPjdYQ25/t6dAA=",
    },
    {
      id: "chicago-downtown",
      slug: "chicago-downtown",
      landmark: "Downtown Skyline",
      city: "Chicago, IL",
      alt: "Downtown Chicago skyline and John Hancock Center rising through lakefront clouds",
      position: "center 42%",
      lqip: "data:image/webp;base64,UklGRtYAAABXRUJQVlA4IMoAAADwBQCdASogABYAPtFaqU2oJSQiKAqpABoJZwDIFkAAVzEY5Bzu3n+5lm9Xi2nH2/aGSmaYcfCNAAD99fOdwOEFmdobJEkP2/tsugzehqU1PjztGsfjTmhTHUQvYpPsfbU2IAqDf2xjMyICkJTOFk72YKvTehkDuguu6KaKZFI89mtD4e0NXd2U59qAlKqpIE3/hXxWZk7ZdfrmFg/Egv8CFnsBQjFXkE4JFvxXxNg6Uga3FWK1dfZHKwyTtAQew82gN5ze6m/MCAAA",
    },
    {
      id: "seattle-skyline",
      slug: "seattle-skyline",
      landmark: "Space Needle & Kerry Park",
      city: "Seattle, WA",
      alt: "Golden hour view of the Space Needle and Seattle skyline from Kerry Park",
      position: "center 38%",
      lqip: "data:image/webp;base64,UklGRhYBAABXRUJQVlA4IAoBAAAQBgCdASogABYAPtFYpU0oJSOiMBgIAQAaCWwArC8+Ji5aoA83S1dAxSC7NMUBc2XSmkqN/OrZNwAA/rtepfP+6B7AHe8D8aClHwnQLaUhGH9JQgK4nJ+6d5+mAYCVaRcUDonb9Qf2k72DF/BH6/VkYRJooABoCF7h3CU78dwhrcxQ/OsSCiIfI/hQXFTJY7Zpc0jhN6QF44xOxk8s7fwsZHm36uuGVILCTJ7ZNGc1ZcBTBPxNIYxS5t20eNFhlMFO6ajC8kMdht+bG0483drTVMMix71KKmBOIcpS19n3hwBPTW95uWdQnce/Uh91hjYA+A2FBlD2QVrPs7TFXjgzExgsnKI2rjwAAA==",
    },
    {
      id: "golden-gate",
      slug: "golden-gate",
      landmark: "Golden Gate Bridge",
      city: "San Francisco, CA",
      alt: "Golden Gate Bridge illuminated through twilight coastal fog over San Francisco Bay",
      position: "center 48%",
      lqip: "data:image/webp;base64,UklGRrAAAABXRUJQVlA4IKQAAACQBQCdASogABQAPtFYoUuoJSMhsBgMAQAaCWYAuy+vAMg977V7CNfhYKlqo9C/rfxxFH0R4AD+gm7SecGJwJ3OxLZK9vKFIe0iYogkrHQKYDVFiL0rS37wELRHNxFwQevglNpx/5N8IJVL6udNtT2Z4VH57+PKqiR+01jAS4TFfKBDb3sBJ8wAfvz/cEvQ1x3cvxPEOYR4QPu6N3w7rJvnngAAAA==",
    },
    {
      id: "austin-dusk",
      slug: "austin-dusk",
      landmark: "Downtown Skyline at Dusk",
      city: "Austin, TX",
      alt: "Downtown Austin skyline glowing softly at dusk",
      position: "center 45%",
      lqip: "data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAABwBACdASogAA4APtFcpkyoJSOiMAgBABoJZQC1CL/CG6uG+Sgb5WvH+sA0AAD+05U5Cj2FJ8WWo86oJE1zsTUVf/Ma1Mh793/bnnDtgUIsS3yes7kLTkQQBoyv6PHjoDZJm+X6IccmC9pI1dBMZipCuhWuyYFZpqnGUXwZLhYYLQPNIJz5t3jyamfpNYxyMROdIO8BSDEB/+aygAA=",
    },
  ] satisfies CityScene[],
};
