"use client";

import { FormEvent, useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import Link from "next/link";
import { communityMembers } from "./community/members";
import { youthWings } from "./youth/wings";
import { ThemeToggle } from "./theme-toggle";

const activities = [
  {
    category: "Digital",
    date: "In development",
    title: "Member Website and App Profiles",
    text: "Building a Jamat website and app with an individual profile for every member.",
    result: "Member profiles",
  },
  {
    category: "Social",
    date: "Upcoming",
    title: "Memon Community Census",
    text: "A census initiative to update community information and support better planning and services.",
    result: "Community initiative",
  },
  {
    category: "Education",
    date: "Upcoming",
    title: "Board Exam Preparation Session",
    text: "A focused study and guidance session for students preparing for their upcoming board examinations.",
    result: "Student support",
  },
  {
    category: "Health",
    date: "Upcoming",
    title: "Community Health Camp",
    text: "A health camp offering community members checkups and health guidance.",
    result: "Community health",
  },
  {
    category: "Sports",
    date: "",
    title: "Badminton Games in the Hall",
    text: "Indoor badminton games are being planned for community members at Batviya Celebration Hall.",
    result: "Indoor sports",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [progress, setProgress] = useState(0);
  const [ok, setOk] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [contactFailed, setContactFailed] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setProgress(78), 300);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const sections = [
      "about",
      "services",
      "support",
      "body",
      "youth",
      "events",
      "contact",
    ]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const updateNavigation = () => {
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress =
        documentHeight > 0 ? (window.scrollY / documentHeight) * 100 : 0;
      const progressBar = document.getElementById("prog");

      if (progressBar) {
        progressBar.style.transform = `scaleX(${scrollProgress / 100})`;
      }

      let currentSection = "";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 150) {
          currentSection = section.id;
        }
      }
      setActiveSection(currentSection);
    };

    updateNavigation();
    window.addEventListener("scroll", updateNavigation, { passive: true });
    return () => window.removeEventListener("scroll", updateNavigation);
  }, []);

  async function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    setOk("");
    setContactFailed(false);
    if (!serviceId || !templateId || !publicKey) {
      setContactFailed(true);
      setOk("Contact form is unavailable. Please email billkarosales@gmail.com.");
      return;
    }

    setIsSending(true);
    try {
      await emailjs.sendForm(serviceId, templateId, form, { publicKey });
      setOk("Your message has been sent. We will be in touch soon.");
      form.reset();
    } catch (error) {
      console.error("EmailJS contact form submission failed:", error);
      setContactFailed(true);
      setOk(
        "We couldn't send your message. Please try again or email billkarosales@gmail.com.",
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <>
      <nav className={menuOpen ? "open" : ""}>
        <div className="wrap">
          <a className="logo" href="#top" aria-label="Kacchi Memon Jamat home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/kacchi-memon-jamat-logo.png" alt="" />
          </a>
          <ul>
            <li>
              <a
                className={activeSection === "about" ? "active" : ""}
                aria-current={activeSection === "about" ? "location" : undefined}
                href="#about"
                onClick={() => setMenuOpen(false)}
              >
                About
              </a>
            </li>
            <li>
              <a
                className={activeSection === "services" ? "active" : ""}
                aria-current={activeSection === "services" ? "location" : undefined}
                href="#services"
                onClick={() => setMenuOpen(false)}
              >
                Services
              </a>
            </li>
            <li>
              <a
                className={activeSection === "support" ? "active" : ""}
                aria-current={activeSection === "support" ? "location" : undefined}
                href="#support"
                onClick={() => setMenuOpen(false)}
              >
                Support
              </a>
            </li>
            <li>
              <a
                className={activeSection === "body" ? "active" : ""}
                aria-current={activeSection === "body" ? "location" : undefined}
                href="#body"
                onClick={() => setMenuOpen(false)}
              >
                Executive body
              </a>
            </li>
            <li>
              <a
                className={activeSection === "youth" ? "active" : ""}
                aria-current={activeSection === "youth" ? "location" : undefined}
                href="#youth"
                onClick={() => setMenuOpen(false)}
              >
                Youth Committee
              </a>
            </li>
            <li>
              <a
                className={activeSection === "events" ? "active" : ""}
                aria-current={activeSection === "events" ? "location" : undefined}
                href="#events"
                onClick={() => setMenuOpen(false)}
              >
                Events
              </a>
            </li>
            <li>
              <a
                className={activeSection === "contact" ? "active" : ""}
                aria-current={activeSection === "contact" ? "location" : undefined}
                href="#contact"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </a>
            </li>
            <li className="mj">
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Join the Jamat
              </a>
            </li>
          </ul>
          <div className="nav-actions">
            <ThemeToggle />
            <button
              className="menu"
              aria-label="Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <i />
              <i />
              <i />
            </button>
            <a className="join" href="#contact">
              Become a member <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="prog" id="prog" />
        </div>
      </nav>

      <div className="tick" aria-label="Announcements">
        <div>
          <span>Healthcare camp is being organized</span>
          <span>New school from nursery to class 4 is under construction</span>
          <span>Sports turf coming soon</span>
          <span>Hall and lawn open for booking</span>
          <span>Youth wing welcomes new volunteers</span>
        </div>
      </div>

      <main id="home">
        <header className="hero pat" id="top">
          <div className="wrap">
            <div>
              <small>From the white deserts of Kutch to the world</small>
              <h1>
                <span>Kacchi</span> <span>Memon</span> <span>Jamat</span>{" "}
                <span className="hero-place">Ner</span>
              </h1>
              <p>
                One community, one family. We stand together in education,
                health, welfare and heritage, wherever our people live.
              </p>
              <div className="rot">
                Together in <span id="rw">education</span>
              </div>
              <div className="cta">
                <a className="btn sunb" href="#contact">
                  Join the Jamat
                </a>
                <a className="btn ghost" href="#body">
                  Meet our leaders
                </a>
              </div>
            </div>
            <div className="arch" aria-hidden="true">
              <i />
              <div>
                <b />
                <span>Est. 1950</span>
              </div>
              <aside>
                <em>Next up</em>
                <strong>Healthcare camp</strong>
              </aside>
            </div>
          </div>
        </header>

        <div className="stats">
          <div className="wrap">
            <div className="box">
              <p>
                <b>1000+</b>
                <span>Registered members</span>
              </p>
              <p>
                <b>3,00+</b>
                <span>Families</span>
              </p>
              <p>
                <b>100+</b>
                <span>Students supported</span>
              </p>
              <p>
                <b>75+</b>
                <span>Years of service</span>
              </p>
            </div>
          </div>
        </div>

        <section id="about">
          <div className="wrap about">
            <div className="rv in">
              <h2>Rooted in Kutch, growing in Ner</h2>
              <p className="lead">
                Kacchi Memons are known for trade, trust and generosity. Our
                Jamat carries that tradition forward by supporting families
                through every stage of life and keeping our culture alive for
                the next generation.
              </p>
            </div>
            <div className="quote rv in">
              <h3>Our promise</h3>
              <p>
                Transparent service, equal respect for every member, and help
                that reaches the families who need it most.
              </p>
            </div>
          </div>
        </section>

        <section className="msg pat" id="message">
          <div className="wrap rv in">
            <div className="mq" aria-hidden="true">
              “
            </div>
            <blockquote>
              A Jamat is not a building or a list of names. It is families who
              show up for one another. Our doors are open to every member who
              wishes to learn, serve and belong.
            </blockquote>
            <div className="by">
              <div className="av" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/president.png" alt="" />
              </div>
              <div>
                <b>Mohammad Mussa Haji Iqbal Tikki</b>
                <span>President, Kacchi Memon Jamat</span>
              </div>
            </div>
          </div>
        </section>

        <section className="alt" id="services">
          <div className="wrap">
            <h2 className="rv in">What the Jamat offers</h2>
            <p className="lead rv in">
              Practical help for every stage of life.
            </p>
            <div className="grid">
              <div className="card rv in">
                <div className="ic">🎓</div>
                <h3>Education</h3>
                <p>
                  Scholarships, fee support and our school from nursery to
                  class 4.
                </p>
              </div>
              <div className="card rv in">
                <div className="ic">🏥</div>
                <h3>Health care</h3>
                <p>
                  Medical aid, free camps, hospital partnerships, and an
                  upcoming ambulance service equipped with oxygen.
                </p>
              </div>
              <div className="card rv in">
                <div className="ic">💍</div>
                <h3>Marriage bureau</h3>
                <p>
                  A trusted, confidential platform to find suitable matches.
                </p>
              </div>
              <div className="card rv in">
                <div className="ic">🤝</div>
                <h3>Welfare fund</h3>
                <p>Zakat and donations delivered with clear reporting.</p>
              </div>
              <div className="card rv in">
                <div className="ic">💼</div>
                <h3>Business network</h3>
                <p>
                  Connect with local business owners, share expertise, build
                  partnerships and promote community businesses.
                </p>
              </div>
              <div className="card rv in">
                <div className="ic">🕌</div>
                <h3>Hall and lawn</h3>
                <p>
                  Book Batviya Celebration Hall or the lawn as separate venues
                  for weddings, meetings and community gatherings.
                </p>
              </div>
              <div className="card rv in">
                <div className="ic">⚽</div>
                <h3>Individual Sports Support</h3>
                <p>
                  Sports guidance and support for individual members in
                  cricket, football and other activities, including access to
                  the upcoming community sports turf.
                </p>
              </div>
              <div className="card rv in">
                <div className="ic">💻</div>
                <h3>Startup IT &amp; Support</h3>
                <p>
                  IT guidance, technical support, startup resources and shared
                  IT job opportunities for community members.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="support-section" id="support">
          <div className="wrap">
            <header className="support-heading rv in">
              <span className="support-eyebrow">KACCHI MEMON JAMAT · 2026</span>
              <h2>Community support</h2>
              <p>
                Practical assistance for households, local businesses,
                healthcare and education.
              </p>
            </header>
            <article className="support-monthly rv in">
              <div className="support-monthly-heading">
                <span>HOUSEHOLD ASSISTANCE</span>
                <h3>Monthly family support</h3>
                <p>12 monthly cheques for each household listed.</p>
              </div>
              <div className="support-monthly-grid">
                <div className="support-monthly-item">
                  <strong>₹8,000</strong>
                  <p>
                    <b>5 households</b>
                    <span>per month · 12 cheques</span>
                  </p>
                </div>
                <div className="support-monthly-item">
                  <strong>₹12,000</strong>
                  <p>
                    <b>2 households</b>
                    <span>per month · 12 cheques</span>
                  </p>
                </div>
                <div className="support-monthly-item">
                  <strong>₹10,000</strong>
                  <p>
                    <b>3 households</b>
                    <span>per month · 12 cheques</span>
                  </p>
                </div>
              </div>
            </article>
            <div className="support-grid">
              <article className="support-card rv in">
                <span className="support-card-label">BUSINESS DEVELOPMENT</span>
                <h3>Business loans</h3>
                <div className="support-metric">
                  <strong>₹2 lakh</strong>
                  <span>Total in interest-bearing loans across 18 business owners</span>
                </div>
              </article>
              <article className="support-card rv in">
                <span className="support-card-label">HOUSING</span>
                <h3>Housing assistance</h3>
                <div className="support-metric">
                  <strong>15</strong>
                  <span>people helped with housing</span>
                </div>
              </article>
              <article className="support-card rv in">
                <span className="support-card-label">HEALTHCARE</span>
                <h3>Medical assistance</h3>
                <div className="support-metric">
                  <strong>5</strong>
                  <span>people received medical help</span>
                </div>
              </article>
              <article className="support-card rv in">
                <span className="support-card-label">SCHOOL EDUCATION</span>
                <h3>Students supported</h3>
                <div className="support-metric">
                  <strong>18</strong>
                  <span>students from Class 1 through Class 12</span>
                </div>
              </article>
              <article className="support-card rv in">
                <span className="support-card-label">HIGHER EDUCATION</span>
                <h3>Professional studies</h3>
                <div className="support-metric">
                  <strong>2</strong>
                  <span>students · 1 BAMS and 1 BDS</span>
                </div>
              </article>
            </div>
            <p className="support-date">
              Figures shared by the Jamat as of 24 November 2026.
            </p>
          </div>
        </section>

        <section className="executive" id="body">
          <div className="wrap">
            <h2 className="rv in">Executive body</h2>
            <p className="lead rv in">
              Meet the elected leaders serving the Kacchi Memon Jamat.
            </p>
            <div className="team executive-team">
              {communityMembers.slice(0, 2).map((member, index) => (
                <div
                  className={`mem executive-card rv in${index === 0 ? " lead1" : ""}`}
                  key={member.name}
                >
                  <div className="av executive-avatar" aria-hidden="true">
                    {member.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={member.image} alt="" />
                    ) : (
                      member.initials
                    )}
                  </div>
                  <div>
                    <h3>{member.name}</h3>
                    <p>{member.description}</p>
                    <span className="role">{member.position}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="directory-link">
              <Link className="btn sunb" href="/community">
                View all community members →
              </Link>
            </p>
          </div>
        </section>

        <section className="alt" id="journey">
          <div className="wrap">
            <h2 className="rv in">Our journey</h2>
            <p className="lead rv in">
              New leadership and community initiatives are shaping the Jamat’s
              next chapter.
            </p>
            <div className="journey-milestones rv in">
              <article className="journey-milestone">
                <small>24 November 2025</small>
                <h3>Executive body formed</h3>
                <p>
                  The current executive body took shape and began leading
                  community services and initiatives.
                </p>
              </article>
              <article className="journey-milestone">
                <small>22 November 2026</small>
                <h3>Youth body formed</h3>
                <p>
                  A new youth body was formed to organize activities and support
                  the next generation.
                </p>
              </article>
              <article className="journey-milestone">
                <small>10 January 2027</small>
                <h3>Hall and lawn inauguration</h3>
                <p>
                  Batviya Celebration Hall and the lawn are scheduled to be
                  inaugurated by Memon Iqbal Officer, Head of the Memon
                  Committee of India.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="youth pat" id="youth">
          <div className="wrap">
            <h2 className="rv in">Youth Committee</h2>
            <p className="lead rv in">
              Youth activities are organized across five wings, each focused on
              serving and supporting the community.
            </p>
            <div className="grid youth-wings">
              {youthWings.map((wing) => (
                <article className="card rv in" key={wing.name}>
                  <div className="ic">{wing.icon}</div>
                  <h3>{wing.name}</h3>
                  <p>{wing.description}</p>
                  <div className="wing-members">
                    <span className="member-count">
                      {wing.members.length} members
                    </span>
                    <Link className="btn wing-members-link" href={`/youth/${wing.slug}`}>
                      View Members
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <h3 className="activities-heading">Recent activities</h3>
            <div className="chips" role="group" aria-label="Filter activities">
              {["All", "Digital", "Social", "Education", "Health", "Sports"].map((name) => (
                <button
                  key={name}
                  className="chip"
                  aria-pressed={filter === name}
                  onClick={() => setFilter(name)}
                >
                  {name}
                </button>
              ))}
            </div>
            <div className="acts">
              {activities
                .filter((item) => filter === "All" || item.category === filter)
                .map((item) => (
                  <div className="act" key={item.title}>
                    {item.date && <small>{item.date}</small>}
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <em>{item.result}</em>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <section className="alt" id="facilities">
          <div className="wrap">
            <h2 className="rv in">Our facilities</h2>
            <p className="lead rv in">
              Batviya Celebration Hall and the lawn are separate venues, each
              booked on its own.
            </p>
            <div className="fac">
              <div className="fc rv in">
                <div className="top">🏛️</div>
                <div className="txt">
                  <h3>Batviya Celebration Hall</h3>
                  <p>
                    An indoor venue for weddings, meetings and community
                    gatherings.
                  </p>
                  <span className="tag">Open for booking</span>
                </div>
              </div>
              <div className="fc lawn rv in">
                <div className="top">🌿</div>
                <div className="txt">
                  <h3>Jamat lawn</h3>
                  <p>
                    An open lawn for weddings and large celebrations, booked
                    separately from the hall.
                  </p>
                  <span className="tag">Open for booking</span>
                </div>
              </div>
              <div className="fc turf rv in">
                <div className="top">⚽</div>
                <div className="txt">
                  <h3>Sports turf</h3>
                  <p>
                    A new turf for cricket and football, built for our youth and
                    families.
                  </p>
                  <span className="tag soon">Coming soon</span>
                </div>
              </div>
            </div>
            <div className="proj rv in">
              <div className="ic">🏫</div>
              <div>
                <h3>New Jamat school, nursery to class 4</h3>
                <p>
                  Our school is under construction. It will give young children
                  a strong start close to home, with more classes to follow.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="events">
          <div className="wrap cols">
            <div>
              <h2 className="rv in">Upcoming events</h2>
              <div className="ev rv in">
                <div className="d soon">
                  Soon<small>TBA</small>
                </div>
                <div>
                  <h3>Board Exam Preparation Session</h3>
                  <p>
                    A session for board students on how to study, prepare and
                    write exam papers.
                  </p>
                </div>
              </div>
              <div className="ev rv in">
                <div className="d soon">
                  Soon<small>TBA</small>
                </div>
                <div>
                  <h3>Community Healthcare Camp</h3>
                  <p>Upcoming. Date and details to be announced.</p>
                </div>
              </div>
              <div className="ev rv in">
                <div className="d">
                  10<small>JAN 2027</small>
                </div>
                <div>
                  <h3>Batviya Celebration Hall and Lawn Opening</h3>
                  <p>
                    Inaugurated by Memon Iqbal Officer, Head of the Memon
                    Committee of India.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="rv in">Latest notices</h2>
              <div className="ev rv in">
                <div>
                  <h3>Member directory update</h3>
                  <p>Please confirm your family details with the office.</p>
                </div>
              </div>
              <div className="ev rv in">
                <div>
                  <h3>Youth wing volunteers needed</h3>
                  <p>Register for the winter relief drive.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="alt" id="fund">
          <div className="wrap fund">
            <div className="rv in">
              <h2>Support the welfare fund</h2>
              <p className="lead">
                Every contribution of Zakat and Sadaqah goes to education,
                medical care and relief for families in need. Accounts are
                audited and reported to members every year.
              </p>
              <p className="contribute">
                <a className="btn sunb" href="#contact">
                  Contribute
                </a>
                <Link className="btn donor-link" href="/donors">
                  View Donors
                </Link>
              </p>
            </div>
            <div className="fbox rv in">
              <h3>Winter relief drive 2026</h3>
              <p>Ration kits, blankets and medical aid</p>
              <div
                className={`bar ${progress ? "in" : ""}`}
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <i />
              </div>
              <div className="frow">
                <span>
                  <b>78%</b> raised
                </span>
                <span>Goal: set by the council</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="wrap">
            <header className="contact-heading rv in">
              <span className="contact-kicker">We’re here to help</span>
              <h2>Get in touch</h2>
              <p>
                Reach out to the Jamat office for membership, services, events
                or community support.
              </p>
            </header>
            <div className="contact-layout">
              <div className="contact-panel rv in">
                <span className="contact-panel-label">Kacchi Memon Jamat</span>
                <h3>Let’s talk</h3>
                <p className="contact-panel-copy">
                  Our team is ready to listen and help connect you with the
                  right community services.
                </p>
                <div className="contact-details">
                  <div className="contact-detail">
                    <span>Visit our office</span>
                    <strong>Memon Jamat Hall, Ner-445102</strong>
                  </div>
                  <div className="contact-detail">
                    <span>Call us</span>
                    <strong>
                      <a href="tel:9022138746">9022138746</a>
                    </strong>
                  </div>
                  <div className="contact-detail">
                    <span>Email</span>
                    <strong>
                      <a href="mailto:billkarosales@gmail.com">
                        billkarosales@gmail.com
                      </a>
                    </strong>
                  </div>
                </div>
                <div className="response-note">
                  <span aria-hidden="true">✓</span>
                  We usually reply within two working days.
                </div>
              </div>
              <form className="contact-form rv in" onSubmit={submitForm}>
                <div className="contact-form-heading">
                  <h3>Send us a message</h3>
                  <p>
                    Send your message directly to our office using the form.
                  </p>
                </div>
                <div className="contact-fields">
                  <label className="contact-field">
                    <span>Full name</span>
                    <input
                      id="contact-name"
                      name="name"
                      placeholder="Your name"
                      required
                    />
                  </label>
                  <label className="contact-field">
                    <span>Email address</span>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      required
                    />
                  </label>
                  <label className="contact-field contact-message">
                    <span>Your message</span>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="How can we help?"
                      required
                    />
                  </label>
                </div>
                <button className="btn sunb" type="submit" disabled={isSending}>
                  {isSending ? "Sending..." : "Send message"}
                  <span aria-hidden="true">{isSending ? "…" : "→"}</span>
                </button>
                <div
                  id="ok"
                  className={contactFailed ? "contact-error" : "contact-success"}
                  role="status"
                  aria-live="polite"
                >
                  {ok}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="ft">
            <div>
              <b>Kacchi Memon Jamat</b>
              <p>
                Serving our community in education, health, welfare and
                heritage.
              </p>
            </div>
            <div>
              <h4>Explore</h4>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#support">Community support</a>
              <a href="#body">Executive body</a>
              <a href="#youth">Youth Committee</a>
              <a href="#facilities">Facilities</a>
            </div>
            <div>
              <h4>Contact</h4>
              <a href="#contact">Memon Jamat Hall, Ner-445102</a>
              <a href="tel:9022138746">9022138746</a>
              <a href="mailto:kacchimemonjamatner@gmail.com">
                kacchimemonjamatner@gmail.com
              </a>
            </div>
          </div>
          <div className="pw">
            <span>© 2026 Kacchi Memon Jamat. All rights reserved.</span>
            <span>
              Powered by <strong>Sameer Makwani</strong> and{" "}
              <strong>Sarjil Tikki</strong>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
