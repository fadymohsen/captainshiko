import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Coach Mohamed Roshdy — Links",
  description:
    "All links for Coach Mohamed Roshdy — coaching plans, app download, social media, and WhatsApp.",
  openGraph: {
    title: "Coach Mohamed Roshdy — Links",
    description: "Coaching plans, app, and social links.",
    images: [{ url: "https://www.coachmohamedroshdy.com/og-image.jpg" }],
  },
};

const links = [
  {
    label: "Start Your Transformation",
    sublabel: "View all coaching plans",
    href: "/ar/plans",
    internal: true,
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    featured: true,
  },
  {
    label: "Download My App",
    sublabel: "Available on the App Store",
    href: "https://apps.apple.com/eg/app/coach-mohamed-roshdy/id6767740983",
    internal: false,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
      </svg>
    ),
    featured: false,
  },
  {
    label: "WhatsApp",
    sublabel: "Chat with the team directly",
    href: "https://wa.me/201553038830",
    internal: false,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    featured: false,
  },
  {
    label: "Instagram",
    sublabel: "@shikoahmed88",
    href: "https://www.instagram.com/shikoahmed88",
    internal: false,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
    featured: false,
  },
  {
    label: "TikTok",
    sublabel: "@shikoahmed66",
    href: "https://www.tiktok.com/@shikoahmed66",
    internal: false,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.73a8.19 8.19 0 004.76 1.52V6.8a4.84 4.84 0 01-1-.11z" />
      </svg>
    ),
    featured: false,
  },
  {
    label: "Facebook",
    sublabel: "@shikoahmed88",
    href: "https://www.facebook.com/shikoahmed88",
    internal: false,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    featured: false,
  },
  {
    label: "YouTube",
    sublabel: "@shikoahmed9449",
    href: "https://www.youtube.com/@shikoahmed9449",
    internal: false,
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    featured: false,
  },
];

export default function LinksPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col items-center px-4 py-16 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative w-full max-w-sm flex flex-col items-center gap-6">

        {/* Avatar */}
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-accent/40 shadow-[0_0_30px_rgba(165,34,34,0.3)]">
            <Image
              src="/hero-coach.jpg"
              alt="Coach Mohamed Roshdy"
              width={96}
              height={96}
              className="object-cover object-top w-full h-full"
              priority
            />
          </div>
          {/* Verified badge */}
          <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-accent rounded-full flex items-center justify-center border-2 border-background shadow-lg">
            <svg className="w-3.5 h-3.5 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
        </div>

        {/* Identity */}
        <div className="text-center">
          <h1 className="text-xl font-black tracking-tight">Coach Mohamed Roshdy</h1>
          <p className="text-sm text-muted mt-1 font-medium">
            Certified Fitness &amp; Nutrition Coach
          </p>
          <div className="flex items-center justify-center gap-1.5 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[11px] text-accent-light font-bold uppercase tracking-widest">
              Precision Nutrition L1 Certified
            </span>
          </div>
        </div>

        {/* Links */}
        <div className="w-full flex flex-col gap-3 mt-2">
          {links.map((link) => {
            const Tag = link.internal ? Link : "a";
            const externalProps = link.internal
              ? {}
              : { target: "_blank", rel: "noopener noreferrer" };

            return (
              <Tag
                key={link.label}
                href={link.href}
                {...externalProps}
                className={`group flex items-center gap-4 w-full px-5 py-4 rounded-2xl border transition-all duration-300 active:scale-[0.98] ${
                  link.featured
                    ? "bg-accent border-accent text-white shadow-[0_8px_30px_rgba(165,34,34,0.35)] hover:bg-accent-light hover:border-accent-light hover:shadow-[0_8px_40px_rgba(165,34,34,0.5)]"
                    : "bg-white/[0.04] border-white/10 hover:bg-white/[0.08] hover:border-white/20"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  link.featured
                    ? "bg-white/20"
                    : "bg-white/5 group-hover:bg-white/10"
                } transition-colors`}>
                  {link.icon}
                </div>
                <div className="flex-1 text-left">
                  <p className={`text-sm font-black ${link.featured ? "text-white" : "text-foreground"}`}>
                    {link.label}
                  </p>
                  <p className={`text-[11px] font-medium mt-0.5 ${link.featured ? "text-white/70" : "text-muted"}`}>
                    {link.sublabel}
                  </p>
                </div>
                <svg
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${
                    link.featured ? "text-white/70" : "text-muted"
                  }`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Tag>
            );
          })}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/5 mt-2" />

        {/* Footer */}
        <div className="flex flex-col items-center gap-3">
          <Link
            href="/ar"
            className="text-xs text-muted hover:text-accent-light transition-colors font-bold uppercase tracking-widest"
          >
            coachmohamedroshdy.com
          </Link>
          <p className="text-[10px] text-white/20 font-medium">
            &copy; {new Date().getFullYear()} Coach Mohamed Roshdy
          </p>
        </div>

      </div>
    </main>
  );
}
