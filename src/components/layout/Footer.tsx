import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Help Center", href: "/help" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-ss-border bg-ss-bg">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between md:px-6">
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs text-ss-text-muted transition-colors hover:text-ss-text"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <p className="text-xs text-ss-text-muted">
          &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
