import { CourtArt } from "./ForecastArt";
import Image from "next/image";
import Notebook from "./Notebook";
import Swarm from "./Swarm";
import Arcade from "./Arcade";
import Heart from "./Heart";
import Trace from "./Trace";
import CivicSun from "./CivicSun";
import { ScanViewer } from "./SceneControls";

export function Artwork({
  theme,
  cover = false,
}: {
  theme: string;
  cover?: boolean;
}) {
  switch (theme) {
    case "khan":
      return <Notebook />;
    case "gov":
      return (
        <>
          <CivicSun />
          <div className="phones">
            {["booking", "home"].map((p) => (
              <div key={p} className="device">
                <Image
                  width={390}
                  height={824}
                  alt={
                    p === "booking"
                      ? "eGovMed appointment scheduling screen"
                      : "eGovMed patient dashboard"
                  }
                  src={`/work/egovmed/screen-${p}.webp`}
                  unoptimized
                  loading={cover ? "lazy" : "eager"}
                />
              </div>
            ))}
          </div>
        </>
      );
    case "tump":
      return (
        <>
          <Image
            className="street"
            alt=""
            src="/work/tumbang/backdrop.webp"
            width={1600}
            height={900}
            sizes={cover ? "(max-width: 740px) 90vw, 43vw" : "100vw"}
            preload={!cover}
          />
          {cover ? (
            <Image
              className="sticker"
              alt=""
              src="/work/tumbang/wordmark.webp"
              width={600}
              height={200}
              sizes="30vw"
            />
          ) : (
            <>
              <div className="stripes" />
              <div className="flags" aria-hidden="true">
                {Array.from({ length: 20 }, (_, i) => (
                  <b key={i} style={{ animationDelay: -i * 0.19 + "s" }} />
                ))}
              </div>
            </>
          )}
        </>
      );
    case "court":
      return <CourtArt />;
    case "chip":
      return <Arcade />;
    case "gly":
      return <Swarm cover={cover} />;
    case "mri":
      return cover ? (
        <>
          <div className="contact-films">
            {["SAG_FLUID_NOFS", "COR_FLUID_FS", "AX_FLUID_FS"].map((code) => (
              <Image
                key={code}
                unoptimized
                width={320}
                height={320}
                src={"/work/reader/" + code + ".jpg"}
                className="compactfilm"
                alt=""
              />
            ))}
          </div>
          <div className="beam" />
        </>
      ) : (
        <ScanViewer />
      );
    case "cardio":
      return (
        <div className="coronary">
          <Heart />
          <Trace />
        </div>
      );
  }
  return null;
}
