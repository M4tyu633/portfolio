"""Build the one-page Harvard-style resume as an editable Word file and its PDF.

    python scripts/build-resume.py [--output artifacts/resume]

Edit the text in RESUME below, run the script and look at the PDF before
copying it to public/Matthew_Labrador_Resume.pdf. The Word file uses named
styles, tab stops and a real bulleted list, so it can also be edited by hand.
The PDF is exported by Microsoft Word (Windows only).
"""

from argparse import ArgumentParser
from pathlib import Path
import json
import subprocess

from docx import Document
from docx.enum.style import WD_STYLE_TYPE
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING, WD_TAB_ALIGNMENT
from docx.opc.constants import RELATIONSHIP_TYPE
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://matthewlabrador.vercel.app"
NAME = "Matthew Emmanuel T. Labrador"
FONT = "Times New Roman"
MARGIN, WIDTH = 54, 504  # points: 0.75 inch margins on US Letter

CONTACT = [
    [("Manila, Philippines", None), ("matthewtlabrador@gmail.com", "mailto:matthewtlabrador@gmail.com")],
    [
        ("matthewlabrador.vercel.app", SITE),
        ("linkedin.com/in/m4tyuuu1", "https://www.linkedin.com/in/m4tyuuu1/"),
    ],
]

PROJECT_ROLES = json.loads((ROOT / "src/content/project-roles.json").read_text(encoding="utf-8"))


def project(name, slug, year, bullets):
    """The italic field always describes Matthew’s role. Events and results belong in bullets."""
    return (name, PROJECT_ROLES[slug], year, f"{SITE}/work/{slug}", bullets)


# Section -> entries of (name, role, date, link, lines). A line starting with
# "-" is a bullet. **Double asterisks** set bold text.
RESUME = {
    "Education": [
        ("University of the Philippines Manila", "BS in Computer Science", "Expected May 2029", None, [
            "University Scholar and DOST Undergraduate Scholar. Cumulative GWA of 1.0375 (1.0 is the highest grade).",
        ]),
        ("PAREF Southridge School", None, "May 2025", None, [
            "Class Valedictorian, Gold Medalist and Math Team Captain. Quarterfinalist in the Ateneo Peace Debate.",
        ]),
    ],
    "Experience": [
        ("PC Express", "Junior Software Engineer (Intern)", "October 2026 – Present", None, [
            "- Independently designed and built the new PC Express website in Shopify Liquid and JavaScript.",
            "- Developed personalization engines that rank products by browsing history, budget and cart contents.",
            "- Created a platform for audience segmentation, A/B testing and automated email and push campaigns.",
            "- Built local AI tools for document search with RAG, sales report drafting and campaign photo reviews.",
            "- Automated accounting imports and built sales and inventory dashboards with FastAPI and PostgreSQL.",
        ]),
        ("NVIDIA Philippines", "Campus Ambassador", "October 2026 – Present", None, [
            "- Develop local AI applications for healthcare and business on a range of GeForce RTX GPUs.",
            "- Select models that fit each GPU’s video memory and integrate them into the application’s user interface.",
            "- Present live demos and lead workshops, guiding students through setup and developers through the code.",
        ]),
    ],
    "Selected Projects": [
        project("Khanpanion", "khanpanion", "2026", [
            "- **Grand Champion**, Khan Academy Education Impact Challenge (₱200,000 team prize).",
            "- Pitched the app and built a TypeScript engine that traces mistakes to gaps in prerequisite skills.",
        ]),
        project("eGovMed", "egovmed", "2026", [
            "- **Grand Champion**, eGov Hackathon PH. Demonstrated all eight government integrations live.",
            "- Connected sign-in, symptom assessment, booking and payment in one React and Express application.",
        ]),
        project("Tumbang Preso", "tumbang-preso", "2026", [
            "- **Grand Champion**, Gear Up NCR Esports Game Dev Challenge. Selected to represent NCR at nationals.",
            "- Led the team that built the four-player game in five days and presented it at the regional finals.",
            "- Implemented throwing physics, computer-controlled opponents and online matches with Godot and ENet.",
        ]),
        project("Forecasting Bot", "forecasting-bot", "2026", [
            "- **Ranked #1** in The Forecasters Challenge for **two consecutive months** (₱50,000 monthly prize pool).",
            "- Built and evaluated statistical models that produced 3,880 probability forecasts for NBA games.",
        ]),
        project("Knee MRI Reader", "knee-mri-reader", "2026", [
            "- Trained a PyTorch ensemble on 4,407 knee MRI studies and built a viewer to compare scores with reports.",
            "- Measured an out-of-fold macro AUC of 0.843 across 12 findings on 58 expert-labeled studies.",
        ]),
        project("GlycoSwarm AI", "glycoswarm-ai", "2026", [
            "- Led an international team and defined the API for four AI agents analyzing the same lab report.",
        ]),
    ],
    "Technical Skills": [
        ("Languages", "Python, TypeScript, JavaScript, SQL, C++, C, GDScript, Liquid"),
        ("Web and Data", "React, Next.js, Node.js, Express, FastAPI, PostgreSQL, Redis, Shopify"),
        ("AI and Systems", "PyTorch, scikit-learn, ONNX, LangGraph, Ollama, Godot, Linux, Git"),
        ("Certifications", "AMD Multiagent Systems Deployment, CS50 Introduction to Computer Science"),
    ],
}


def set_font(style, size, bold=False, italic=False):
    style.font.name, style.font.size = FONT, Pt(size)
    style.font.bold, style.font.italic = bold, italic
    style.font.color.rgb = RGBColor(0, 0, 0)
    fonts = style.element.get_or_add_rPr().get_or_add_rFonts()
    for key in list(fonts.attrib):
        if "Theme" in key:
            del fonts.attrib[key]
    for key in ("ascii", "hAnsi", "cs", "eastAsia"):
        fonts.set(qn("w:" + key), FONT)


def spacing(style, before=0, after=0, line=13.0, keep=False):
    p = style.paragraph_format
    p.space_before, p.space_after = Pt(before), Pt(after)
    p.line_spacing_rule, p.line_spacing = WD_LINE_SPACING.EXACTLY, Pt(line)
    p.keep_with_next, p.widow_control = keep, True


def make_styles(doc, size, line, gap):
    styles = doc.styles
    set_font(styles["Normal"], size)
    spacing(styles["Normal"], line=line)

    title = styles["Title"]
    set_font(title, 18, bold=True)
    spacing(title, after=2, line=22, keep=True)
    title.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
    for border in title.element.xpath("./w:pPr/w:pBdr"):
        border.getparent().remove(border)

    def add(name, base="Normal"):
        s = styles.add_style(name, WD_STYLE_TYPE.PARAGRAPH)
        s.base_style, s.quick_style = styles[base], True
        return s

    contact = add("Contact")
    spacing(contact, line=line)
    contact.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER

    head = styles["Heading 1"]
    set_font(head, 11.5, bold=True)
    spacing(head, before=gap + 3, after=3.5, line=14, keep=True)
    head.font.all_caps = True
    border = OxmlElement("w:pBdr")
    rule = OxmlElement("w:bottom")
    for key, value in dict(val="single", sz="6", space="1", color="000000").items():
        rule.set(qn("w:" + key), value)
    border.append(rule)
    head.element.get_or_add_pPr().insert_element_before(
        border, "w:shd", "w:tabs", "w:spacing", "w:ind", "w:jc", "w:outlineLvl"
    )

    entry = add("Entry")
    spacing(entry, before=gap, line=line, keep=True)
    entry.paragraph_format.tab_stops.add_tab_stop(Pt(WIDTH), WD_TAB_ALIGNMENT.RIGHT)
    spacing(add("Detail"), line=line)

    bullet = styles["List Bullet"]
    set_font(bullet, size)
    spacing(bullet, after=0.75, line=line)
    bullet.paragraph_format.left_indent = Pt(14)
    bullet.paragraph_format.first_line_indent = Pt(-11)
    bullet.paragraph_format.tab_stops.add_tab_stop(Pt(14))

    skill = add("Skill")
    spacing(skill, line=line)
    skill.paragraph_format.left_indent = Pt(92)
    skill.paragraph_format.first_line_indent = Pt(-92)
    skill.paragraph_format.tab_stops.add_tab_stop(Pt(92))


def link(paragraph, text, url, bold=None):
    run = paragraph.add_run(text)
    run.bold = bold
    if url:
        node = OxmlElement("w:hyperlink")
        node.set(qn("r:id"), paragraph.part.relate_to(url, RELATIONSHIP_TYPE.HYPERLINK, is_external=True))
        run._r.addprevious(node)
        node.append(run._r)


def rich(paragraph, text):
    for i, part in enumerate(text.split("**")):
        if part:
            paragraph.add_run(part).bold = True if i % 2 else None


def build(path, size, line, gap):
    doc = Document()
    page = doc.sections[0]
    page.page_width, page.page_height = Pt(612), Pt(792)
    page.left_margin = page.right_margin = Pt(MARGIN)
    page.top_margin = page.bottom_margin = Pt(46)
    make_styles(doc, size, line, gap)

    info = doc.core_properties
    info.title, info.author, info.last_modified_by = f"{NAME} – Résumé", NAME, NAME
    info.subject, info.comments, info.keywords = "Software engineering résumé", "", ""
    info.language = "en-US"

    doc.add_paragraph(NAME, style="Title")
    for row in CONTACT:
        p = doc.add_paragraph(style="Contact")
        for i, (text, url) in enumerate(row):
            if i:
                p.add_run("  |  ")
            link(p, text, url)

    for section, entries in RESUME.items():
        doc.add_paragraph(section, style="Heading 1")
        for n, entry in enumerate(entries):
            if section == "Technical Skills":
                p = doc.add_paragraph(style="Skill")
                p.add_run(entry[0] + ":").bold = True
                p.add_run("\t" + entry[1])
                continue
            name, role, date, url, lines = entry
            p = doc.add_paragraph(style="Entry")
            if not n:
                p.paragraph_format.space_before = Pt(0)
            link(p, name, url, bold=True)
            if role:
                p.add_run(", ")
                p.add_run(role).italic = True
            p.add_run("\t" + date)
            for text in lines:
                bulleted = text.startswith("- ")
                rich(doc.add_paragraph(style="List Bullet" if bulleted else "Detail"), text[2:] if bulleted else text)
    doc.save(path)


EXPORT = r"""
$ErrorActionPreference = 'Stop'
$word = New-Object -ComObject Word.Application
$doc = $null
try {
  $word.Visible = $false; $word.DisplayAlerts = 0; $word.AutomationSecurity = 3
  $doc = $word.Documents.Open('%s', $false, $true, $false)
  $doc.Repaginate()
  'pages ' + $doc.ComputeStatistics(2)
  $doc.ExportAsFixedFormat('%s', 17, $false, 0, 0, 1, 1, 0, $true, $true, 1, $true, $true, $false)
} finally {
  if ($doc) { $doc.Close([ref]0); [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($doc) }
  $word.Quit([ref]0)
  [void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($word)
  $doc = $null; $word = $null
  [GC]::Collect(); [GC]::WaitForPendingFinalizers()
}
"""


def main():
    parser = ArgumentParser()
    parser.add_argument("--output", type=Path, default=ROOT / "artifacts" / "resume")
    parser.add_argument("--size", type=float, default=11)
    parser.add_argument("--line", type=float, default=13.8)
    parser.add_argument("--gap", type=float, default=5.5)
    args = parser.parse_args()
    out = args.output.resolve()
    out.mkdir(parents=True, exist_ok=True)
    word_file, pdf = out / "Matthew_Labrador_Resume.docx", out / "Matthew_Labrador_Resume.pdf"
    build(word_file, args.size, args.line, args.gap)
    result = subprocess.run(
        ["powershell", "-NoProfile", "-NonInteractive", "-Command", EXPORT % (word_file, pdf)],
        capture_output=True, text=True, timeout=90,
    )
    print(result.stdout.strip())
    if result.returncode or result.stderr.strip():
        raise SystemExit("Word could not finish the export:\n" + result.stderr.strip())
    if "pages 1" not in result.stdout.splitlines():
        raise SystemExit("The resume must be exactly one page. Cut words before changing the layout.")
    print(word_file, pdf, sep="\n")


if __name__ == "__main__":
    main()
