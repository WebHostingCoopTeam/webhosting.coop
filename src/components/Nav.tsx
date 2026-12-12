"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";

interface NavCard {
  title: string;
  href: string;
  img: string;
  text: string;
  button: string;
}

const HOSTING: NavCard[] = [
  {
    title: "Web Hosting",
    href: "/website-hosting",
    img: "/images/template/websites.svg",
    text: "Get a website online and start enjoying feature-rich website hosting",
    button: "View Hosting Plans",
  },
  {
    title: "Cloud Hosting",
    href: "/cloud-hosting",
    img: "/images/template/clouds.svg",
    text: "Host your application or website in the WebHosting.coop cloud",
    button: "View Hosting Plans",
  },
  {
    title: "Dedicated Hosting",
    href: "/dedicated-hosting",
    img: "/images/template/servers.svg",
    text: "Experience high performance dedicated hosting at an affordable cost",
    button: "View Hosting Plans",
  },
  {
    title: "Enterprise Hosting",
    href: "/enterprise-hosting",
    img: "/images/template/enterprise.svg",
    text: "Cluster your web hosting environments to gain the ultimate advantage",
    button: "View Hosting Plans",
  },
];

const COMPANY: NavCard[] = [
  {
    title: "About .COOP",
    href: "/about-coop",
    img: "/images/template/membership.svg",
    text: "Learn about all the advantages of joining a cooperative",
    button: "Learn More",
  },
  {
    title: "About WHC",
    href: "/about-us",
    img: "/images/template/whc.svg",
    text: "Learn about who WebHosting.coop is and our mission",
    button: "Learn More",
  },
  {
    title: "Technology",
    href: "/datacenters-technology",
    img: "/images/template/technology.svg",
    text: "Learn about the amazing technology that runs WebHosting.coop",
    button: "Learn More",
  },
  {
    title: "Contact Us",
    href: "/contact-us",
    img: "/images/template/contact.svg",
    text: "Learn about the different methods and ways for contacting us",
    button: "Learn More",
  },
];

function MegaMenu({ cards }: { cards: NavCard[] }) {
  return (
    <div className="grid grid-cols-2 gap-4 p-6 lg:grid-cols-4">
      {cards.map((card) => (
        <div key={card.href} className="text-center">
          <h2 className="m-0 text-lg font-bold">
            <Link href={card.href} className="text-primary-deep no-underline hover:underline">
              {card.title}
            </Link>
          </h2>
          <div>
            <Link href={card.href}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" src={card.img} className="mx-auto h-20 w-auto" />
            </Link>
          </div>
          <p className="text-sm text-body">{card.text}</p>
          <div>
            <Link href={card.href} className="btn btn-ghost btn-e">
              {card.button}
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

const linkCls =
  "block px-4 py-4 font-bold text-primary-deep no-underline hover:text-primary";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  return (
    <section className="relative bg-white shadow-[0_1px_0_var(--whc-border)]">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between px-4">
        <div className="py-2">
          <Link href="/" aria-label="WebHosting.coop home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/template/new-logo.svg"
              alt="WebHosting.coop - Cooperative Web Hosting"
              title="WebHosting.coop"
              className="h-14 w-auto"
            />
          </Link>
        </div>
        <button
          type="button"
          className="rounded border border-line p-2 lg:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="mb-1 block h-0.5 w-6 bg-primary-deep" />
          <span className="mb-1 block h-0.5 w-6 bg-primary-deep" />
          <span className="block h-0.5 w-6 bg-primary-deep" />
        </button>

        {/* Desktop nav with mega-dropdowns (hover / focus-within). */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="m-0 flex list-none items-stretch p-0">
            <li>
              <Link href="/domain-names" className={linkCls}>
                Domain Names
              </Link>
            </li>
            <li className="group">
              <Link href="/domain-names" className={linkCls} aria-haspopup="true">
                Web Hosting <Icon name="caret-down" />
              </Link>
              <div className="invisible absolute inset-x-0 top-full z-40 border-t border-line bg-white opacity-0 shadow-whc transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="mx-auto max-w-6xl">
                  <MegaMenu cards={HOSTING} />
                </div>
              </div>
            </li>
            <li>
              <Link href="/membership" className={linkCls}>
                Membership
              </Link>
            </li>
            <li className="group">
              <button type="button" className={`${linkCls} cursor-pointer bg-transparent`} aria-haspopup="true">
                Company <Icon name="caret-down" />
              </button>
              <div className="invisible absolute inset-x-0 top-full z-40 border-t border-line bg-white opacity-0 shadow-whc transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="mx-auto max-w-6xl">
                  <MegaMenu cards={COMPANY} />
                </div>
              </div>
            </li>
            <li>
              <Link href="/contact-us" className={linkCls}>
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Mobile nav. */}
      {open && (
        <nav aria-label="Mobile" className="border-t border-line lg:hidden">
          <ul className="m-0 list-none p-0">
            <li>
              <Link href="/domain-names" className={linkCls} onClick={() => setOpen(false)}>
                Domain Names
              </Link>
            </li>
            {(
              [
                ["Web Hosting", HOSTING],
                ["Company", COMPANY],
              ] as const
            ).map(([label, cards]) => (
              <li key={label}>
                <button
                  type="button"
                  className={`${linkCls} w-full cursor-pointer bg-transparent text-left`}
                  aria-expanded={mobileSection === label}
                  onClick={() =>
                    setMobileSection((v) => (v === label ? null : label))
                  }
                >
                  {label} <Icon name="caret-down" />
                </button>
                {mobileSection === label && (
                  <ul className="m-0 list-none bg-surface p-0">
                    {cards.map((card) => (
                      <li key={card.href}>
                        <Link
                          href={card.href}
                          className="block px-8 py-2 text-primary-deep no-underline"
                          onClick={() => setOpen(false)}
                        >
                          {card.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li>
              <Link href="/membership" className={linkCls} onClick={() => setOpen(false)}>
                Membership
              </Link>
            </li>
            <li>
              <Link href="/contact-us" className={linkCls} onClick={() => setOpen(false)}>
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </section>
  );
}
