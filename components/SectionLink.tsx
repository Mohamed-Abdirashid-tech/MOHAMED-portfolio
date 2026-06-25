"use client";

import Link from "next/link";

type SectionLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function SectionLink({ href, children, className }: SectionLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Link href={href} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
