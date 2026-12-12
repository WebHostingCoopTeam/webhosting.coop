"use client";

import Link from "next/link";
import Icon from "./Icon";

const COLUMNS: { heading: string; links: [string, string, string][] }[] = [
  {
    heading: "Hosting",
    links: [
      ["/website-hosting", "Website Hosting", "Website Hosting"],
      ["/cloud-hosting", "Cloud Hosting", "Cloud Hosting"],
      ["/dedicated-hosting", "Dedicated Hosting", "Dedicated Hosting"],
      ["/enterprise-hosting", "Enterprise Hosting", "Enterprise Hosting"],
    ],
  },
  {
    heading: "Company",
    links: [
      ["/membership", "WebHosting.coop Membership", "Membership"],
      ["/about-us", "About Us", "About Us"],
      ["/datacenters-technology", "Datacenters and Technology", "Technology"],
      // Legacy /non-profits and /cooperatives were dead links; point them
      // at the closest live pages.
      ["/membership", "Non-Profits", "Non-Profits"],
      ["/about-coop", "Cooperative Associations", "Cooperatives"],
      ["/contact-us", "Contact Us", "Contact Us"],
    ],
  },
  {
    heading: "Support",
    links: [
      ["/support", "Technical Support", "Support"],
      // Legacy /knowledgebase was a dead link.
      ["/support", "Knowledgebase", "Knowledgebase"],
      ["/report-abuse", "Report Abuse", "Report Abuse"],
    ],
  },
];

const SOCIAL: [string, string, string][] = [
  ["https://www.facebook.com/Webhostingcoop/", "Facebook", "facebook"],
  ["https://twitter.com/webhostingcoop", "Twitter", "twitter"],
  ["https://www.linkedin.com/company/webhostingcoop", "Linkedin", "linkedin"],
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-primary-deep text-primary-100">
      <section className="mx-auto w-full max-w-6xl px-4 py-12">
        <div className="-mx-3 flex flex-wrap">
          <div className="w-full px-3 lg:w-1/3">
            <p>
              <Link href="/">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/template/new-footer-logo.svg"
                  alt=""
                  className="max-w-80"
                />
              </Link>
            </p>
            <ul className="m-0 flex list-none gap-2 p-0">
              {SOCIAL.map(([href, title, icon]) => (
                <li key={href}>
                  <a
                    href={href}
                    title={title}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={title}
                    className="flex h-10 w-11 items-center justify-center rounded bg-primary-800 text-lg text-primary-200 no-underline hover:bg-primary hover:text-white"
                  >
                    <Icon name={icon} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.heading} className="w-full px-3 sm:w-1/2 lg:w-1/6">
              <h5 className="text-base font-bold text-white">{col.heading}</h5>
              <ul className="m-0 list-none p-0">
                {col.links.map(([href, title, label]) => (
                  <li key={`${href}-${label}`} className="py-1">
                    <Link
                      href={href}
                      title={title}
                      className="text-primary-100 no-underline hover:text-white hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-primary-900">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-sm">
          <p className="m-0">
            Copyright © {year}{" "}
            <Link
              href="/"
              title="WebHosting.coop Internet Cooperative"
              className="text-primary-100 no-underline hover:underline"
            >
              WebHosting.coop Internet Cooperative
            </Link>
          </p>
          <ul className="m-0 flex list-none gap-4 p-0">
            <li>
              <Link href="/privacy-policy" className="text-primary-100 no-underline hover:underline">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="text-primary-100 no-underline hover:underline">
                TOS
              </Link>
            </li>
            <li>
              <em>
                <a
                  href="http://www.freepik.com"
                  target="_blank"
                  rel="noreferrer"
                  title="Good People! <3"
                  className="text-primary-100 no-underline hover:underline"
                >
                  Freepik.com
                </a>
              </em>
            </li>
            <li>
              <a
                href="https://en.wikipedia.org/wiki/Pay_it_forward"
                target="_blank"
                rel="noreferrer"
                title="Pay it Forward"
                className="text-primary-100 no-underline hover:underline"
              >
                π
              </a>
            </li>
          </ul>
        </div>
      </section>
    </footer>
  );
}
