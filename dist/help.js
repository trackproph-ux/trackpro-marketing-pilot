const helpTopics = [
  {
    no:'01', category:'start', title:'Getting Started: Daily Operating Routine',
    summary:'The recommended Monday–Saturday workflow for Admin and Marketing.',
    body:'<h4>Start-of-day process</h4><ol><li>Open <b>Command Center</b> and review priorities, lead count, opportunity value, cost per qualified lead, and overhead coverage.</li><li>Open <b>Lead Intelligence</b> and validate every new inquiry.</li><li>Review <b>Campaign Pipeline</b>. Move work forward only when the customer problem, product fit, and goal are clear.</li><li>Prepare drafts in <b>AI Content Studio</b> and verify every feature, price, warranty statement, service area, and contact detail.</li><li>Submit paid ads and sensitive claims to <b>Approval Center</b>.</li><li>Schedule approved content in the actual platform and record it in <b>Content Calendar</b>.</li></ol><h4>End-of-day process</h4><ol><li>Update lead status, quotation, follow-up date, sale, or lost reason.</li><li>Review spend and qualified results—not just clicks and messages.</li><li>Export the daily report and send exceptions requiring GM action.</li></ol><div class="help-callout">Recommended ownership: Marketing drafts and monitors; Admin validates and schedules; Finance validates spend; GM approves claims, offers, and budget changes.</div>'
  },
  {
    no:'02', category:'function start', title:'Command Center Dashboard',
    summary:'How to read priorities, KPIs, pipeline value, and overhead coverage.',
    body:'<h4>Step-by-step</h4><ol><li>Review <b>Marketing-sourced leads</b> for volume.</li><li>Compare <b>Qualified opportunities</b> against total leads. High volume with low qualification usually means weak targeting or qualification questions.</li><li>Include only validated opportunities in <b>Estimated pipeline</b>.</li><li>Use <b>Cost per qualified lead</b> as the main acquisition signal.</li><li>Check progress against TrackPro’s ₱100,000 monthly overhead target.</li><li>Complete or reassign the agent priorities before starting extra work.</li></ol><h4>Required data</h4><ul><li>Lead source and campaign</li><li>Qualified status and reason</li><li>Quotation, hardware contribution, subscription plan, and result</li><li>Actual spend by channel</li></ul>'
  },
  {
    no:'03', category:'function campaign', title:'Campaign Pipeline',
    summary:'Research → Creative Testing → Approval → Winners.',
    body:'<h4>Step-by-step</h4><ol><li><b>Research:</b> record audience, real pain point, product fit, objection, and desired action.</li><li><b>Creative Testing:</b> make 3–5 meaningfully different hooks or formats—not cosmetic variants.</li><li><b>Approval:</b> attach copy, creative, landing destination, audience, schedule, budget, target, and stop rule.</li><li><b>Winners:</b> promote only ads producing qualified leads or sales at an acceptable cost.</li><li><b>Scaling:</b> raise spend in controlled steps and stop when the approved ceiling is exceeded.</li></ol><h4>Campaign card format</h4><div class="template">Campaign name:\nPlatform:\nAudience:\nPain point:\nProduct / plan:\nPrimary offer:\nConversion goal:\nTest budget and duration:\nQualified-lead definition:\nTarget cost per qualified lead:\nStop rule:\nOwner and approvers:</div>'
  },
  {
    no:'04', category:'function campaign', title:'AI Content Studio',
    summary:'Create platform-specific drafts without inventing offers or claims.',
    body:'<h4>Step-by-step</h4><ol><li>Select the publishing platform and one audience segment.</li><li>Choose one goal: inquiry, demo, quotation, renewal, or awareness.</li><li>Select the exact TrackPro product or subscription plan.</li><li>Describe the verified customer problem using language from real inquiries or research.</li><li>Select tone and format, then generate.</li><li>Verify feature compatibility, price, warranty, coverage, claims, and contact details.</li><li>Submit the final draft for approval or calendar scheduling.</li></ol><h4>Strong input example</h4><div class="template">Platform: Facebook\nAudience: Trucking companies with 5–20 vehicles\nGoal: Request a fleet demo\nProduct: TrackPro Fleet\nPain point: Owner cannot verify unauthorized routes, idle time, and trip history\nProof: Web/app tracking, trip history, geofence, reports\nCTA: Book a demo\nRestriction: No guaranteed recovery or fuel-savings claim</div>'
  },
  {
    no:'05', category:'function', title:'Content Calendar',
    summary:'Plan, approve, schedule, and verify organic content.',
    body:'<ol><li>Add the publishing date and time in Philippine time.</li><li>Select platform, format, audience, and funnel stage.</li><li>Link the approved copy and final creative.</li><li>Assign publisher and reviewer.</li><li>After publishing, paste the live post URL and mark Published.</li><li>After 24–72 hours, record reach, meaningful engagement, inquiries, qualified leads, and next action.</li></ol><div class="help-callout">Consistency matters, but daily weak content does not. Prioritize demonstrations, real customer questions, fleet problems, and clear offers.</div>'
  },
  {
    no:'06', category:'function', title:'Lead Intelligence',
    summary:'Score and route inquiries based on commercial fit.',
    body:'<h4>Required questions</h4><ol><li>Personal or company purchase?</li><li>How many vehicles or assets?</li><li>Vehicle types and voltages?</li><li>Installation location?</li><li>Main requirement: tracking, immobilization, fuel, driver behavior, dashcam, or reporting?</li><li>Target installation date?</li><li>Who approves purchase and budget?</li></ol><h4>Suggested score</h4><ul><li>+2 verified identity and contact</li><li>+2 defined requirement and product fit</li><li>+2 installation within 30 days</li><li>+2 decision-maker access</li><li>+1 multiple vehicles</li><li>+1 accepts realistic budget range</li></ul><p>AI scores are recommendations. Staff must verify the record before quotation or priority assignment.</p>'
  },
  {
    no:'07', category:'function governance', title:'Approval Center',
    summary:'The release gate for claims, publishing, and paid budgets.',
    body:'<h4>Approval package</h4><ul><li>Final copy and creative</li><li>Product, audience, channel, CTA, destination, and schedule</li><li>Budget, duration, target event, target cost, and stop rule</li><li>Any price, discount, warranty, coverage, testimonial, or comparison</li><li>Named owner for monitoring and reporting</li></ul><h4>Approval matrix</h4><ul><li><b>Marketing:</b> completeness and brand consistency</li><li><b>Admin:</b> operational details and records</li><li><b>Finance:</b> budget and payment method</li><li><b>GM:</b> final claims, offers, targeting, budget changes, and publication</li></ul>'
  },
  {
    no:'08', category:'function', title:'Analytics & ROI',
    summary:'Measure qualified leads, contribution, sales, and recurring revenue.',
    body:'<h4>Core formulas</h4><div class="template">Cost per lead = Spend ÷ Total leads\nCost per qualified lead = Spend ÷ Qualified leads\nCustomer acquisition cost = Spend ÷ New paying customers\nRevenue-to-spend = Attributed gross sales ÷ Spend\nContribution after marketing = Contribution − Spend\nOverhead coverage = Attributed contribution ÷ ₱100,000</div><h4>Decision rule</h4><p>Do not scale because an ad has cheap clicks. Scale only when lead quality and downstream sales justify the cost. Track hardware contribution and recurring subscription value separately.</p>'
  },
  {
    no:'09', category:'tools governance', title:'Agent Controls & Secure Setup',
    summary:'What may be automated and what stays approval-gated.',
    body:'<h4>Safe to automate</h4><ul><li>Public market research and summaries</li><li>Draft copy, hooks, scripts, creative briefs, and reports</li><li>Lead-score recommendations and alerts</li></ul><h4>Keep approval-gated</h4><ul><li>Publishing or scheduling</li><li>Launching, pausing, deleting, or moving paid ads</li><li>Changing budgets, bids, audiences, events, or billing</li><li>Sending customer messages or quotations</li></ul><h4>Credential rule</h4><p>Store API keys only in secure server-side environment variables. Never paste secrets into browser code, campaign notes, screenshots, chat, or public repositories. Use minimum permissions and revoke unused access.</p>'
  },
  {
    no:'10', category:'campaign', title:'Meta Ads Setup Format',
    summary:'Facebook and Instagram campaign checklist.',
    body:'<div class="template">CAMPAIGN\nName: TP | [Goal] | [Audience] | [Location] | [YYYY-MM]\nObjective: Leads / Sales / justified Traffic\nConversion: Website / Instant Form / Messenger\nBudget: ₱___ daily or ₱___ lifetime\nSchedule: Start ___ / Review ___ / End ___\n\nAD SET\nAudience: [Business type / owner profile]\nLocation: [Serviceable areas only]\nPlacements: Advantage+ or documented manual choice\nOptimization event: [Qualified form / message / booking]\nExclusions: Existing customers and irrelevant locations\n\nAD\nAngle: [Pain / outcome / proof / offer]\nText: [One problem, one solution, one CTA]\nHeadline: [Specific benefit]\nCTA and destination: [Verified]\nTracking: utm_source=facebook&utm_medium=paid_social\n\nTEST RULE\nTest 3–5 distinct creatives. Move proven ads to Winners. Do not edit the winning original.</div>'
  },
  {
    no:'11', category:'campaign', title:'Google Ads Setup Format',
    summary:'High-intent search campaign checklist.',
    body:'<div class="template">CAMPAIGN\nName: TP | Search | [Product] | [Location] | [YYYY-MM]\nGoal: Qualified inquiry / quotation / call\nNetwork: Search; review partners separately\nLocation: People in or regularly in target area\nBudget: ₱___ daily\n\nAD GROUPS\nOne intent theme per group: GPS installation; fleet GPS; engine cut-off; GPS dashcam.\n\nKEYWORDS\nStart with exact and phrase match.\nNegatives: free, DIY, job, employment, spy, hack, game, template, manual PDF, unrelated cities.\n\nAD & PAGE\nMatch the headline to intent. Show service area, product fit, and one action.\nTrack calls, forms, quotation requests, and UTM values.\n\nREVIEW\nSearch terms, qualified calls/forms, cost per qualified lead, and sales—not clicks alone.</div>'
  },
  {
    no:'12', category:'campaign', title:'TikTok & Organic Social Setup',
    summary:'Short-form video structure and organic content mix.',
    body:'<h4>Short video format</h4><div class="template">0–3 sec: Hook the real problem\n3–10 sec: Show the situation or dashboard proof\n10–25 sec: Explain one TrackPro solution\n25–35 sec: Clarify who it is for\n35–45 sec: One CTA\n\nProduction: Vertical 9:16; captions on; clear audio; readable screen; no unverified claim; no customer plate or identity without permission.</div><h4>Recommended content mix</h4><ul><li>35% education and fleet problems</li><li>25% product demonstrations</li><li>20% installation process or approved customer proof</li><li>15% offer or quotation CTA</li><li>5% company and team credibility</li></ul>'
  },
  {
    no:'13', category:'tools', title:'Tools and Accounts Needed',
    summary:'The practical stack for publishing, tracking, creative, and reporting.',
    body:'<div class="tool-list"><div class="tool-chip"><b>Meta Business Suite</b><small>Facebook/Instagram pages, scheduling, inbox, ads and pixel.</small></div><div class="tool-chip"><b>Google Ads</b><small>Search campaigns, billing, keywords and conversions.</small></div><div class="tool-chip"><b>Google Analytics 4</b><small>Website activity, events and attribution.</small></div><div class="tool-chip"><b>Google Tag Manager</b><small>Controlled deployment of website tracking.</small></div><div class="tool-chip"><b>TikTok Business Center</b><small>Business account, ads and pixel where used.</small></div><div class="tool-chip"><b>Canva / approved design tool</b><small>Brand templates, static creative and resizing.</small></div><div class="tool-chip"><b>TrackPro lead record / CRM</b><small>Source, qualification, quotation, follow-up and sale.</small></div><div class="tool-chip"><b>Secure server / API layer</b><small>AI generation, secrets, APIs and automated reporting.</small></div></div><h4>Connection order</h4><ol><li>Confirm business ownership, admin access, billing owner, and recovery email.</li><li>Configure website analytics and conversions before paid campaigns.</li><li>Link inquiries, bookings, quotations, and sales to their source.</li><li>Connect read-only reporting first; add publishing permissions after approvals work.</li><li>Test with a low-risk campaign and verify the data.</li></ol>'
  },
  {
    no:'14', category:'governance campaign', title:'Pre-Launch and Post-Launch Checklists',
    summary:'Final quality control before spending or publishing.',
    body:'<h4>Pre-launch</h4><ul><li>Specific, serviceable audience and location</li><li>Verified product, price, warranty, offer, and claim</li><li>Mobile-readable creative in correct placement size</li><li>Working CTA and destination</li><li>Tracking and UTM values present</li><li>Budget, duration, target, stop rule, and approvers recorded</li><li>Lead owner and response time assigned</li></ul><h4>After launch</h4><ul><li>Check delivery and tracking within one day</li><li>Confirm inquiry quality with Admin or Sales</li><li>Record spend, qualified leads, quotations, sales, and subscriptions</li><li>Document why an ad was paused, scaled, or moved</li><li>Save the winning angle and lesson—not only the creative file</li></ul>'
  }
];

const helpApp=document.getElementById('helpApp');
helpApp.innerHTML='<div class="help-hero"><div><h2>TrackPro AI Marketing Agent Manual</h2><p>Search every function, follow the operating process, identify required tools, and use ready-to-copy campaign setup formats.</p></div><div class="help-search"><input id="helpSearch" placeholder="Search: Facebook campaign, leads, approval..."></div></div><div class="quick-grid"><div class="quick"><b>New user?</b><p>Start with Daily Operating Routine, Campaign Pipeline, and Approval Center.</p></div><div class="quick"><b>Creating an advertisement?</b><p>Use AI Content Studio, then copy the matching platform setup format.</p></div><div class="quick"><b>Connecting platforms?</b><p>Review Tools and Accounts Needed before adding any API access.</p></div></div><div class="help-layout"><aside class="card help-index"><h3>Manual sections</h3><div class="index-links"><button class="active" data-help-filter="all">All topics</button><button data-help-filter="start">Getting started</button><button data-help-filter="function">Functions</button><button data-help-filter="campaign">Campaign setup</button><button data-help-filter="tools">Tools & integrations</button><button data-help-filter="governance">Approvals & safety</button></div></aside><div class="help-content" id="helpContent"></div></div>';

const helpContent=document.getElementById('helpContent');
helpContent.innerHTML=helpTopics.map((t,i)=>'<article class="help-card '+(i===0?'open':'')+'" data-help="'+t.category+'"><button class="help-toggle"><span class="help-no">'+t.no+'</span><span><h3>'+t.title+'</h3><span class="summary">'+t.summary+'</span></span><span class="chev">⌄</span></button><div class="help-body">'+t.body+'</div></article>').join('')+'<div class="empty" id="helpEmpty" style="display:none">No manual topic matches your search.</div>';

document.querySelectorAll('.help-toggle').forEach(b=>b.onclick=()=>b.closest('.help-card').classList.toggle('open'));
let helpFilter='all';
function filterHelp(){
  const q=(document.getElementById('helpSearch').value||'').toLowerCase().trim();
  let visible=0;
  document.querySelectorAll('.help-card').forEach(card=>{
    const category=card.dataset.help||'';
    const show=(helpFilter==='all'||category.includes(helpFilter))&&(!q||card.textContent.toLowerCase().includes(q));
    card.classList.toggle('hidden',!show);
    if(show) visible++;
  });
  document.getElementById('helpEmpty').style.display=visible?'none':'block';
}
document.getElementById('helpSearch').addEventListener('input',filterHelp);
document.querySelectorAll('[data-help-filter]').forEach(button=>button.onclick=()=>{
  helpFilter=button.dataset.helpFilter;
  document.querySelectorAll('[data-help-filter]').forEach(x=>x.classList.toggle('active',x===button));
  filterHelp();
});

