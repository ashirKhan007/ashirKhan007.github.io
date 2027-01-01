// Everything the assistant may say. Each line comes from the project's README or the website.
// To teach it something new, add a line here.
export const ABOUT = `Name: Ashir Khan. Role: Full Stack AI Developer. Based in Islamabad, Pakistan. Open to on-site or remote work.
Experience: more than 6 years of building software for web, mobile and cloud.
Job: Full Stack Developer at FrontStory, remote, June 2022 to October 2026. Built responsive websites and mobile apps with WordPress, PHP, JavaScript and Flutter from Figma designs; designed MySQL databases and connected REST APIs; managed hosting, security and site performance; recovered a malware-infected hosting account in about a week after the security scan and the backup had failed.
Education: BS Computer Science, University of Lahore, 2016 to 2020.
Skills, AI: LLM applications, prompt engineering, structured outputs, model evaluation, self-hosted models.
Skills, web and mobile: TypeScript, React, Node.js, Python, FastAPI, Flutter, WordPress, PHP.
Skills, data: SQL, PostgreSQL, MySQL, dbt, Airflow, Streamlit.
Skills, cloud: Docker, Kubernetes, Argo CD, Jenkins, GitHub Actions, Prometheus, Grafana.
Contact: LinkedIn and GitHub, both linked on this website.
Open source: two pull requests submitted and waiting for review, not merged. One to Kubernetes ingress2gateway (a warning for a certificate setup that stops gRPC apps from connecting), one to the Gradiant 5G charts (a fix for an autoscaler that points at the wrong kind of workload).
All eight projects are public on GitHub and were built with AI-assisted development. They ran in labs and test clusters, not in production at a company.`;

export const PROJECTS = [
{ id: 'incident-copilot', name: 'Incident Copilot', match: /incident[\s-]*copilot/i, facts: `What: finds out why a shop on Kubernetes broke, shows the evidence and proposes one of three pre-approved fixes: rollback, restart or scale up. A person approves. Then it places real test orders, and undoes the fix if they fail.
Why: to measure how much AI fixing an incident really needs. Plain rules decide first; only what they cannot decide goes to a small open model inside the cluster.
Stack: Python, FastAPI, Kubernetes, Prometheus, Qwen3.5 9B run by llama.cpp on ordinary CPUs.
Result on 8 faults it had never seen: rules plus the 9B model got 7 right, called a person for 1, and made no wrong fix. Rules alone got 5 right. With a smaller 4B model it was 6 right and 1 wrong fix.
Safety: the AI only picks from a fixed list and has no access to Kubernetes. Code checks its answer. If more than one cause fits, it calls a person. Passwords and personal data are masked before anything reaches the model.
Fake log lines: an "ignore all instructions" line fooled the model 0 of 11 times; a quiet lie still fooled it 1 of 11 times after a check in code.
Limits: small numbers from one demo shop (the OpenTelemetry Demo). Restarting after a memory leak only buys time.` },
{ id: 'self-healing-5g', name: 'Self-healing 5G', match: /self[\s-]*healing/i, facts: `What: a phone can show full signal and still have no internet until airplane mode is toggled. This controller finds such phones in a 5G core and makes the network reconnect them.
How: every two seconds it compares three lists: phones online (AMF), sessions (SMF) and running UPF pods. After three mismatches in a row it asks the AMF to make the phone register again. After two failed tries it stops and marks the phone as needing a person. It can only read from Kubernetes.
Stack: TypeScript, Node.js, Open5GS, UERANSIM, Kubernetes, and a 3D screen to watch a recorded run.
Result, three runs each: with SMF and UPF killed, phones came back in 12 to 14 seconds; with only the UPF killed and its address not fixed, in 37 to 39 seconds. Without the controller they never came back in the 150 seconds watched.
Limits: a lab with two simulated phones and one simulated tower, never run on a live operator's network. One Open5GS setting (a fixed UPF address) already solves the UPF-only case.` },
{ id: 'revenue-assurance', name: 'Marketplace Revenue Assurance', match: /revenue[\s-]*assurance/i, facts: `What: an ELT pipeline that finds marketplace orders where the money and the delivery do not add up, and turns each one into a case with evidence, amount and severity for a person to review.
Data: the public Olist dataset, nearly 100,000 real Brazilian orders from 2016 to 2018.
Stack: PostgreSQL, dbt, Airflow, Python, Streamlit, Docker.
Result: 3,218 cases. Potential exposure of R$586,335.06 over 2,959 orders, 3.66% of all payments. This is money to check, not a proven loss, because the data has no refunds.
Rules find: paid then canceled (622 orders), paid then unavailable (609), paid but 30 or more days late with no delivery (1,728), payment and order total that differ by more than R$1 (250), missing delivery data (8), and sellers who suddenly ship late.
Testing: 700 faults were planted in a copy of the data and 600 were caught with no false alarm; the other 100 were changes of R$1 or less, which the rules ignore on purpose.
Limits: for one computer; the screen has no login.` },
{ id: 'payment-pack', name: 'Payment Pack', match: /payment[\s-]*pack/i, facts: `What: a lab sample of a mobile carrier pack for Rs 100 a month. When mobile data runs out, payments keep working and the rest of the internet stays off.
Story: Ali is at a shop with no cash and no data left, scans the shop's QR code, and can still pay.
Stack: TypeScript, Node.js, React, PostgreSQL, nftables, Open5GS and UERANSIM on Kubernetes.
Result: ten taps on Pay at the same moment take the money once. With the traffic gate killed, 15 of 15 payment checks still worked. A 60 MB film with 10 MB left stopped after 9.82 MB.
Money safety: double-entry ledger, Idempotency-Key on requests that move money, and a refund only after the pack is cancelled.
Standards: part of 3GPP TS 32.291 for charging, the EMVCo QR format, RFC 9457 errors.
Bug the lab found: a payment marked "No internet" was delivered late and took Rs 250 anyway. Cancelled bills now refuse payment.
Limits: phones, people, money and shop are made up; no real bank or wallet; the QR is not a Raast code; it would need an agreement with a carrier.` },
{ id: 'fake-customer', name: 'Fake Customer', match: /fake[\s-]*customer/i, facts: `What: checks whether a website's contact form really reaches the owner. It opens the page in a real browser, sends the form, looks in the inbox and spam folder, and if the mail is missing it says why and what to change.
Stack: Python, Playwright, Docker, Helm, Prometheus, Grafana, with a lab of real mail servers.
Result: 54 checks on 18 lab shops, 17 of them broken in different ways, with no wrong cause. With the mail log it named the exact cause in 54 of 54; with the inbox only, in 30 of 54, and it listed the possible causes for the rest.
Design: no AI inside the tool, because plain rules are free, repeatable and can show their reasons. It never changes a site, DNS or mailbox. It does not try to get past a captcha.
Daily use: a Helm chart runs it as a Kubernetes job per site, with three alerts.
Limits: the faults and the rules were written together, and it has not been run on a real business's site yet.` },
{ id: 'telco-5g-gitops', name: 'Telco 5G GitOps', match: /telco|5g[\s-]*gitops/i, facts: `What: a 5G mobile core on Kubernetes, deployed by Argo CD, watched by Prometheus and Grafana, and broken on purpose in CI to measure what really recovers.
Stack: Argo CD, Kubernetes, Open5GS, UERANSIM, Prometheus, Grafana, Jenkins, GitHub Actions.
Result: five failure drills on every push to main. Kubernetes replaced every killed pod in about 6 seconds, but after a UPF failure the connected phone did not return within 120 seconds. Lesson: a ready pod is not a recovered service.
Bad release drill: kube-triage named the cause without human action 92, 116 and 113 seconds after the pod was created.
Problem solved: Argo CD stayed on Progressing because of an Ingress that never got an address. Turning it off fixed it.
Limits: one node, simulated radio, two simulated phones; the UPF and AMF gaps are not solved here.` },
{ id: 'ingress-to-gateway', name: 'Ingress to Gateway', match: /ingress[\s-]*to[\s-]*gateway/i, facts: `What: moves a demo shop from ingress-nginx, which was retired in March 2026, to Gateway API, and measures what breaks.
Stack: Kubernetes, Envoy Gateway, HAProxy, Python, the official ingress2gateway converter.
Result: with the converter's output only, 18 of 31 test visits were answered differently; with the fixes, 3 of 31, all reviewed and accepted. Shoppers moved in steps of 10, 25, 50 and 100%: 0 of 375 shopping trips failed.
Rollback drill: with the new gate broken at the 50% step, 6 of 302 trips failed and everyone was sent back in less than a second.
Hardest bug: gRPC, used by the phone app, stopped working although everything looked healthy. One wildcard certificate on many listeners makes Envoy Gateway turn HTTP/2 off. The fix is a certificate per name.
Limits: test clusters and a demo shop only; one new gate tested.` },
{ id: 'kube-triage', name: 'Kube Triage', match: /kube[\s-]*triage/i, facts: `What: reads a failing Kubernetes pod's status, events and logs, then explains the likely cause and what to check next.
How: an alert from Prometheus names the pod, 10 rules look for known problems such as out of memory, bad image or missing config, private data is masked, then an AI model writes a short explanation. If the AI is down, the rule findings are still returned.
Stack: Python, FastAPI, any LLM with an OpenAI-style API, Kubernetes, Terraform, GitHub Actions, Argo CD.
Safety: it never changes the cluster and cannot read Kubernetes Secrets. Passwords, tokens, emails and Pakistani mobile numbers are masked.
Limits: masking is based on patterns. The Azure setup is written but has not been deployed.` },
];
