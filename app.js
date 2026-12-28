document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
const PERSONAL_KEY="pururaj_personal_unlocked";
const DEV_KEY="pururaj_development_unlocked";
function feedback(id,msg,type){const el=document.getElementById(id);if(!el)return;el.textContent=msg;el.className="hint "+(type||"");}
function submitAnswer(inputId,feedbackId,expected,key,destination,successMessage){
 const input=document.getElementById(inputId);if(!input)return;
 const check=()=>{const answer=input.value.trim().toLowerCase().replace(/[^a-z0-9]/g,"");if(answer===expected){localStorage.setItem(key,"yes");feedback(feedbackId,successMessage,"success");setTimeout(()=>location.href=destination,650);}else{feedback(feedbackId,"ACCESS DENIED. Check the clue and try again.","error");input.focus();}};
 document.getElementById(inputId.replace("answer","submit"))?.addEventListener("click",check);
 input.addEventListener("keydown",e=>{if(e.key==="Enter")check();});
}
submitAnswer("personal-answer","personal-feedback","shadow",PERSONAL_KEY,"personal.html","ACCESS GRANTED. Welcome to the Personal section...");
submitAnswer("dev-answer","dev-feedback","puru",DEV_KEY,"development.html","MESSAGE DECODED. Developer access granted...");
/* Lightweight client-side gate: this is an experience, not security. */
const gate=document.body.dataset.gate;
if(gate==="personal"&&!localStorage.getItem(PERSONAL_KEY)){location.replace("personal-puzzle.html");}
if(gate==="development"&&!localStorage.getItem(DEV_KEY)){location.replace("development-puzzle.html");}
