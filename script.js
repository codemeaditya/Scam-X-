const textarea=document.getElementById('message'), count=document.getElementById('count'), voiceBtn=document.getElementById('voiceBtn'), voiceStatus=document.getElementById('voiceStatus'), analyseBtn=document.getElementById('analyseBtn'), result=document.getElementById('result');
textarea.addEventListener('input',()=>count.textContent=`${textarea.value.length} / 5000`);
// Explainable heuristic: evidence groups, not a trained model or probability.
const rules=[
 {id:'credential',label:'Credential or verification-code request',weight:30,terms:['otp','one time password','verification code','pin number','password','passcode','cvv','card number']},
 {id:'urgency',label:'Urgency or pressure to act quickly',weight:18,terms:['urgent','immediately','right now','within 24 hours','today only','last warning','act now','quickly']},
 {id:'threat',label:'Threat, penalty or account shutdown',weight:22,terms:['will be blocked','will be suspended','account blocked','account suspended','arrest','legal action','fine','penalty']},
 {id:'money',label:'Money or payment request',weight:20,terms:['transfer money','send money','payment','pay now','upi','refund fee','processing fee','deposit','bank account']},
 {id:'prize',label:'Prize or reward bait',weight:16,terms:['won a prize','lottery','winner','reward','free gift','claim your prize','lucky draw']},
 {id:'link',label:'Link, app-install or remote-access prompt',weight:18,terms:['click this link','open this link','install this app','download apk','remote access','screen sharing','anydesk','teamviewer']},
 {id:'authority',label:'Authority or organisation impersonation language',weight:12,terms:['police','customs','court','government officer','income tax','bank officer','official']},
 {id:'secrecy',label:'Secrecy or intimidation language',weight:14,terms:['keep this secret','do not tell','don’t tell','dont tell','blackmail','threat']}
];
function analyse(text){
 const t=text.toLowerCase();const found=rules.map(r=>({...r,matches:r.terms.filter(term=>t.includes(term))})).filter(r=>r.matches.length);
 // Score each signal group once; multiple keywords in one group do not inflate the score.
 let score=Math.min(100,found.reduce((sum,r)=>sum+r.weight,0));
 let level='LOW',color='#6de0d0',summary='Few or no listed warning signals were found. This is not proof the message is safe.';
 if(score>=60){level='HIGH';color='#ff737b';summary='Several different warning-signal groups appear together. Pause and independently verify before acting.'}
 else if(score>=25){level='CAUTION';color='#ffc86b';summary='Warning signals were found. Verify independently before taking action.'}
 else if(score>0){level='WATCH';color='#ffc86b';summary='A possible warning signal was found. Context matters—verify the sender.'}
 const advice=level==='HIGH'?['Pause. Do not send money, OTPs, PINs or passwords.','Do not follow unexpected links or install apps requested by the sender.','Verify the organisation using a contact method you independently find and trust.','If you already shared financial information, contact your bank through its official channel promptly.']:['Do not share OTPs, PINs, passwords or financial details.','Avoid links and attachments from unexpected messages.','Verify claims through a separate, official contact channel.'];
 return {score,level,color,summary,found,advice};
}
function render(data){
 result.classList.remove('hidden');
 const list=data.found.length?data.found.map(x=>`<li><strong>${x.label}</strong><br><span class="muted">Matched phrases: ${x.matches.join(', ')}</span></li>`).join(''):'<li>No included warning-signal groups matched. This does not prove the message is genuine.</li>';
 result.innerHTML=`<div class="risk-head"><span class="risk-dot" style="--risk:${data.color}"></span><div><div class="risk-title">${data.level} · ${data.score}/100 heuristic points</div><div class="score-label">Signal indicator—not a probability or confirmed verdict</div></div></div><p>${data.summary}</p><h3>Why this result?</h3><ul>${list}</ul><h3>Safer next steps</h3><div class="advice">${data.advice.map((s,i)=>`${i+1}. ${s}`).join('<br>')}</div><p class="muted">This prototype uses explainable keyword and phrase rules. It cannot authenticate a sender, caller, website or transaction, and may miss scams or flag legitimate messages.</p>`;
 result.scrollIntoView({behavior:'smooth',block:'start'});
}
analyseBtn.addEventListener('click',()=>{const text=textarea.value.trim();if(!text){textarea.focus();textarea.placeholder='Please describe the suspicious message or call first.';return}render(analyse(text))});
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SpeechRecognition){voiceBtn.disabled=true;voiceStatus.textContent='Voice input is not available in this browser. You can type instead.'}
else{voiceBtn.addEventListener('click',()=>{const recognition=new SpeechRecognition();recognition.lang='hi-IN';recognition.interimResults=true;recognition.continuous=false;voiceBtn.disabled=true;voiceStatus.textContent='Listening… speak clearly.';recognition.onresult=e=>{let transcript='';for(let i=e.resultIndex;i<e.results.length;i++)transcript+=e.results[i][0].transcript;textarea.value=transcript;count.textContent=`${transcript.length} / 5000`;};recognition.onerror=e=>voiceStatus.textContent='Voice input error: '+e.error+'. Try typing.';recognition.onend=()=>{voiceBtn.disabled=false;voiceStatus.textContent='Voice input ended. Review and edit your text before checking.'};try{recognition.start()}catch(err){voiceBtn.disabled=false;voiceStatus.textContent='Could not start microphone. Check browser permissions.'}})}
