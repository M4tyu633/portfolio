import SpriteLab from "@/components/experiments/SpriteLab";
import { pageMetadata } from "@/content/metadata";
import ProjectHero from "@/components/work/ProjectHero";
import type { Metadata } from "next";

import Nav from "@/components/chrome/Nav";
import WorldSync from "@/components/chrome/WorldSync";
import MachineFigure from "@/components/figures/MachineFigure";
import Story, { ProjectExit } from "@/components/scenes/Story";
import { chip8 } from "@/content/projects/chip8";

export const metadata: Metadata = pageMetadata(
  "/work/chip-8-emulator",
  "CHIP-8 Emulator",
  chip8.oneLiner,
);

export default function Chip8Page() {
  return (
    <div data-world="chip8" data-display="mono" className="bg-ground text-ink">
      <WorldSync world="chip8" />
      <Nav tick={{ n: "04", title: "CHIP-8" }} />
      <main id="main">
        <ProjectHero project={chip8} />
        <SpriteLab />
        <div className="mx-auto max-w-[88rem] px-5 sm:px-8">
          <div id="machine" className="scroll-mt-20">
            <MachineFigure />
          </div>
        </div>
        <Story project={chip8} notes />
        <ProjectExit slug={chip8.slug} />
      </main>
    </div>
  );
}
