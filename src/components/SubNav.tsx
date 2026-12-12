export default function SubNav({
  links,
}: {
  links: { href: string; label: string; title?: string }[];
}) {
  return (
    <section className="sticky top-0 z-30 border-b border-line bg-[var(--site-page-bg)] shadow-md">
      <div className="mx-auto w-full max-w-6xl px-4">
        <ul className="m-0 flex list-none flex-wrap gap-x-6 p-0">
          {links.map((link) => (
            <li key={`${link.href}-${link.label}`}>
              <a
                href={link.href}
                title={link.title ?? link.label}
                className="block py-3 font-bold text-ink no-underline hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
