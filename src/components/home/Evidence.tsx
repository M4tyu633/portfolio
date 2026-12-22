import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Signal";
const photos = [
  {
    src: "/work/khanpanion/award-cheque.webp",
    href: "/work/khanpanion",
    name: "Khanpanion",
    alt: "The Khanpanion team holding the ₱200,000 prize check.",
  },
  {
    src: "/work/egovmed/team.webp",
    href: "/achievements/egov-hackathon",
    name: "eGovMed",
    alt: "The team with their medals at eGov Hackathon PH.",
  },
  {
    src: "/work/tumbang/team-stage.webp",
    href: "/achievements/gear-up-ncr",
    name: "Tumbang Preso",
    alt: "BH Studios on stage at Gear Up NCR.",
  },
];
export default function Evidence() {
  return (
    <div className="ml-proof">
      {photos.map((p) => (
        <Link key={p.name} href={p.href} prefetch={false}>
          <Image
            src={p.src}
            width={800}
            height={600}
            alt={p.alt}
            sizes="(max-width: 740px) 80vw, 30vw"
          />
          <span>
            {p.name} <Arrow />
          </span>
        </Link>
      ))}
    </div>
  );
}
