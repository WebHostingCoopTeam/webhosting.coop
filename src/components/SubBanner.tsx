export default function SubBanner({
  title,
  id,
}: {
  title: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className="bg-[linear-gradient(135deg,var(--whc-primary-deep),var(--whc-primary))] text-white"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-14">
        <h1 className="m-0 text-4xl font-extrabold">{title}</h1>
      </div>
    </section>
  );
}
