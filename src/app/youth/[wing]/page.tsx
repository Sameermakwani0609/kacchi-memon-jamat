import Link from "next/link";
import { notFound } from "next/navigation";
import { youthWings } from "../wings";
import { ThemeToggle } from "../../theme-toggle";
import { MemberDirectoryList } from "../../member-directory-list";

export function generateStaticParams() {
  return youthWings.map((wing) => ({ wing: wing.slug }));
}

export default async function YouthWingPage({
  params,
}: {
  params: Promise<{ wing: string }>;
}) {
  const { wing: slug } = await params;
  const wing = youthWings.find((item) => item.slug === slug);

  if (!wing) {
    notFound();
  }

  return (
    <main className="directory-page">
      <div className="wrap">
        <div className="directory-toolbar">
          <Link className="back" href="/#youth">
            ← Back to Youth Committee
          </Link>
          <ThemeToggle />
        </div>
        <header className="directory-hero">
          <div>
            <p className="directory-kicker">Youth Committee</p>
            <h1>{wing.name} members</h1>
            <p className="lead">{wing.description}</p>
          </div>
          <span className="directory-hero-mark" aria-hidden="true">
            {wing.icon}
          </span>
        </header>
        <MemberDirectoryList members={wing.members} defaultRole={wing.name} />
      </div>
    </main>
  );
}
