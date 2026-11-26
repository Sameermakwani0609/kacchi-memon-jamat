import Link from "next/link";
import { communityMembers } from "./members";
import { ThemeToggle } from "../theme-toggle";
import { MemberDirectoryList } from "../member-directory-list";

export default function CommunityPage() {
  return (
    <main className="directory-page">
      <div className="wrap">
        <div className="directory-toolbar">
          <Link className="back" href="/#body">
            ← Back to home
          </Link>
          <ThemeToggle />
        </div>
        <header className="directory-hero">
          <div>
            <p className="directory-kicker">Kacchi Memon Jamat</p>
            <h1>Community members</h1>
            <p className="lead">
              Meet the executive body, committee chairs and council members of
              the Jamat.
            </p>
          </div>
          <span className="directory-hero-mark" aria-hidden="true">
            ✦
          </span>
        </header>
        <MemberDirectoryList
          members={communityMembers}
          defaultRole="Community"
        />
      </div>
    </main>
  );
}
