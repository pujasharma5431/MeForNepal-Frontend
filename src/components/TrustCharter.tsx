/** Content for /guidelines — not shown on the home page. */
export function TrustCharter() {
  return (
    <div className="mx-auto max-w-6xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
        How we treat truth here
      </p>
      <h1 className="font-display mt-2 text-3xl font-bold text-foreground sm:text-4xl">
        Open source is the code—not a free pass to invent facts
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Anyone can read and improve how MeForNepal is built. That does{" "}
        <strong className="font-medium text-foreground">not</strong> mean
        random edits on-screen are “official.” Crowd updates are{" "}
        <strong className="font-medium text-foreground">community signals</strong>
        : useful when they carry sources, harmful when they’re rumors dressed as
        certainty.
      </p>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: "Cite, don’t vibes",
            body: "Progress notes should point to links, documents, or reporting others can check—not “trust me bro.”",
          },
          {
            title: "Moderation is the product",
            body: "Submissions can be queued, flagged, or removed. The goal is a trustworthy public classroom, not a shout wall.",
          },
          {
            title: "No impersonation",
            body: "Don’t claim to be a party, MP, or journalist if you aren’t. Nicknames are fine; fraud isn’t.",
          },
        ].map((item) => (
          <li
            key={item.title}
            className="rounded-2xl border border-border bg-card p-5 text-sm shadow-sm"
          >
            <h2 className="font-display text-base font-semibold text-foreground">
              {item.title}
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {item.body}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
