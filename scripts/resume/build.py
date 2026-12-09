# Typesets the public resume PDF from scripts/resume/resume.md (keep in sync with the Resume doc).
# Run from the repo root: python3 scripts/resume/build.py  (needs: pip install reportlab)
import re
from reportlab.lib.pagesizes import letter
from reportlab.platypus import KeepTogether, SimpleDocTemplate, Paragraph, ListFlowable, ListItem, HRFlowable
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_CENTER
from reportlab.lib import colors
out="public/resume/ameek-singh-resume.pdf"
doc=SimpleDocTemplate(out,pagesize=letter,leftMargin=0.6*72,rightMargin=0.6*72,topMargin=0.5*72,bottomMargin=0.5*72,title="Ameek Singh - Resume",author="Ameek Singh")
F,FB="Helvetica","Helvetica-Bold"
name=ParagraphStyle("n",fontName=FB,fontSize=20,leading=24,alignment=TA_CENTER)
tag=ParagraphStyle("t",fontName=FB,fontSize=11,leading=14,alignment=TA_CENTER,spaceBefore=2)
contact=ParagraphStyle("c",fontName=F,fontSize=10,leading=13,alignment=TA_CENTER)
h=ParagraphStyle("h",fontName=FB,fontSize=12,leading=15,spaceBefore=8,keepWithNext=1)
body=ParagraphStyle("b",fontName=F,fontSize=10,leading=12.6)
role=ParagraphStyle("r",parent=body,spaceBefore=5)
def inline(s):
    s=s.replace("&","&amp;").replace("<","&lt;")
    s=re.sub(r"\*\*(.+?)\*\*",r"<b>\1</b>",s)
    s=re.sub(r"\*(.+?)\*",r"<i>\1</i>",s)
    return s
story=[Paragraph("AMEEK SINGH",name),Paragraph("IT Support | Networking | Building toward Security",tag),
 Paragraph('Markham, ON | singhameek3@gmail.com | <link href="https://ameeksingh.vercel.app">ameeksingh.vercel.app</link><br/><link href="https://www.linkedin.com/in/ameek-singh-65094a211">linkedin.com/in/ameek-singh-65094a211</link> | <link href="https://github.com/am33k">github.com/am33k</link>',contact)]
pending=[]
def flush():
    global pending
    if pending:
        lf=ListFlowable([ListItem(Paragraph(inline(i),body),leftIndent=12) for i in pending],bulletType="bullet",start="•",leftIndent=12,bulletFontSize=8)
        if story and isinstance(story[-1],Paragraph) and story[-1].style.name=="r":
            story.append(KeepTogether([story.pop(),lf]))
        else:
            story.append(lf)
        pending=[]
for line in open("scripts/resume/resume.md").read().splitlines():
    if not line.strip(): continue
    if line.startswith("- "): pending.append(line[2:]); continue
    flush()
    if line.startswith("## "):
        story.append(Paragraph(line[3:].upper().replace("&","&amp;"),h))
        story.append(HRFlowable(width="100%",thickness=1,color=colors.black,spaceBefore=1,spaceAfter=4))
    else:
        story.append(Paragraph(inline(line),role))
flush()
doc.build(story); print("ok")
