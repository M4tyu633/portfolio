import Image from "next/image";

export default function ContactEvidence() {
  return (
    <figure className="contact-evidence">
      <Image
        src="/work/tumbang/knockdown.webp"
        alt="The Godot competition build with the can knocked down on the street."
        width={1600}
        height={900}
        sizes="(min-width: 900px) 55vw, 100vw"
      />
      <figcaption>
        <p className="u-meta">Results from the contact probe</p>
        <dl>
          {[
            ["36", "Staged"],
            ["20", "Detected"],
            ["16", "Missed"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <h3 className="u-display">Measuring distance caught all 36.</h3>
        <p>
          The misses clustered around certain targets. Without the probe, I
          would have heard that one character felt unfair and tried to fix it by
          changing a stat.
        </p>
        <small>
          Frame from the competition build. The counts come from the probe.
        </small>
      </figcaption>
    </figure>
  );
}
