const $=s=>document.querySelector(s), pad=n=>String(n).padStart(2,'0'),base='https://github.com/hibi89/';
const stars=[
['AI_AutoML','AutoML',5,53,'#195577','A folder full of questions','I wanted to drop a CSV into a folder and ask a better first question. This assistant paired scikit-learn with a small web API. The hard part was choosing what the model should predict.'],
['SMAX','SMAX²',22,20,'#574487','One order, two requests','If two workers check the same order at once, should two results survive? In a local experiment, SMAX kept one result even with two retry keys. A changed payment needed a review.'],
['my_local','Local AI',34,58,'#237273','The lab on my desk','I wanted a development system that could plan and keep evidence on my own computer. Running it locally made every extra model call feel expensive.'],
['Cognizant','Count Once',52,41,'#b35c36','Would you sign for 100 laptops?','Two suppliers report 50 laptops each. One ends at serial 050. The next begins at 050. I built a check that looks past the total. Try moving the second shipment by one.', 'https://youtu.be/EFlXSDw2gDw'],
['Future-AGI','One Question',46,6,'#266877','How much must I repeat?','A customer has two speakers. One replacement is already on its way. Across 72 synthetic cases, my adaptive policy asked 166 fewer questions than a fixed script, at the cost of 42 more record reads.','https://youtu.be/r8jmOqUeifs'],
['Cloud9','Last Flex',73,22,'#70438a','Keep one choice open','Suppose the other supports are banned. Poppy can play top or support, but Gnar can only play top in this pool. I built LAST FLEX to rehearse decisions like this before a match.','https://youtu.be/40i0VaeY-9Q'],
['Walt-Richman','Richman',89,59,'#8d463f','A question for myself','I gave my research notebook an ambitious name. The question inside was simple enough to keep coming back to. How does intelligence work, and how can it improve?'],
['Relay-','Relay',64,85,'#30658d','When memory gets old','A support assistant remembers a promise. Then the policy changes. In Relay I explored how to attach a version to a memory so a newer answer can replace an older one.']
].map(([key,name,x,y,bg,title,story,video])=>{const [day,repo]=ledger.find(a=>a[1].startsWith(key));return {day,repo,name,x,y,bg,title,story,video}})
const date=d=>['Sep','Oct','Nov','Dec'][+d.slice(0,2)-9]+' '+d.slice(3), tabs={sky:'Star map',film:'Film reel',index:'All repos',notes:'Field notes'};
const line=(a,b)=>'<line x1="'+stars[a].x+'" y1="'+stars[a].y+'" x2="'+stars[b].x+'" y2="'+stars[b].y+'" stroke="#ffdfae" opacity=".66" stroke-width="1.1" vector-effect="non-scaling-stroke"/>';
$('#map').innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none">'+stars.slice(1).map((s,i)=>line(i,i+1)).join('')+line(5,3)+line(3,7)+line(7,2)+'</svg>'+stars.map((s,i)=>'<button style="left:'+s.x+'%;top:'+s.y+'%" onclick="go(\'star\','+i+')" aria-label="'+s.name+'"><span class="star"><svg viewBox="0 0 32 32"><path d="M16 0Q17 15 32 16Q17 17 16 32Q15 17 0 16Q15 15 16 0"/></svg></span><label>'+s.name+'</label></button>').join('');
const days=Array.from({length:122},(_,i)=>new Date(Date.UTC(2026,8,i+1)).toISOString().slice(5,10));
$('#count').innerHTML='<button onclick="go(\'index\')"><strong>'+ledger.length+'</strong><span class="mono">Public<br>repos ↗</span></button><div id="bars">'+days.map(d=>{let n=ledger.filter(x=>x[0]==d).length;return '<b title="'+date(d)+' · '+n+'" class="'+(n?'yes':'')+'" style="height:'+Math.min(100,n*7)+'%"></b>'}).join('')+'</div><button onclick="go(\'star\',0)"><strong>08</strong><span class="mono">Featured<br>stories ↗</span></button>';
let page='sky',active=0,month=0,shift=0;
const art=i=>{let u='';for(let j=0;j<36;j++){
let a=j*4,b=j*2.2,c=j*1.1;
u+=['<ellipse rx="'+(17+b)+'" ry="74" transform="rotate('+a+')"/>','<rect x="-61" y="-61" width="122" height="122" transform="rotate('+b+') scale('+(1-j*.019)+')"/>','<ellipse rx="78" ry="24" cy="'+(b*1.6-60)+'"/>','<circle cx="'+((j%2?1:-1)*(31+shift*23))+'" r="'+(22+c*1.13)+'"/>','<path d="M-80 '+(b-40)+' Q-37 '+(-160+b*2)+' 0 0 T80 '+(b-40)+'"/>','<path d="M0 -89L70 45L-70 45Z" transform="rotate('+a+') scale('+(1-j*.017)+')"/>','<ellipse cx="38" rx="50" ry="32" transform="rotate('+(a*2.5)+')"/>','<rect x="-61" y="-30" width="122" height="60" rx="30" transform="rotate('+a+') translate(0 '+(c-18)+')"/>'][i]}
return '<svg viewBox="-106 -110 212 220"><g stroke="#ffe2af" opacity=".86" stroke-width=".66" fill="none">'+u+'</g></svg>'}
const poster=i=>'<button '+(page=="star"?"disabled ":"")+'class="poster" style="--bg:'+stars[i].bg+'" onclick="go(\'star\','+i+')">'+art(i)+'<small>'+pad(i+1)+' / '+date(stars[i].day)+'</small><span>'+stars[i].name+'</span></button>';
function go(p,i=active){
page=p; active=i;month=0;shift=0;
document.body.className=p=='sky'?'':'inner';
$('nav').innerHTML=Object.entries(tabs).map(([key,n])=>'<button class="'+(p==key?'on':'')+'" onclick="go(\''+key+'\')">'+n+'</button>').join('');
document.querySelectorAll('#map button').forEach((b,j)=>b.classList.toggle('chosen',i==j));
let s=stars[i],c=$('#content');
if(p=='star')c.innerHTML=`<div class="line"><button class="mono" onclick="go('sky')">← Star map</button><span class="mono">Story ${pad(i+1)} / 08</span></div><div class="panel"><div id="picture">${poster(i)}</div><div class="story"><div class="k">${s.name} · ${date(s.day)}, 2026</div><h2>${s.title}</h2><p>${s.story}</p>${[3,5].includes(i)?'<div id="serial"></div>':''}<div class="group"><a target="_blank" rel="noopener" href="${base+s.repo}">Source on GitHub ↗</a>${s.video?'<a target="_blank" rel="noopener" href="'+s.video+'">Original demo ↗</a>':''}</div><br><div class="group"><button class="ghost" onclick="go('star',${(i+7)%8})">← Previous</button><button class="cta" onclick="go('${i==7?'notes':'star'}',${(i+1)%8})">${i==7?'Field notes':'Next story'} →</button></div></div></div>`;
if(p=='star'&&i==3)serial();if(p=='star'&&i==5)draft();
if(p=='film')c.innerHTML=`<div class="k">December cuts &nbsp; / &nbsp; Hackathon projects</div><h2 class="heading">The film reel</h2><div class="strip"></div><div class="reels">${[3,4,5,7].map(poster).join('')}</div><div class="strip"></div><p>Select a poster for its story, source and available footage.</p>`;
if(p=='index'){
 c.innerHTML=`<div class="k">GitHub / @hibi89</div><h2 class="heading">The repository log</h2><p>Public, non-fork repositories created in 2026 through Dec 31. Dates use Korea time and mark creation, not release.</p><div id="tools"><input aria-label="Search repositories" placeholder="Search repositories…" oninput="filterLog()">${['All','Sep','Oct','Nov','Dec'].map((n,j)=>'<button onclick="month='+j+';filterLog()">'+n+'</button>').join('')}<span id="total" class="num"></span></div><div id="list"></div>`;filterLog()
}
if(p=='notes')c.innerHTML=`<div class="panel"><div class="story"><div class="k">Notebook / 31 December</div><h2>What I’m taking<br>into <em>2027</em></h2><p>For years I thought I needed someone to set the exam. This year I started writing the questions myself.</p><button class="cta" onclick="go('end')">Read the last page →</button></div><div>${[['SMAX²','What should happen when two agents try to do the same job?'],['AXI','Which model calls can I remove without losing a good answer?'],['CIMA','Can a team of agents learn a better way to work together?']].map(([n,q])=>'<div class="note"><h3>'+n+'</h3><p>'+q+'</p></div>').join('')}</div></div>`;
if(p=='end')c.innerHTML=`<div class="end"><div class="k">A wish for the next year</div><h1>King <i>Walt</i></h1><div class="mono">Walt Poorman &nbsp; → &nbsp; Walt Richman &nbsp; → &nbsp; King Walt</div><p>Those are the names I gave the chapters ahead. For now, I just want another year to build things and ask better questions.</p><div class="group"><button class="cta" onclick="go('sky',7)">Back to the stars ↗</button></div></div>`;
scrollTo(0,0)
}
function draft(){
 $('#serial').innerHTML='<div class="group" style="margin-bottom:1.2em"><span class="num">Two-role example<br>'+(shift?'Top: Gnar · Support: Poppy':'Top: Poppy · Support: empty')+'</span><button class="ghost" onclick="shift=1-shift;draft()">'+(shift?'Reset draft':'Rewind & lock Gnar')+'</button></div>'
}
function serial(){
 $('#picture').innerHTML=poster(3);
 $('#serial').innerHTML='<div class="group" style="margin-bottom:1.2em"><span class="num">001–050 + '+(shift?'051–100':'050–099')+'<br>'+(shift?'100 unique':'99 unique · 050 twice')+'</span><button class="ghost" onclick="shift=1-shift;serial()">'+(shift?'Reset example':'Shift range +1')+'</button></div>'
}
function filterLog(){
 let q=$('input').value.trim().toLowerCase(),matches=ledger.filter(([d,n])=>(!month||+d.slice(0,2)==month+8)&&n.toLowerCase().includes(q));
 document.querySelectorAll('#tools button').forEach((b,i)=>b.classList.toggle('on',i==month));
 $('#total').textContent=matches.length+' / '+ledger.length;
 $('#list').innerHTML=matches.map(([d,n])=>'<a target="_blank" rel="noopener" href="'+base+n+'"><span class="mono">'+date(d)+'</span>'+n+'<span>↗</span></a>').join('')||'<p>No matches. Try another month or search term.</p>';$('#list').scrollTop=0
}
addEventListener('keydown',e=>{if(e.key=='Escape')go('sky');if(page=='star'&&['ArrowRight','ArrowLeft'].includes(e.key))go('star',(active+(e.key=='ArrowRight'?1:7))%8)})
go('sky');
