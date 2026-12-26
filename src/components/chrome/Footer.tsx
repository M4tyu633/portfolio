import Waterfront from "./Waterfront";
import Link from "next/link";
import { contact, emailHref } from "@/content/site";
import CopyEmail from "./CopyEmail";
import { Arrow, Monogram } from "@/components/ui/Signal";
export default function Footer() {
  return (
    <footer className="ml-footer" id="contact">
      <div className="ml-wrap">
        <div className="ml-contact">
          <div>
            <h2>
              Get in touch
              <span aria-hidden="true" className="ml-point" />
            </h2>
            <div className="ml-address">
              <a href={emailHref}>{contact.email}</a>
              <CopyEmail />
            </div>
          </div>
          <div className="ml-channels">
            <a
              className="ml-more"
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <Arrow />
            </a>
            <a className="ml-more" href={contact.resume} download>
              Résumé <Arrow icon="download" />
            </a>
          </div>
        </div>
        <Waterfront />
        <div className="ml-end">
          <Link href="/" aria-label="Matthew Labrador, home">
            <Monogram /> Matthew Labrador
          </Link>
          <a href="#top">
            Back to top <Arrow icon="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}
