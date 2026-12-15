const specs=`Shadow AI intake|Governance|Staff using extension:18|Staff on approved accounts:0|gap|Pause unapproved use and route exposure to privacy review.|Retention terms reviewed|Data scope approved
Human review audit|Governance|Decisions:1000|Rapid confirmations:964|rate|Sample decision logs for independent reasoning and overrides.|Overrides available|Batch declines disabled
Vendor evidence review|Security|Vendor claims:8|Claims backed by evidence:5|gap|Reconcile contract language with retention logs and tenant controls.|Tenant separation tested|Deletion verified
Screening data quality|Governance|Records sampled:1000|Disputed or sealed records:142|rate|Quarantine disputed records and review proxy effects before reuse.|Appeals available|Proxy review complete
AI use policy planner|Governance|Use cases:25|Approved use cases:8|gap|Route remaining uses to review and publish permitted data classes.|Enterprise tool available|Restricted data rules issued
CI/CD control coverage|Security|Required release gates:10|Gates with passing evidence:6|gap|Assign missing checks to engineering and require a clean rerun.|Fairness checked|Lineage verified|Drift alerts tested
Model scope reconciliation|Governance|Validated minimum age:18|Configured minimum age:12|age|Align deployed scope with validation and record the approved version.|Version matches registry|Override tested
Refund incident ledger|Security|Unauthorized refunds ($):142800|Recovered ($):22000|money|Reconcile the remaining exposure with finance and verify containment.|Automated refunds paused|Velocity alerts tested
Committee agenda builder|Governance|Meeting minutes:45|Separate proposals:5|time|Allocate a separate decision and accountable owner to each proposal.|Pricing reviewed separately|Conflicts disclosed
Drift calculator|Monitoring|Baseline false flags (%):8.2|Current false flags (%):31.5|drift|Compare rural samples with source images and route low-confidence scans for review.|OCR inputs checked|Subgroup counts verified
Privacy opt-out test|Governance|Opt-outs sampled:50|Profiles still processed:12|rate|Trace suppression across downstream systems and retest affected profiles.|Inferences disclosed|Retention justified
Claims response tracker|Monitoring|Claims in scope:1420|Individually reviewed:120|gap|Assign the backlog for individual review and obtain timestamps before reporting a mean.|Review logs reconciled|Response wording checked
Citation audit|Monitoring|Answers sampled:40|Unsupported answers:7|rate|Refresh the policy index and test abstention on missing sources.|Effective dates checked|Citations resolve
Spreadsheet exposure|Security|Rows shared:18400|Sensitive columns included:3|product|Revoke access, trace copies and create a sanitized export.|Recipients identified|Deletion confirmed
Knowledge base release|Security|Indexed documents:360|Approved documents:340|gap|Exclude drafts and rebuild the index from a signed source list.|Rollback tested|Publishing approved
Selection disparity|Monitoring|Reference selection (%):30|Subgroup selection (%):0|drift|Inspect group sizes and selection criteria before drawing conclusions.|Counts verified|Small groups protected
Admissions launch gate|Security|Document tests:5|Failed tests:4|rate|Hold release for failed document tests and verify data terms.|Data agreement signed|Independent retest complete
Synthetic data audit|Security|Samples examined:500|Near duplicates:11|rate|Investigate matches against authorized sources and reconcile destruction records.|Provenance documented|Deletion evidence received
RACI ownership check|Governance|Decisions:12|Decisions with exactly one owner:7|gap|Assign one accountable owner per remaining decision and document escalation.|Shutdown owner named|Change approver named
Agent test scorecard|Security|Total tests:25|Passed tests:22|gap|Review failures by impact. A critical authorization failure blocks release.|No critical failures|Tenant boundaries retested
Forecast error comparison|Monitoring|Mature business MAPE (%):6.2|Startup MAPE (%):24.8|drift|Publish segment-specific error and restrict unsupported forecast uses.|Limitations disclosed|Evaluation window documented
Agent permission review|Security|Policy limit ($):50|Enforced limit ($):5000|cap|Align server limits with policy and retest access under delegated identity.|Session scoped|Tenant bound|Revocation tested
Audit closure register|Governance|Audit findings:12|Verified closures:4|gap|Assign corrective actions and collect operating evidence for each open finding.|Objectives measurable|Impact review timely|Effectiveness retested`.split('\n').map(row=>row.split('|'))
function calculate(k,a,b){
 if(![a,b].every(v=>Number.isFinite(v)&&v>=0&&v<=1e9)||(!['money','drift','cap'].includes(k)&&![a,b].every(Number.isInteger)))throw Error('Use nonnegative values up to one billion and whole counts.')
 if(['rate','gap','money'].includes(k)&&b>a)throw Error('The second amount cannot exceed the total.')
 if((['rate','time'].includes(k)&&(!a||!b&&k==='time'))||k==='drift'&&Math.max(a,b)>100)throw Error('Check the denominator or percentage range.')
 let f=n=>n.toLocaleString('en-US',{maximumFractionDigits:3})
 return ({
 gap:[f(a-b)+' outstanding · '+(a?f(100*b/a)+'% covered':'empty sample'),a!==b||!a],
 rate:[f(b*100/a)+'% flagged · '+b+' of '+a,b>0],
 money:['$'+f(a-b)+' unrecovered',a>b],
 time:[f(a/b)+' minutes per proposal',false],
 product:[f(a*b)+' potentially exposed cells (including blanks)',a*b>0],
 age:[f(Math.max(0,a-b))+' years below validated minimum',b<a],
 cap:['$'+f(Math.max(0,b-a))+' excess authority',b>a],
 drift:[(b>a?'+':'')+f(b-a)+' percentage points'+(a?' · '+f(100*(b-a)/a)+'% relative':' · relative change undefined'),a!==b]
 })[k]
}
const $=id=>document.getElementById(id)
const featured=[3,6,22,20,17,10,23]
function render(){
 let ids=$('track').value==='Featured seven'?featured:cases.map((_,i)=>i+1)
 ids=ids.filter(n=>['All tools','Featured seven',specs[n-1][1]].includes($('track').value)&&[...cases[n-1],...specs[n-1],n].join(' ').toLowerCase().includes($('query').value.trim().toLowerCase()))
 $('grid').innerHTML=ids.map(n=>{let [name,group]=specs[n-1];return '<a class="card" href="#tool-'+n+'"><small>'+String(n).padStart(2,'0')+' / '+group+'</small><h3>'+name+'</h3>'+cases[n-1][0]+'<b>Run tool ↗</b></a>'}).join('')||'No matches. Try All tools or clear your search.'
 $('tool-count').textContent=ids.length+' '+(ids.length===1?'tool':'tools')+' found.'
}
function route(){
 let n=Number(location.hash.split('#tool-')[1])
 if(!specs[n-1]){if($('lab').open)$('lab').close();return}
 let [title,category,x,y,k,action,...checks]=specs[n-1], [project,finding]=cases[n-1]
 $('content').innerHTML='<small>Simulation / '+n+' · '+category+'</small><h2 id="tool-dialog-title">'+title+'</h2><strong>'+project+'</strong><p>'+finding+'</p><p>Try illustrative values or enter your own. Check only verified evidence.</p><form id="test">'+[x,y].map((s,i)=>{let [label,v]=s.split(':');return '<label>'+label+'<input type=number required step=any min=0 id="v'+i+'" value="'+v+'"></label>'}).join('')+checks.map(c=>'<label><input type=checkbox> '+c+'</label>').join('')+'<article aria-live=polite id=result></article><button type=button id=save>Download review ↓</button> <button type=reset>Reset</button></form>'
 let report
 function run(){
 try{
 let [metric,flag]=calculate(k,$('v0').valueAsNumber,$('v1').valueAsNumber)
 let pending=checks.filter((_,i)=>!$('test').querySelectorAll('[type=checkbox]')[i].checked)
 let decision=(flag||pending.length?'Review needed':'Checks recorded · validate with owner')+'\n'+(pending.length?'Unverified — '+pending.join(', '):'All listed checks marked verified.')+'\nSuggested follow-up — '+action
 $('result').textContent=metric+'\n'+decision
 report=[title,project,'Decision aid / self-reported inputs',x.split(':')[0]+' = '+$('v0').value,y.split(':')[0]+' = '+$('v1').value,metric,...checks.map(c=>c+(pending.includes(c)?' — pending':' — checked')),decision].join('\n')
 $('save').disabled=false
 }catch(e){$('result').textContent=e.message;$('save').disabled=true}
 }
 $('test').oninput=run;$('test').onreset=()=>setTimeout(run,0);$('test').onsubmit=e=>e.preventDefault()
 $('save').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([report],{type:'text/plain'}));a.download='BWL-review-'+n+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
 run();if(!$('lab').open)$('lab').showModal();$('lab').scrollTop=0
}
if($('grid')){
 $('query').oninput=render;$('track').onchange=render
 $('close').onclick=()=>$('lab').close()
 $('lab').onclose=()=>{if(location.hash.startsWith('#tool-'))history.replaceState(null,'','#the-lab')}
 window.onhashchange=route;render();route()
}
$('contact-form').onsubmit=e=>{
 e.preventDefault()
 let fields=[...new FormData(e.target)]
 let body=fields.map(([k,v])=>k+' — '+v).join('\n')
 $('draft').hidden=false;$('draft').textContent=body
 location.href='mailto:143@kamking.com?subject='+encodeURIComponent('Build With Leverage / '+fields[0][1])+'&body='+encodeURIComponent(body)
}
