import Link from "next/link";
import { ThemeToggle } from "../theme-toggle";
import { DonorDirectory } from "../donor-directory";

const donors = [
  "All Memon Jamat Federation",
  "Anonymous Plot Donor",
  "Anonymous Shop Donor",
  "Punjani Family",
  "Lakadkutta Family",
  "Ramlani Family",
  "All Jamat Members (Combined Contribution)",
];

export default function DonorsPage() {
  return (
    <main className="directory-page">
      <div className="wrap">
        <div className="directory-toolbar">
          <Link className="back" href="/#fund">
            ← Back to welfare fund
          </Link>
          <ThemeToggle />
        </div>
        <header className="directory-hero">
          <div>
            <p className="directory-kicker">Welfare Fund</p>
            <h1>With gratitude</h1>
            <p className="lead">
              We recognize the people and groups whose generosity supports the
              Jamat and its community.
            </p>
          </div>
          <span className="directory-hero-mark" aria-hidden="true">
            ✦
          </span>
        </header>
        <section className="donor-recognition" aria-labelledby="donor-heading">
          <header className="donor-heading">
            <div>
              <span>COMMUNITY SUPPORTERS</span>
              <h2 id="donor-heading">Our donors</h2>
            </div>
            <p>
              Donor names are shared with gratitude. Contribution amounts are
              kept private.
            </p>
          </header>
          <DonorDirectory donors={donors} />
        </section>
      </div>
    </main>
  );
}
