export function PrivacyBlock() {
  return (
    <div className="mx-auto max-w-3xl">
      <h2 className="font-display text-2xl font-bold text-foreground">
        Privacy (draft)
      </h2>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
        <p>
          MeForNepal is built to teach civics and host good-faith community
          notes. This page will be expanded with a full privacy policy before
          any wide launch.
        </p>
        <p>
          <strong className="text-foreground">What we may store:</strong> text
          you submit (hopes, ideas, questions), an optional display name, and
          timestamps. Do not paste passwords, national IDs, or other sensitive
          personal data.
        </p>
        <p>
          <strong className="text-foreground">Open source:</strong> the
          software may be public; that does not automatically publish private
          account data—we aim to keep submissions reviewable and safe.
        </p>
        <p>
          <strong className="text-foreground">Contact:</strong> add a project
          email or form here when you have one for takedown and data questions.
        </p>
      </div>
    </div>
  );
}
