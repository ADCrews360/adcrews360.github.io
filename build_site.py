from pathlib import Path
from html import escape
root=Path('/mnt/data/adcrews360_site_work')
index=root/'index.html'
html=index.read_text()
# Shared header: same markup will be inserted into every page.
header='''  <header class="site-header">\n    <a class="brand" href="index.html" aria-label="ADCREWS360 home">\n      <span class="brand-mark">360</span>\n      <span class="brand-lockup"><span class="brand-name">ANDREW CREWS</span><span class="brand-subtitle">EXECUTIVE WEBFOLIO</span></span>\n      <span class="brand-divider" aria-hidden="true"></span>\n      <span class="brand-descriptor">Enterprise Strategy &amp; Transformation</span>\n    </a>\n    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>\n    <nav class="nav" aria-label="Main navigation">\n      <a href="leadership.html">Leadership</a>\n      <a href="impact.html">Impact</a>\n      <a href="experience.html">Experience</a>\n      <a href="capabilities.html">Capabilities</a>\n      <a class="nav-contact" href="contact.html">Contact</a>\n      <a class="nav-email" href="mailto:ADCrews@gmail.com">Email <span>↗</span></a>\n    </nav>\n  </header>'''
# Replace existing header only
start=html.index('  <header class="site-header">')
end=html.index('\n\n  <main>', start)
html=html[:start]+header+html[end:]
html=html.replace('AD Crews 360 — Enterprise Strategy, Transformation and Value Creation.','ADCREWS360 — Andrew Crews, Enterprise Strategy & Transformation.')
html=html.replace('<title>AD Crews 360 | Enterprise Strategy &amp; Transformation</title>','<title>Andrew Crews | ADCREWS360 Executive Webfolio</title>')
html=html.replace('<a class="button button-primary" href="#impact">Explore Business Impact</a>','<a class="button button-primary" href="impact.html">Explore Business Impact</a>')
html=html.replace('<a class="button button-secondary" href="#experience">View My Experience <span>↗</span></a>','<a class="button button-secondary" href="experience.html">View My Experience <span>↗</span></a>')
# Framework steps become links to dedicated framework case studies.
for slug,label in [('assess','ASSESS'),('frame','FRAME'),('align','ALIGN'),('deliver','DELIVER'),('optimize','OPTIMIZE')]:
    old=f'<li class="step step-{slug}">'
    new=f'<li class="step step-{slug}"><a class="step-link" href="case-studies/{slug}.html" aria-label="Explore {label} case study">'
    html=html.replace(old,new)
    # close link after step-copy div
    marker='</div>\n            </li>'
    pos=html.find(marker, html.find(new))
    if pos!=-1:
        html=html[:pos]+'</div></a>\n            </li>'+html[pos+len(marker):]
# Wrap all homepage metric blocks with links to their own case pages.
metric_map={
'<div><strong>$12M</strong><span>Strategic Cost Savings<br>BCM Optimization</span></div>':'<a class="metric-link" href="case-studies/bcm-optimization.html"><strong>$12M</strong><span>Strategic Cost Savings<br>BCM Optimization</span></a>',
'<div><strong>$73M</strong><span>Gross Profit Impact<br>Formulary Optimization &amp;<br>Data Innovation</span></div>':'<a class="metric-link" href="case-studies/formulary-optimization.html"><strong>$73M</strong><span>Gross Profit Impact<br>Formulary Optimization &amp;<br>Data Innovation</span></a>',
'<div><strong>100+</strong><span>Data Sources<br>Analyzed</span></div>':'<a class="metric-link" href="case-studies/data-sources.html"><strong>100+</strong><span>Data Sources<br>Analyzed</span></a>',
'<div><strong>$21M</strong><span>Gross Profit<br>Through Pricing<br>Insights</span></div>':'<a class="metric-link" href="case-studies/pricing-insights.html"><strong>$21M</strong><span>Gross Profit<br>Through Pricing<br>Insights</span></a>',
'<div><strong>96%</strong><span>Reporting<br>Reduction<br>Through Analytics</span></div>':'<a class="metric-link" href="case-studies/analytics-transformation.html"><strong>96%</strong><span>Reporting<br>Reduction<br>Through Analytics</span></a>',
'<article class="impact-metric"><strong>$48M</strong><span>Gross Profit Growth</span></article>':'<a class="impact-metric impact-metric-link" href="case-studies/gross-profit-growth.html"><strong>$48M</strong><span>Gross Profit Growth</span></a>',
'<article class="impact-metric"><strong>$27M</strong><span>Incremental Profit</span></article>':'<a class="impact-metric impact-metric-link" href="case-studies/incremental-profit.html"><strong>$27M</strong><span>Incremental Profit</span></a>',
'<article class="impact-metric"><strong>$25M</strong><span>Gross Profit Through<br>Enterprise Market Insights</span></article>':'<a class="impact-metric impact-metric-link" href="case-studies/enterprise-market-insights.html"><strong>$25M</strong><span>Gross Profit Through<br>Enterprise Market Insights</span></a>',
'<article class="impact-metric"><strong>67%</strong><span>Lower Overstock Costs</span></article>':'<a class="impact-metric impact-metric-link" href="case-studies/overstock-costs.html"><strong>67%</strong><span>Lower Overstock Costs</span></a>'}
for a,b in metric_map.items(): html=html.replace(a,b)
# Remove obsolete in-page experience anchor.
html=html.replace('      <div id="experience" class="section-anchor" aria-hidden="true"></div>\n','')
# Script behavior remains common; append common content styles.
index.write_text(html)

# Shared stylesheet additions: preserve existing homepage design and add reusable subpage styles.
css=(root/'styles.css').read_text()
css += '''\n\n/* ADCREWS360 shared identity and supporting-page system */\n.brand{gap:13px}\n.brand-lockup{display:flex;flex-direction:column;gap:2px;white-space:nowrap}\n.brand-name{font:800 clamp(17px,1.55vw,26px) Manrope,sans-serif;letter-spacing:.35px;color:var(--white)}\n.brand-subtitle{font:700 9px Manrope,sans-serif;letter-spacing:.19em;color:var(--teal)}\n.brand-divider{margin:0 10px 0 12px}\n.nav-email{display:none}\n.nav .nav-contact{border:0;padding:0;color:#e7edf2}\n.nav .nav-contact:hover{color:var(--teal)}\n.nav .nav-email{display:inline-flex;border:1.5px solid var(--teal);border-radius:9px;padding:10px 16px;color:#fff}\n.nav-email span{font-size:18px;margin-left:5px;color:var(--teal)}\n.step-link{display:contents;color:inherit;text-decoration:none}\n.step-link:focus-visible,.metric-link:focus-visible,.impact-metric-link:focus-visible{outline:2px solid var(--teal);outline-offset:4px;border-radius:8px}\n.summary-two .metric-link,.summary-three .metric-link{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;min-width:0;padding:0 7px;text-decoration:none;color:inherit;transition:transform .2s,filter .2s}\n.summary-two .metric-link:hover,.summary-three .metric-link:hover{transform:translateY(-3px);filter:brightness(1.15)}\n.summary-two .metric-link strong,.summary-three .metric-link strong{font:800 clamp(27px,2.45vw,43px)/1 Manrope,sans-serif;letter-spacing:-1.2px}\n.summary-three .metric-link strong{font-size:clamp(21px,1.9vw,32px);letter-spacing:-.5px}\n.summary-two .metric-link span,.summary-three .metric-link span{font-size:clamp(10px,.88vw,14px);line-height:1.45;color:#e4edf3}\n.summary-two .metric-link+ .metric-link,.summary-three .metric-link+ .metric-link{border-left:1px solid rgba(175,203,224,.55)}\n.impact-metric-link{color:inherit;text-decoration:none;transition:transform .2s,filter .2s}\n.impact-metric-link:hover{transform:translateY(-3px);filter:brightness(1.15)}\n.subpage{min-height:calc(100vh - 80px);padding:54px 5% 70px;background:radial-gradient(ellipse at 48% 8%,rgba(10,80,104,.19),transparent 46%),linear-gradient(112deg,#041522 0%,#061b2a 52%,#031522 100%)}\n.subpage-wrap{max-width:1120px;margin:0 auto}\n.page-kicker{margin:0 0 12px;color:var(--teal);font:700 12px Manrope,sans-serif;letter-spacing:.16em;text-transform:uppercase}\n.subpage h1{margin:0;color:var(--white);font:800 clamp(34px,5vw,58px)/1.08 Manrope,sans-serif;letter-spacing:-1.8px}\n.page-intro{max-width:820px;margin:18px 0 34px;color:#d5e2e9;font-size:clamp(16px,1.5vw,20px);line-height:1.65}\n.content-panel{margin-top:22px;padding:26px 28px;border:1px solid rgba(25,205,189,.65);border-radius:15px;background:linear-gradient(145deg,rgba(7,35,53,.94),rgba(3,22,36,.96));box-shadow:0 0 0 1px rgba(16,199,188,.06)}\n.content-panel h2{margin:0 0 12px;color:var(--teal);font:800 21px Manrope,sans-serif}\n.content-panel p,.content-panel li{color:#d6e2e9;line-height:1.65}\n.page-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin-top:24px}\n.page-card{display:block;padding:22px;border:1px solid rgba(25,205,189,.55);border-radius:13px;background:rgba(6,28,44,.85);color:inherit;text-decoration:none;transition:transform .2s,border-color .2s}\n.page-card:hover{transform:translateY(-3px);border-color:var(--teal)}\n.page-card h2,.page-card h3{margin:0 0 9px;color:var(--teal);font:800 18px Manrope,sans-serif}\n.page-card p{margin:0;color:#c8d7e0;line-height:1.55}\n.page-footer{max-width:1120px;margin:0 auto;padding:22px 5%;border-top:1px solid rgba(34,213,201,.35);color:#9eb2c0;font-size:12px}\n.page-footer a{color:var(--teal);text-decoration:none}\n@media(max-width:1250px){.brand-descriptor{display:none}.brand-divider{display:none}}\n@media(max-width:760px){.site-header{height:70px}.brand{gap:9px}.brand-mark{width:46px;height:46px;font-size:15px}.brand-name{font-size:17px}.brand-subtitle{font-size:8px}.nav{top:70px}.nav .nav-contact{align-self:stretch}.nav .nav-email{align-self:flex-start}.subpage{min-height:calc(100vh - 70px);padding:38px 18px 52px}.content-panel{padding:21px 19px}.page-grid{grid-template-columns:1fr}}\n'''
(root/'styles.css').write_text(css)

# Page content and shared shell.
pages={
'leadership.html':('Leadership','Your story, leadership philosophy, and career evolution.','This page will introduce the person behind the work: your career evolution, leadership philosophy, and the principles that shape how you approach business challenges, people, and value creation.','Your leadership philosophy','How you bring together strategic thinking, curiosity, collaboration, accountability, and a focus on measurable outcomes.'),
'impact.html':('Impact','A portfolio of business results, financial achievements, and measurable value creation.','Explore the business challenges, strategic opportunities, decisions, and execution behind the outcomes. This page will become the central library for project case studies and supporting evidence.','Explore the case studies','Select a result or a Value Framework stage to explore the work behind it.'),
'experience.html':('Experience','Career progression, roles, responsibilities, and selected accomplishments.','A clear view of your professional journey, from analytics and business intelligence through strategic consulting, business architecture, entrepreneurship, and enterprise transformation. A downloadable PDF resume will be available here.','Career history and resume','The full career timeline and current approved PDF resume will be added here.'),
'capabilities.html':('Capabilities','The strengths, expertise, and business problems you are equipped to address.','This page will explain not just what you know, but how you apply your capabilities to help organizations make better decisions, design change, and deliver measurable business value.','Capability profile','Each capability will describe your strengths, business application, supporting evidence, and areas of continued growth—without generic skill bars or an artificial strengths-and-weaknesses scorecard.'),
'contact.html':('Contact','Ways to connect professionally.','For executive opportunities, strategic conversations, or professional inquiries, use the contact options below.','Get in touch','Email is available now. Phone and LinkedIn details can be added when you are ready to publish them.')}
nav_script='''\n  <script>\n    const menuToggle = document.querySelector('.menu-toggle');\n    const nav = document.querySelector('.nav');\n    menuToggle.addEventListener('click', () => {\n      const open = nav.classList.toggle('open');\n      menuToggle.setAttribute('aria-expanded', String(open));\n    });\n    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {\n      nav.classList.remove('open');\n      menuToggle.setAttribute('aria-expanded', 'false');\n    }));\n  </script>'''
def shell(title, intro, pageintro, section, detail):
    return f'''<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <meta name="description" content="{escape(intro)}">\n  <meta name="theme-color" content="#041522">\n  <title>{escape(title)} | Andrew Crews — ADCREWS360</title>\n  <link rel="preconnect" href="https://fonts.googleapis.com">\n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">\n  <link rel="stylesheet" href="styles.css">\n</head>\n<body>\n{header}\n<main class="subpage"><div class="subpage-wrap">\n  <p class="page-kicker">ADCREWS360 / {escape(title.upper())}</p>\n  <h1>{escape(title)}</h1>\n  <p class="page-intro">{escape(pageintro)}</p>\n  <section class="content-panel"><h2>{escape(section)}</h2><p>{escape(detail)}</p></section>\n  <section class="content-panel"><h2>More to explore</h2><p>Use the navigation above to explore the professional story, experience, capabilities, and business impact.</p><p><a href="impact.html" style="color:var(--teal)">Explore Business Impact ↗</a></p></section>\n</div></main>\n<footer class="page-footer">ADCREWS360 · Andrew Crews · <a href="mailto:ADCrews@gmail.com">Email</a></footer>\n{nav_script}\n</body>\n</html>'''
for filename,data in pages.items(): (root/filename).write_text(shell(*data))

# Framework-stage and metric case-study placeholders.
case_dir=root/'case-studies'; case_dir.mkdir(exist_ok=True)
case_pages={
'assess':('ASSESS','Identify business and operational signals that reveal opportunities for improvement.','Focus: discovery, data analysis, performance signals, and opportunity identification.'),
'frame':('FRAME','Translate evidence and insights into strategic choices and actionable business cases.','Focus: problem definition, strategic options, business cases, and decision support.'),
'align':('ALIGN','Connect stakeholders, priorities, processes, and resources around a shared direction.','Focus: stakeholder alignment, governance, operating models, and organizational readiness.'),
'deliver':('DELIVER','Turn strategic direction into roadmaps, execution, and measurable outcomes.','Focus: transformation planning, execution, delivery discipline, and performance.'),
'optimize':('OPTIMIZE','Sustain and scale results through insight, innovation, and continuous improvement.','Focus: measurement, optimization, value realization, and scaling successful solutions.'),
'bcm-optimization':('BCM Optimization','$12M strategic cost savings through BCM optimization.','Case study placeholder: business context, your role, analytical approach, decisions, execution, and validated savings attribution.'),
'formulary-optimization':('Formulary Optimization & Data Innovation','$73M gross profit impact through formulary optimization and data innovation.','Case study placeholder: business context, data innovation, strategic decisions, execution, and the basis of the reported gross profit impact.'),
'data-sources':('Enterprise Data Sources','Analysis of 100+ data sources to support enterprise insights.','Case study placeholder: source landscape, analytical challenge, integration and assessment approach, and decisions enabled.'),
'pricing-insights':('Pricing Insights','$21M gross profit through pricing insights.','Case study placeholder: pricing opportunity, analytical methods, insight delivery, adoption, and gross profit contribution.'),
'analytics-transformation':('Analytics Transformation','96% reporting reduction through analytics.','Case study placeholder: reporting environment, redesign, automation, governance, and measured reduction.'),
'gross-profit-growth':('Gross Profit Growth','$48M gross profit growth.','Case study placeholder: business context, initiative portfolio, your contribution, and how gross profit growth was measured.'),
'incremental-profit':('Incremental Profit','$27M incremental profit.','Case study placeholder: opportunity, baseline, actions taken, and validation of incremental profit.'),
'enterprise-market-insights':('Enterprise Market Insights','$25M gross profit through Enterprise Market Insights.','Case study placeholder: platform purpose, market insights, adoption, and associated gross profit contribution.'),
'overstock-costs':('Overstock Cost Reduction','67% lower overstock costs.','Case study placeholder: inventory challenge, operating changes, sourcing and planning decisions, and measured cost reduction.')}
for slug,(title,intro,detail) in case_pages.items():
    (case_dir/f'{slug}.html').write_text(shell(title,intro,intro,'Case study overview',detail))

# Case-study pages live one directory down, so their shared links/assets use ../ paths.
for p in case_dir.glob('*.html'):
    s=p.read_text().replace('href="styles.css"','href="../styles.css"')
    # shared header relative links
    s=s.replace('href="index.html"','href="../index.html"')
    for page in ['leadership','impact','experience','capabilities','contact']:
        s=s.replace(f'href="{page}.html"',f'href="../{page}.html"')
    s=s.replace('href="impact.html"','href="../impact.html"')
    p.write_text(s)
