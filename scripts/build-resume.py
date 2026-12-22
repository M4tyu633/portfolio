"""Build the one-page portfolio resume with ReportLab and Liberation Sans.

Run python scripts/build-resume.py, inspect the PDF and copy the approved file
into public/. Use --fonts for a nonstandard Liberation Sans installation.
"""
from argparse import ArgumentParser
from pathlib import Path
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas

ROOT = Path(__file__).resolve().parents[1]
parser = ArgumentParser()
parser.add_argument("--output", type=Path, default=ROOT / "artifacts/Matthew_Labrador_Resume.pdf")
parser.add_argument("--fonts", type=Path)
args = parser.parse_args()
dirs = [Path("C:/Windows/Fonts"), Path("/usr/share/fonts/truetype/liberation2"),
        Path("/usr/share/fonts/truetype/liberation"), Path("/Library/Fonts")]
fonts = args.fonts or next((d for d in dirs if (d / "LiberationSans-Regular.ttf").exists()), None)
if not fonts:
    parser.error("Pass --fonts with a directory containing LiberationSans-Regular.ttf and LiberationSans-Bold.ttf.")
for face, style in [("Body", "Regular"), ("Heavy", "Bold")]:
    pdfmetrics.registerFont(TTFont(face, str(fonts / f"LiberationSans-{style}.ttf")))

args.output.parent.mkdir(parents=True, exist_ok=True)
c = canvas.Canvas(str(args.output), pagesize=letter, invariant=True)
c.setTitle("Matthew Emmanuel T. Labrador | Software Engineering")
c.setAuthor("Matthew Emmanuel T. Labrador")
W, H = letter
L, R = 38, W - 38
ink, body, blue, muted = "#141A32", "#283244", "#1E497C", "#46576F"
url = "https://matthewlabrador.vercel.app"
y = H - 50

def write(x, s, size=10.3, font="Body", color=body, link=None, right=False):
    width = pdfmetrics.stringWidth(s, font, size)
    if right:
        x -= width
    assert x+width <= R+0.2, s
    c.setFillColor(HexColor(color))
    c.setFont(font, size)
    c.drawString(x, y, s)
    if link:
        c.linkURL(link, (x, y-2, x+width, y+size), relative=0, thickness=0)
    return x + width

def section(s):
    global y
    y -= 8
    x = write(L, s.upper(), 10.6, "Heavy", blue)
    c.setStrokeColor(HexColor("#B5C3D6"))
    c.setLineWidth(.55)
    c.line(x+12, y+3.5, R, y+3.5)
    y -= 19

def job(org, role, date, path=None):
    global y
    x = write(L, org, 11.6, "Heavy", blue if path else ink, url+path if path else None)
    write(x+6, " /  "+role, 10.65, "Heavy", ink)
    write(R, date, 9.7, color=muted, right=True)
    y -= 15

def bullet(s):
    global y
    write(L+1, "•", 10.6, "Heavy", blue)
    for line in simpleSplit(s, "Body", 10.3, R-L-14):
        write(L+13, line)
        y -= 13.25
    y -= 3

def gap(n=6):
    global y
    y -= n

def skill(name, tools):
    global y
    write(L, name, 10.15, "Heavy", ink)
    write(L+103, tools, 10.15)
    y -= 14.4

write(L, "Matthew Emmanuel T. Labrador", 23, "Heavy", ink)
write(R, "Manila, Philippines", 10, color=muted, right=True)
gap(19)
email = "matthewtlabrador@gmail.com"
links = [(email, "mailto:"+email), ("matthewlabrador.vercel.app",url),
         ("linkedin.com/in/m4tyuuu1", "https://www.linkedin.com/in/m4tyuuu1/"),
         ("github.com/M4tyu633", "https://github.com/M4tyu633")]
x = L
for i, (label, target) in enumerate(links):
    if i:
        x = write(x, "    |    ", 9.5, color="#A0ACC0")
    x = write(x, label, 9.35, color=blue, link=target)
gap(21)

section("Experience")
job("PC Express", "Junior Software Engineer (Intern)", "Oct 2026 – Present")
bullet("Write accounting data parsers and build dashboards for product teams. Added checks that distinguish missing store reports from zero sales before rankings update.")
bullet("Built a shared social media scheduler in React and TypeScript with spreadsheet imports, monthly posting rules and offline editing.")
bullet("Run models locally with Ollama and use retrieval-augmented generation (RAG) for internal document search. Built a review tool that checks campaign images and drafts feedback for staff approval.")
bullet("Develop Shopify storefront features for mobile navigation, search and PC configuration. Prototyped product recommendations based on shopper budgets and cart contents.")
gap()
job("NVIDIA Philippines", "Campus Ambassador", "Oct 2026 – Present")
bullet("Build local AI applications on GeForce RTX 5090 GPUs and lead campus talks and workshops on running models on personal hardware.")
gap(3)
section("Selected projects")
job("Khanpanion", "Team Lead and Developer", "2026", "/work/khanpanion")
bullet("Built a Next.js and TypeScript learning engine that traces mistakes to prerequisite skills and generates fresh questions to test independent understanding.")
bullet("Grand Champion, Khan Academy Education Impact Challenge 2026. Our team received a PHP 200,000 prize.")
gap()
job("eGovMed", "Full-Stack Developer", "2026", "/work/egovmed")
bullet("Connected eight Philippine government services through React and Express for patient sign-in, assessment, appointment booking and payment. Added offline adapters for demonstrations.")
bullet("Presented the patient workflow to the judges. Our team won Grand Champion at eGov Hackathon PH 2026.")
gap()
job("Tumbang Preso", "Sole Developer, BH Studios", "2026", "/work/tumbang-preso")
bullet("Built a four-player online game in five days using Godot and ENet. Deployed dedicated Linux servers with join codes so players on different networks could play together.")
bullet("Grand Champion, Gear Up NCR Esports Game Dev Challenge. Selected to represent NCR at the national finals.")
gap()
job("Knee MRI Reader", "Machine Learning Developer", "2026", "/work/knee-mri-reader")
bullet("Built a PyTorch pipeline and web viewer for 12 knee findings across 4,407 MRI studies. The model achieved a strict out-of-fold macro AUC of 0.843.")
gap(3)
section("Education")
job("University of the Philippines Manila", "BS Computer Science", "Expected May 2029")
write(L, "University Scholar  ·  DOST Undergraduate Scholar  ·  Cumulative GWA 1.0375 (1.0 is highest)")
gap(19)
job("PAREF Southridge School", "Class Valedictorian and Gold Medalist", "May 2025")
write(L, "Math team captain  ·  Competitive debater and quarterfinalist at the Ateneo Peace Debate")
gap(19)
section("Technical skills")
skill("Languages", "TypeScript, JavaScript, Python, SQL, C, C++, GDScript and Liquid")
skill("Web and data", "React, Next.js, Node.js, Express, FastAPI, PostgreSQL, Redis and Shopify")
skill("AI and systems", "PyTorch, ONNX, LangGraph, Ollama, RAG, Godot, Linux and Git")
skill("Certifications", "AMD Multiagent Systems Deployment and CS50 Introduction to Computer Science")
print(f"Bottom margin: {y + 12:.1f} pt")
if y < 15:
    raise ValueError("Content overflows the single-page layout")
c.showPage()
c.save()
