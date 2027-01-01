"""Writes index.html and projects.html. Change the text here, then run: python3 build.py"""
API = 'https://ask-ashir.ask-ashir.workers.dev/'  # address of the Cloudflare worker in ask/; the question box is left out while this is empty
GH = 'https://github.com/ashirKhan007/'
P = [
 ('incident-copilot','Incident Copilot','AI incident response for Kubernetes. A rule engine and a self-hosted LLM find the root cause, a person approves the fix, and a failed fix is rolled back.','Correct on 7 of 8 unseen failures, with no wrong fix','Python, FastAPI, Kubernetes, Qwen on llama.cpp','A drone inspecting a payment shop that has failed',None),
 ('self-healing-5g','Self-healing 5G','A phone can show full signal and still have no internet. This controller detects the lost session in a 5G core lab and reconnects the phone.','Simulated phones back online in under 40 seconds','TypeScript, Node.js, Open5GS, Kubernetes','A radio tower sending signal to two phones','https://ashirkhan007.github.io/self-healing-5g/'),
 ('revenue-assurance','Marketplace Revenue Assurance','An ELT pipeline that compares marketplace orders with their payments and turns each problem into a case for a person to review.','3,218 cases from nearly 100,000 orders in the public Olist dataset','PostgreSQL, dbt, Airflow, Python, Streamlit','Parcels on a conveyor belt, one of them marked at the check gate',None),
 ('payment-pack','Payment Pack','A lab sample that keeps payments working after mobile data runs out, while the rest of the internet stays off.','Ten taps on Pay take the money once','Node.js, TypeScript, React, PostgreSQL','A phone with a paid QR code beside a tea stall',None),
 ('fake-customer','Fake Customer',"Sends a website's contact form like a real visitor, checks that the email arrives, and explains why if it does not.",'No wrong cause in 54 lab checks','Python, browser automation, Helm, Grafana','A contact form sending a letter to a letter box',None),
 ('telco-5g-gitops','Telco 5G GitOps','A 5G core lab deployed by Argo CD and broken on purpose in CI, to measure what really recovers.','Five failure drills on every push to main','Argo CD, Jenkins, Prometheus, Grafana','Server racks connected to a radio tower',None),
 ('ingress-to-gateway','Ingress to Gateway','Moves a demo shop from the retired ingress-nginx to Gateway API in steps, with automatic rollback.','0 of 375 shopping trips failed during the move','Kubernetes, Envoy Gateway, Python','A rickshaw driving from an old gate to a new gate',None),
 ('kube-triage','Kube Triage',"Reads a failing pod's status, events and logs, masks private data, then explains the likely cause.",'Still answers from its rules when the AI is down','FastAPI, LLM API, Kubernetes, Terraform','A magnifying glass over a stack of parcels',None)]

def head(title, desc):
    return f'''<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400..700&family=Mona+Sans:wdth,wght@75..125,400..900&display=swap">
<link rel="stylesheet" href="style.css">
<script>try{{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}}catch{{}}</script>
</head>
<body>
<button id="theme" type="button"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg></button>
'''
def card(id, no, label, cls, body):
    return f'''  <section id="{id}" class="card {cls}">
    <i class="hole"></i><i class="hole"></i><i class="hole"></i><i class="hole"></i>
    <p class="top"><b>{no}</b> <span>{label}</span><i class="led"></i></p>
{body}  </section>
'''
def btn(text, href=None):
    inner = f'<span>{text}</span><i></i>'
    return f'<span class="key"><a href="{href}">{inner}</a></span>' if href else f'<span class="key"><button type="submit">{inner}</button></span>'
def project(p):
    s,n,d,res,st,alt,demo = p
    more = f'<a href="{demo}">Watch in 3D</a>' if demo else ''
    return f'''      <li id="{s}"><img src="img/{s}.webp" width="900" height="640" loading="lazy" alt="{alt}">
        <h3>{n}</h3>
        <p>{d}</p>
        <p class="result">{res}</p>
        <p class="soft">{st}</p>
        <p class="go">{more}<a href="{GH}{s}">Code on GitHub</a></p>
      </li>'''

cards = [('start','C0','Start here','mid','''    <h1>Ashir Khan</h1>
    <p class="role">Full Stack AI Developer</p>
    <p class="acts">'''+btn('See projects','projects.html')+'''<a href="#contact">Get in contact</a></p>
    <div class="bar" aria-hidden="true">'''+''.join(f'<i style="--i:{i}"></i>' for i in range(12))+'''</div>
    <p class="facts"><span>Based in <b>Islamabad, Pakistan</b></span> <span>Stack <b>Python, TypeScript, React</b></span> <span>Work <b>On-site or remote</b></span></p>
'''),
('about','C1','About me','left','''    <h2>AI that holds up beyond the demo</h2>
    <p>I am a Full Stack AI Developer with more than 6 years of experience building software for web, mobile and cloud. My focus is on AI systems that are backed by evidence, tested against failures they have never seen, and supported by solid engineering from the database to the interface.</p>
    <p>My foundation is in Flutter and WordPress development, where I turned Figma designs into pixel-perfect, responsive apps and websites with smooth animations. Today I combine that eye for detail with Python, TypeScript, React and Node.js to deliver complete AI products.</p>
    <dl class="rows"><div><dt>Specialism</dt><dd>LLM applications, AI automation, evaluation</dd></div><div><dt>Also</dt><dd>Web, mobile, data and cloud</dd></div></dl>
'''),
('projects','C2','My projects','right wide','''    <h2>What I have built</h2>
    <ul class="grid">
'''+'\n'.join(map(project,P[:4]))+'''
    </ul>
    <p class="acts">'''+btn('View all projects','projects.html')+('<a href="projects.html#ask">Ask the AI about them</a>' if API else '')+'''<span class="soft">Four more, and two open source contributions</span></p>
'''),
('experience','C3','Experience','left wide','''    <h2>Where I have worked</h2>
    <div class="entry"><p class="soft">June 2022 to October 2026</p>
    <div><h3>Full Stack Developer</h3><p class="soft">FrontStory, remote</p>
    <ul class="points">
      <li><b>Built responsive websites and mobile apps</b> with WordPress, PHP, JavaScript and Flutter, from Figma designs to launch.</li>
      <li><b>Designed MySQL databases and connected REST APIs</b>, and managed hosting, security and site performance.</li>
      <li><b>Recovered a malware-infected hosting account</b> in about a week after the security scan and the backup had failed.</li>
    </ul></div></div>
'''),
('skills','C4','Skills','right','''    <h2>What I work with</h2>
    <dl class="skills"><div><dt>AI</dt><dd>LLM applications, prompt engineering, structured outputs, model evaluation, self-hosted models</dd></div>
    <div><dt>Web and mobile</dt><dd>TypeScript, React, Node.js, Python, FastAPI, Flutter, WordPress, PHP</dd></div>
    <div><dt>Data</dt><dd>SQL, PostgreSQL, MySQL, dbt, Airflow, Streamlit</dd></div>
    <div><dt>Cloud and delivery</dt><dd>Docker, Kubernetes, Argo CD, Jenkins, GitHub Actions, Prometheus, Grafana</dd></div></dl>
'''),
('education','C5','Education','left','''    <h2>My degree</h2>
    <div class="entry"><p class="soft">2016 to 2020</p><div><h3>BS Computer Science</h3><p class="soft">University of Lahore</p></div></div>
'''),
('contact','C6','Contact me','mid','''    <h2>Let us talk</h2>
    <p>Do you have something to build, or something that keeps breaking? Send me a message on LinkedIn.</p>
    <p class="acts">'''+btn('Message me','https://www.linkedin.com/in/ashir-khan-8a388b237/')+'''<a href="https://github.com/ashirKhan007">GitHub</a></p>
''')]
end = '''</main>
<footer>Ashir Khan, Islamabad. Built with AI-assisted development.</footer>
<script src="site.js"></script>
'''
nav = '<nav class="rail" aria-label="Sections">'+''.join(f'<a href="#{c[0]}"><span>{c[2]}</span></a>' for c in cards)+'</nav>\n'
open('index.html','w').write(head('Ashir Khan, Full Stack AI Developer','Full Stack AI Developer in Islamabad, Pakistan. LLM applications, web and mobile development, data pipelines and Kubernetes.')+nav+'<main>\n'+''.join(card(*c) for c in cards)+end+('<script src="ask.js"></script>\n' if API else '')+'</body>\n</html>\n')
ASK = card('ask','AI','<a href="index.html">Back to home</a>','mid wide',f'''    <h1 class="small">Ask about my projects</h1>
    <p>A small open AI model answers from my project notes, in English, Roman Urdu or Urdu. If the notes do not say, it tells you so.</p>
    <div id="talk" role="log" aria-label="Questions and answers"></div>
    <form id="ask-form" data-api="{API}">
      <label for="question">Your question</label>
      <div class="ask"><input id="question" name="question" maxlength="300" autocomplete="off" placeholder="What does Incident Copilot do when it is not sure?" required>{btn('Ask')}</div>
    </form>
    <p class="tries"><button type="button">Which projects use React?</button><button type="button">Self-healing 5G kya masla hal karta hai?</button><button type="button">What is the hardest bug Ashir found?</button></p>
    <p class="soft">AI can be wrong, so check the code on GitHub. Your question goes to Cloudflare, which runs the model.</p>
''') if API else ''
open('projects.html','w').write(head('Projects by Ashir Khan','Eight public projects in AI, data, web and cloud by Ashir Khan, with test results and code.')+'<main>\n'+ASK+card('all','C2','<a href="index.html">Back to home</a>','mid wide','''    '''+('<h2>All projects</h2>' if API else '<h1 class="small">All projects</h1>')+'''
    <p>The results come from recorded tests, and all the code is public.</p>
    <ul class="grid">
'''+'\n'.join(map(project,P))+'\n    </ul>\n')+card('open','PR','Open source','mid wide','''    <h2>Open source contributions</h2>
    <ul class="points">
      <li><b>Kubernetes ingress2gateway:</b> a warning for a certificate setup that stops gRPC apps from connecting. <a href="https://github.com/kubernetes-sigs/ingress2gateway/pull/437">Pull request submitted</a></li>
      <li><b>Gradiant 5G charts:</b> a fix for an autoscaler that points at the wrong kind of workload. <a href="https://github.com/Gradiant/5g-charts/pull/256">Pull request submitted</a></li>
    </ul>
    <p class="soft">The 5G labs use Open5GS, UERANSIM and Gradiant charts, with simulated phones. Payment Pack uses made-up money. Projects were built with AI-assisted development.</p>
''')+end+('<script src="ask.js"></script>\n' if API else '')+'</body>\n</html>\n')
