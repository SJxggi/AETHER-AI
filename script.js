/* Set this to your deployed backend URL before publishing. */
const API_BASE_URL = "https://aether-ai-ga7e.onrender.com";

const $ = (id) => document.getElementById(id);
const form = $("chatForm");
const input = $("promptInput");
const messagesEl = $("messages");
const welcome = $("welcome");
const sendBtn = $("sendBtn");
const historyList = $("historyList");
const STORAGE_KEY = "aether-ai-chats-v1";
let chats = loadChats();
let activeChatId = null;
let busy = false;

function loadChats(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []}catch{return []}}
function saveChats(){localStorage.setItem(STORAGE_KEY,JSON.stringify(chats))}
function newId(){return crypto.randomUUID ? crypto.randomUUID() : String(Date.now())}
function currentChat(){return chats.find(c=>c.id===activeChatId)}
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2400)}
function setBusy(value){busy=value;sendBtn.disabled=value;input.disabled=value;sendBtn.querySelector("span:first-child").textContent=value?"Thinking":"Send";$("connectionLabel").textContent=value?"Thinking…":"Ready when you are"}
function escapeText(value){return value.replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
function addMessage(role,text,animate=true){
  const row=document.createElement("div");row.className=`message ${role}`;
  const avatar=document.createElement("div");avatar.className="message-avatar";avatar.textContent=role==="user"?"Y":"A";
  const content=document.createElement("div");content.className="message-content";content.innerHTML=escapeText(text).replace(/\n/g,"<br>");
  row.append(avatar,content);messagesEl.append(row);
  if(animate)row.scrollIntoView({behavior:"smooth",block:"end"});
  return row;
}
function renderChat(){
  messagesEl.innerHTML="";
  const chat=currentChat();
  welcome.hidden=!!(chat && chat.messages.length);
  $("topbarTitle").textContent=chat?.title || "New conversation";
  if(chat)chat.messages.forEach(m=>addMessage(m.role,m.content,false));
  renderHistory();
}
function renderHistory(){
  historyList.innerHTML="";
  if(!chats.length){historyList.innerHTML='<p class="empty-history">Your conversations will appear here.</p>';return}
  chats.slice().reverse().forEach(chat=>{
    const button=document.createElement("button");button.className="history-entry";button.textContent=chat.title;
    button.title=chat.title;button.addEventListener("click",()=>{activeChatId=chat.id;renderChat();if(innerWidth<=760)$("sidebar").classList.remove("open")});
    historyList.append(button);
  });
}
function startNewChat(){
  activeChatId=null;messagesEl.innerHTML="";welcome.hidden=false;$("topbarTitle").textContent="New conversation";renderHistory();input.focus();
}
function showTyping(){
  const row=document.createElement("div");row.className="message assistant";row.id="typingRow";
  row.innerHTML='<div class="message-avatar">A</div><div class="typing"><i></i><i></i><i></i></div>';
  messagesEl.append(row);row.scrollIntoView({behavior:"smooth",block:"end"});
}
async function sendMessage(text){
  if(busy || !text.trim())return;
  const clean=text.trim();
  if(!activeChatId){const chat={id:newId(),title:clean.slice(0,38)+(clean.length>38?"…":""),messages:[]};chats.push(chat);activeChatId=chat.id}
  const chat=currentChat();
  chat.messages.push({role:"user",content:clean});
  welcome.hidden=true;addMessage("user",clean);input.value="";input.style.height="auto";renderHistory();saveChats();setBusy(true);showTyping();
  try{
    const response=await fetch(`${API_BASE_URL}/api/chat`,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({messages:chat.messages.slice(-16)})
    });
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error || `Request failed (${response.status})`);
    if(!data.reply)throw new Error("The AI returned an empty response. Please try again.");
    chat.messages.push({role:"assistant",content:data.reply});saveChats();
    $("typingRow")?.remove();addMessage("assistant",data.reply);renderHistory();
  }catch(error){
    $("typingRow")?.remove();
    addMessage("assistant",`I couldn't reach the AI service. ${error.message}\n\nCheck that the backend is running and API_BASE_URL points to it.`);
    toast("Connection issue");
  }finally{setBusy(false);input.focus()}
}
form.addEventListener("submit",event=>{event.preventDefault();sendMessage(input.value)});
input.addEventListener("input",()=>{input.style.height="auto";input.style.height=Math.min(input.scrollHeight,150)+"px"});
input.addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.shiftKey){event.preventDefault();form.requestSubmit()}});
document.querySelectorAll(".suggestion").forEach(button=>button.addEventListener("click",()=>sendMessage(button.dataset.prompt)));
$("newChatBtn").addEventListener("click",startNewChat);
$("clearHistoryBtn").addEventListener("click",()=>{if(!chats.length)return;if(confirm("Delete all saved conversations from this browser?")){chats=[];saveChats();startNewChat();toast("Conversation history cleared")}});
function toggleTheme(){document.body.classList.toggle("dark");const dark=document.body.classList.contains("dark");localStorage.setItem("aether-theme",dark?"dark":"light");$("themeIcon").textContent=dark?"☀":"☾"}
$("themeBtn").addEventListener("click",toggleTheme);$("topThemeBtn").addEventListener("click",toggleTheme);
$("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("chatNav").addEventListener("click",startNewChat);
$("historyNav").addEventListener("click",()=>{historyList.scrollIntoView({behavior:"smooth",block:"center"});$("sidebar").classList.add("open")});
if(localStorage.getItem("aether-theme")==="dark"){document.body.classList.add("dark");$("themeIcon").textContent="☀"}
renderChat();
