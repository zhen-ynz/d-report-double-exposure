const mediaFiles = {"E-001": "e001-drinks.jpeg", "E-003": "e003-jacket.jpeg", "E-009": "e009-gallery.png", "E-010": "e010-old-photo.jpeg", "E-011": "e011-schedule.jpeg"};
function mediaPreview(id){ if(id==='E-012') return `<video class="archive-media" controls playsinline preload="metadata" src="assets/videos/e012-final-video.mp4"></video><a class="media-link" href="assets/videos/e012-final-video.mp4">直接打开视频</a>`; const file=mediaFiles[id]; return file ? `<img class="archive-media" src="assets/photos/${file}" alt="剧情证据 ${id}" loading="lazy">` : `<div class="meta">TEXT RECORD / 文字档案</div>`; }
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const state = {reviewed:JSON.parse(localStorage.getItem('de_reviewed')||'[]'), opened:JSON.parse(localStorage.getItem('de_opened')||'[]'), phone:'hanjin', phoneTab:'lock', clue:false, choice:''};
const evidence = [
 ['E-001','Two Drinks','两杯饮料','一张拍摄于深夜的桌面照片。杯壁上的水珠已经干了一半，照片边缘出现了两只不同的袖口。','23:16 · BACKSTAGE CAFE','初始线索'],
 ['E-002','Unread Message','未读消息','角色 C的聊天列表里留着一条未读消息。发送者没有备注姓名，预览内容只有：“你还没回去？”','23:21 · MESSAGE CACHE','待交叉验证'],
 ['E-003','Borrowed Jacket','外套','练习室门口的照片里出现一件深色外套。袖口有一处不明显的缝线，与另一份照片中的衣物细节一致。','22:48 · PHOTO ARCHIVE','物品关联'],
 ['E-004','Private Note','私人备忘录','角色 A的备忘录只有一行： “如果他先问起，就说我只是顺路。”创建时间与那晚的行程重合。','23:03 · DSHN / NOTES','私人记录'],
 ['E-005','Voice Memo 03','语音备忘录','角色 B的一段语音没有标题。转写片段：“我知道你也在等。只是这次，我不想先走。”','23:31 · KYM / AUDIO','音频转写'],
 ['E-006','Shared Calendar','共同日历','日历上有一个没有地点的事件，参与者栏被清空，只剩下同一个时间：23:40。','23:40 · CALENDAR SYNC','时间线线索'],
 ['E-007','Group Chat','三人群聊','群聊里三个人都在线。对话看起来像普通玩笑，但其中两句回复并没有接上同一个话题。','00:02 · GROUP ARCHIVE','关系线索'],
 ['E-008','Deleted Message','已删除消息','角色 C的备份中恢复出半句文字：“你们两个不要再……”后半段无法读取。','00:17 · RECOVERED CACHE','损坏文件'],
 ['E-009','Saved Album','收藏相册','角色 B的收藏夹里有一张没有公开发布的照片。画面只拍到两个人的影子，第三个影子落在画面之外。','ARCHIVE / PRIVATE','视觉线索'],
 ['E-010','Old Photograph','旧照片','一张更早的后台合照被单独保存。照片背面写着：“不要把那天忘了。”','ARCHIVE / 04 MONTHS AGO','历史线索'],
 ['E-011','Schedule Log','行程记录','三份行程表在23:00之后出现了相同的空白区间。没有任何一份记录能独立解释这段时间。','SCHEDULE / MERGED','交叉证据'],
 ['E-012','Last Frame','最后一帧','一段损坏的视频只留下最后几秒：走廊灯光、三个人影，以及回头的动作。无法确认镜头外还有谁。','VIDEO / CORRUPTED','最终线索']
];
const subjects = [
 {id:'dohun',name:'角色 A',role:'SUBJECT A · THE OBSERVER',desc:'习惯把情绪藏在简短的句子里。记录细致，却总在关键处留下空白。'},
 {id:'kyungmin',name:'角色 B',role:'SUBJECT B · THE INITIATOR',desc:'表达直接，留下的语音和即时记录比文字更多。他似乎并不介意别人知道自己在场。'},
 {id:'hanjin',name:'角色 C',role:'SUBJECT C · THE CENTER',desc:'保存了最多的碎片，也删除了最多的内容。每一份资料都像经过挑选。'}
];
function save(){localStorage.setItem('de_reviewed',JSON.stringify(state.reviewed));localStorage.setItem('de_opened',JSON.stringify(state.opened))}
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1900)}
function openWindow(title,html){$('#window-title').textContent=title.toUpperCase();$('#window-content').innerHTML=html;$('#window-layer').classList.add('open');$('#window-content').scrollTop=0}
function closeWindow(){$('#window-layer').classList.remove('open')}
function mark(id){if(!state.reviewed.includes(id)){state.reviewed.push(id);save()} }
function fileRows(items){return items.map((e,i)=>`<button class="file-row" data-evidence="${e[0]}"><span class="file-symbol">▤</span><span><b>${e[0]} · ${e[2]}</b><small>${e[1]} / ${e[4]}</small></span><em>${state.reviewed.includes(e[0])?'REVIEWED':'OPEN'}</em></button>`).join('')}
function evidenceDetail(id){const e=evidence.find(x=>x[0]===id);if(!e)return;mark(id);openWindow(e[0],`<div class="section-tag">EVIDENCE FILE / ${e[0]}</div><h3>${e[2]}</h3><p class="subline">${e[1]} · ${e[4]}</p><div class="evidence-card"><div class="meta">ARCHIVE PREVIEW / FICTIONAL</div>${mediaPreview(id)}<span class="tag">${e[5]}</span><p>${e[3]}</p></div><div class="meta">FILE STATUS · ${state.reviewed.includes(id)?'REVIEWED':'NEW'}</div><button class="action-btn" data-action="crossref">MARK AS CROSS-REFERENCED</button><button class="secondary-btn" data-open="evidence">BACK TO EVIDENCE</button>`)}
function openPanel(key){
 const titles={evidence:'Evidence Folder',subjects:'Subject Profiles',timeline:'Timeline',mail:'Anonymous Mail',devices:'Personal Devices',report:'Final Report'};
 if(key==='evidence')openWindow(titles[key],`<div class="section-tag">CASE ARCHIVE / 12 FILES</div><h3>Evidence</h3><p class="subline">点击文件查看内容。已查看的证据会保存在本机浏览器中。</p><div class="progress-track"><div class="progress-fill" style="width:${state.reviewed.length/evidence.length*100}%"></div></div><p class="meta">${state.reviewed.length} / 12 FILES REVIEWED</p><div class="file-list">${fileRows(evidence)}</div>`);
 if(key==='subjects')openWindow(titles[key],`<div class="section-tag">PERSONS OF INTEREST / FICTIONAL PROFILES</div><h3>Subjects</h3><p class="subline">三份个人档案。角色描述均为虚构同人设定。</p><div class="subject-grid">${subjects.map(s=>`<div class="subject"><div class="subject-initial">${s.name[0]}</div><div><h4>${s.name}</h4><p class="meta">${s.role}</p><p>${s.desc}</p></div></div>`).join('')}</div><div class="evidence-card"><h4>Relationship Overview</h4><p>角色 A ↔ 角色 C：克制与试探</p><p>角色 B ↔ 角色 C：直接与拉扯</p><p>角色 A ↔ 角色 B：彼此知情的竞争关系</p><p class="meta">THE NATURE OF THIS RELATIONSHIP REMAINS UNCONFIRMED.</p></div>`);
 if(key==='timeline')openWindow(titles[key],`<div class="section-tag">MERGED RECORDS / LOCAL TIME</div><h3>Timeline</h3><p class="subline">根据目前收集到的文件整理。时间顺序不代表事件因果。</p><div class="timeline">${[['22:48','练习室门口','外套出现在画面边缘。','E-003'],['23:03','私人备忘录','角色 A留下了一句没有解释的备注。','E-004'],['23:16','后台咖啡店','两杯饮料出现在同一张照片里。','E-001'],['23:21','未读消息','角色 C没有打开这条消息。','E-002'],['23:31','语音备忘录','角色 B留下了一段语音。','E-005'],['23:40','日历空白区间','三份记录同时出现空白。','E-006'],['00:02','三人群聊','三个人同时在线。','E-007'],['00:17','已删除消息','恢复内容不完整。','E-008']].map(x=>`<div class="time-item"><b>${x[0]} / ${x[3]}</b><h4>${x[1]}</h4><p>${x[2]}</p></div>`).join('')}</div>`);
 if(key==='mail')openWindow(titles[key],`<div class="section-tag">INBOX / ENCRYPTED</div><h3>1 New Message</h3><p class="subline">FROM: UNKNOWN · RECEIVED: 00:41</p><div class="mail-card"><div class="meta">SUBJECT: YOU ARE LOOKING AT THREE PEOPLE</div><p>调查员：</p><p>如果你已经打开了这封邮件，说明你至少找到了第一张照片。</p><p>不要只看他们单独留下的东西。把三份记录放在一起。尤其注意23:40之后发生的事。</p><p>你看到的是三个人，不是两个人。</p><p>还有一件事——不要急着替他们做决定。</p><p class="meta">ATTACHMENTS: 03 FILES / 1 DAMAGED VIDEO</p></div><button class="action-btn" data-open="evidence">OPEN ATTACHMENTS</button>`);
 if(key==='devices')openDevices();
 if(key==='report')openReport();
}
const phoneApps=[['messages','💬','信息'],['gallery','🌄','照片'],['notes','📝','备忘录'],['calendar','📅','日历'],['files','📁','文件'],['recent','🗑️','最近删除']];
function openDevices(){const who=state.phone, tab=state.phoneTab, name=({hanjin:'C',dohun:'A',kyungmin:'B'})[who];const locked=tab==='lock',home=tab==='home';let body='';if(locked){body=`<div class="ios-lock"><small>BACKUP DEVICE · SUBJECT ${name}</small><div class="ios-clock">23:48</div><p>12月7日 · 星期一</p><button class="ios-notice" data-phone-tab="messages">💬 信息 <small>现在</small><br>有一条保留的消息记录</button><button class="ios-unlock" data-phone-tab="home">向上轻触解锁 ↑</button></div>`}else if(home){body=`<div class="ios-home"><div class="ios-widget"><small>12月7日 · 星期一</small><strong>23:40</strong><span>无标题事件</span></div><div class="ios-grid">${phoneApps.map(([id,icon,label])=>`<button data-phone-tab="${id}"><span>${icon}</span>${label}</button>`).join('')}</div><div class="ios-dock">${phoneApps.slice(0,4).map(([id,icon,label])=>`<button aria-label="${label}" data-phone-tab="${id}">${icon}</button>`).join('')}</div></div>`}else{let content=tab==='files'?`<div class="phone-item"><b>本机归档</b><p>共享行程记录</p>${mediaPreview('E-011')}</div><div class="phone-item"><b>最终视频 · E-012</b>${mediaPreview('E-012')}</div>`:tab==='recent'?`<div class="phone-item"><b>最近删除 · 缓存片段</b><p>${who==='hanjin'?'你们两个不要再……':'此设备没有可恢复的删除消息。'}</p>${who==='hanjin'?'<button class="action-btn" data-evidence="E-008">查看 E-008</button>':''}</div>`:phoneContent();body=`<div class="ios-app"><header><button data-phone-tab="home">‹ 主屏幕</button><b>${phoneApps.find(x=>x[0]===tab)?.[2]||''}</b></header><div class="ios-scroll">${content}</div></div>`}openWindow('Personal Devices',`<div class="section-tag">FICTIONAL DEVICE BACKUPS / 3 USERS</div><div class="phone-tabs">${[['hanjin','角色 C'],['dohun','角色 A'],['kyungmin','角色 B']].map(([id,n])=>`<button class="${who===id?'active':''}" data-phone="${id}">${n}</button>`).join('')}</div><div class="ios-device theme-${name}"><div class="ios-status"><span>23:48</span><span class="ios-island"></span><span>▮▮▮  ▰</span></div>${body}<div class="ios-bottom"><button data-phone-tab="lock" aria-label="锁屏">🔒</button><button class="ios-indicator" data-phone-tab="home" aria-label="返回主屏幕"></button></div></div><p class="meta">虚构同人设备模拟 · 非真实私人记录</p>`)}
function phoneContent(){
 const who=state.phone,tab=state.phoneTab;
 const data={
 hanjin:{messages:`<div class="chat-name">Subject A</div><div class="chat-bubble">到宿舍了吗？</div><div class="chat-bubble me">快了。</div><div class="chat-name">Subject B</div><div class="chat-bubble">你把外套拿走了？</div><div class="chat-bubble me">明天还你。</div><div class="chat-bubble">我不是在问外套。</div><div class="meta">E-002 / E-007 · MESSAGE CACHE</div>`,gallery:`<div class="phone-item"><b>IMG_2316.jpg</b>${mediaPreview('E-001')}<p>两杯饮料。画面外还有一只手。</p></div><div class="phone-item"><b>IMG_0017_deleted.jpg</b><p>损坏缩略图：只剩走廊灯光。</p></div>`,notes:`<div class="phone-item"><b>未命名备忘录</b><p>他们都知道。只是没人愿意先把话说清楚。</p></div><div class="lock-card"><div class="lock">▣</div><b>RECOVERED NOTE</b><p>输入线索密码以恢复删除内容。<br>提示：三份记录同时空白的时间。</p><input class="text-input" id="unlock-code" placeholder="HH:MM"><button class="action-btn" data-action="unlock-note">UNLOCK NOTE</button></div>`,calendar:`<div class="phone-item"><b>23:40 · 无标题事件</b><p>地点：未填写<br>参与者：已清空<br>备注：不要迟到。</p></div>`},
 dohun:{messages:`<div class="chat-name">Subject C</div><div class="chat-bubble">今天不用等我。</div><div class="chat-bubble me">我没有在等。</div><div class="chat-bubble">好。</div><div class="meta">PRIVATE CHAT / EXCERPT</div>`,gallery:`<div class="phone-item"><b>IMG_0402.jpg</b>${mediaPreview('E-010')}<p>较早的后台合照。照片中两人站得很近。</p></div><div class="phone-item"><b>IMG_2316_crop.jpg</b><p>同一张饮料照片的裁切版本。</p></div>`,notes:`<div class="phone-item"><b>23:03 / 未命名</b><p>如果他先问起，就说我只是顺路。</p></div><div class="phone-item"><b>草稿</b><p>我知道他也在。问题是，他是不是也知道我知道。</p></div>`,calendar:`<div class="phone-item"><b>23:00 · 行程空白</b><p>原定返程时间被手动删除。</p></div><div class="phone-item"><b>23:40 · 提醒</b><p>不要先离开。</p></div>`},
 kyungmin:{messages:`<div class="chat-name">Subject C</div><div class="chat-bubble me">你在哪？</div><div class="chat-bubble">快到了。</div><div class="chat-bubble me">他也在？</div><div class="chat-bubble">你不是知道吗。</div><div class="meta">PRIVATE CHAT / EXCERPT</div>`,gallery:`<div class="phone-item"><b>FAVORITES / 09</b>${mediaPreview('E-009')}<p>一张未公开照片：墙面上出现三个方向不同的影子。</p></div><div class="phone-item"><b>IMG_2331.m4a</b><p>语音备忘录：我不想先走。</p></div>`,notes:`<div class="phone-item"><b>语音转写 / 23:31</b><p>我知道你也在等。只是这次，我不想先走。</p></div><div class="lock-card"><div class="lock">▣</div><b>ARCHIVED VOICE</b><p>输入群聊里三个人同时在线的时间。</p><input class="text-input" id="unlock-code" placeholder="HH:MM"><button class="action-btn" data-action="unlock-voice">RESTORE AUDIO</button></div>`,calendar:`<div class="phone-item"><b>23:40 · 无标题事件</b><p>提醒：这次不要装作偶遇。</p></div>`}
 };
 return data[who][tab];
}
function openReport(){const count=state.reviewed.length;openWindow('Final Report',`<div class="section-tag">CASE DE-1207 / FINAL SUBMISSION</div><h3>Who was waiting for whom?</h3><p class="subline">你已经查看 ${count} / 12 份证据。报告不会给出唯一正确答案。</p><div class="evidence-card"><div class="meta">INVESTIGATOR'S INTERPRETATION</div><p>三个人都知道彼此的存在，但他们留下的记录并没有给出同一个答案。</p><div class="choice-list">${[['a','角色 A一直在等角色 C。'],['b','角色 B并不打算把主动权交出去。'],['c','角色 C知道两个人都在等，却没有选择其中任何一个。'],['d','他们都在等待，只是等待的东西并不相同。']].map(([v,t])=>`<button class="choice ${state.choice===v?'selected':''}" data-choice="${v}">${t}</button>`).join('')}</div><button class="action-btn" data-action="submit-report">SUBMIT MY INTERPRETATION</button></div><div class="mail-card"><div class="meta">CASE STATUS</div><h3 style="font-size:18px">INCONCLUSIVE</h3><p>Three people were involved. We found the messages. We found the photographs. We found the dates. But we never found an answer to the question that mattered most.</p><p><b>WHO WAS WAITING FOR WHOM?</b></p><p class="meta">CASE REMAINS OPEN.</p></div><button class="secondary-btn" data-action="reset">RESET LOCAL PROGRESS</button>`)}
document.addEventListener('click',e=>{
 const action=e.target.closest('[data-action]')?.dataset.action;
 const open=e.target.closest('[data-open]')?.dataset.open;
 const ev=e.target.closest('[data-evidence]')?.dataset.evidence;
 const ph=e.target.closest('[data-phone]')?.dataset.phone;
 const tab=e.target.closest('[data-phone-tab]')?.dataset.phoneTab;
 const choice=e.target.closest('[data-choice]')?.dataset.choice;
 if(action==='enter'){$('#home-screen').classList.remove('active');$('#desktop-screen').classList.add('active');window.scrollTo(0,0)}
 if(action==='home'){$('#desktop-screen').classList.remove('active');$('#home-screen').classList.add('active');closeWindow();window.scrollTo(0,0)}
 if(open)openPanel(open);
 if(ev)evidenceDetail(ev);
 if(ph){state.phone=ph;state.phoneTab='lock';openDevices()}
 if(tab){state.phoneTab=tab;openDevices()}
 if(choice){state.choice=choice;openReport()}
 if(action==='crossref'){toast('已标记：CROSS-REFERENCED');}
 if(action==='unlock-note'||action==='unlock-voice'){const val=$('#unlock-code')?.value.trim();if(val==='23:40'){state.clue=true;toast('ACCESS GRANTED · FILE RESTORED');openWindow('Recovered File',`<div class="section-tag">RESTORED DATA / SUCCESS</div><h3>Recovered fragment</h3><div class="evidence-card"><p>“我不想让你们任何一个人觉得，自己只是顺路。”</p><p class="meta">FRAGMENT RESTORED · 23:40</p></div><button class="action-btn" data-open="evidence">RETURN TO EVIDENCE</button>`)}else toast('ACCESS DENIED · CHECK THE TIMESTAMP')}
 if(action==='submit-report'){if(!state.choice){toast('请先选择你的判断');return}toast('REPORT SUBMITTED · CASE REMAINS OPEN');}
 if(action==='reset'){if(confirm('确定清除本机保存的调查进度吗？')){state.reviewed=[];state.opened=[];state.choice='';save();desk.unlocked=false;desk.restored=false;desk.read=false;desk.events=[];deskSave();openReport();toast('LOCAL PROGRESS RESET')}}
});
$('#window-close').addEventListener('click',closeWindow);$('#window-back').addEventListener('click',closeWindow);
$('#window-layer').addEventListener('click',e=>{if(e.target.id==='window-layer')closeWindow()});

/* V1.3: local fictional desktop */
const desk = JSON.parse(localStorage.getItem('de_desktop13') || '{"unlocked":false,"restored":false,"read":false,"events":[]}');
function deskSave(){localStorage.setItem('de_desktop13',JSON.stringify(desk))}
function deskLog(label){desk.events.unshift(label);desk.events=desk.events.slice(0,30);deskSave()}
const winRow=(icon,title,sub,attrs)=>`<button class="win-row" ${attrs}><span class="win-symbol">${icon}</span><span><b>${title}</b><small>${sub}</small></span><span>›</span></button>`;
const winHead=(path)=>`<div class="win-path">⌂ &nbsp; ${path}</div><div class="win-tools"><button data-open="explorer">↑ 文件资源管理器</button><button data-open="start">⊞ 开始</button></div>`;
const originalPanel=openPanel;
openPanel=function(key){
 if(!['start','explorer','archive','hidden','mail','inbox','sent','drafts','junk','message','vault','trash','logs'].includes(key)){originalPanel(key);return}
 if(key!=='logs')deskLog('OPEN / '+key.toUpperCase());
 let title='',body='';
 if(key==='start'){title='Start';body=winHead('Start')+['explorer','mail','vault','trash','logs','devices','report'].map((k,i)=>winRow(['📁','✉','🔒','🗑','▤','▯','▤'][i],['文件资源管理器','私人邮箱','加密文件夹','回收站','系统访问日志','设备备份','最终报告'][i],'D-REPORT',`data-open="${k}"`)).join('')}
 if(key==='explorer'){title='File Explorer';body=winHead('This PC / Case DE-1207')+winRow('📁','Evidence','12 个证据文件','data-open="archive"')+winRow('📁','Subjects','人物档案','data-open="subjects"')+winRow('📁','Timeline','时间线','data-open="timeline"')+winRow('🔒','Encrypted','受保护的剧情文件','data-open="vault"')+winRow('▯','Devices','三部手机备份','data-open="devices"')+'<button class="secondary-btn" data-open="hidden">显示隐藏文件</button>'}
 if(key==='archive'){title='Evidence / Explorer';body=winHead('This PC / Evidence')+fileRows(evidence)}
 if(key==='hidden'){title='Hidden Files';body=winHead('This PC / Hidden')+winRow('▤','.sync-log.txt','隐藏文件 · 23:40','data-open="logs"')+winRow('🗑','deleted-cache','已删除缓存','data-open="trash"')}
 if(['mail','inbox','sent','drafts','junk'].includes(key)){title='Private Mail';body='<div class="win-tools">'+[['inbox','收件箱'],['sent','已发送'],['drafts','草稿箱'],['junk','垃圾邮件']].map(([k,t])=>`<button data-open="${k}">${t}</button>`).join('')+'</div>';body+=key==='mail'||key==='inbox'?winRow('✉','UNKNOWN · You are looking at three people',desk.read?'已读 · 00:41':'未读 · 00:41','data-open="message"'):key==='drafts'?'<div class="mail-card">未发送草稿：请核对 23:40 的共同日历。<button class="secondary-btn" data-evidence="E-006">查看日历证据</button></div>':'<p class="subline">此文件夹为空。</p>'}
 if(key==='message'){desk.read=true;deskSave();originalPanel('mail');$('#window-content').insertAdjacentHTML('afterbegin','<button class="secondary-btn" data-open="inbox">‹ 返回收件箱</button>');return}
 if(key==='vault'){title='Encrypted Folder';body=winHead('This PC / Encrypted')+(desk.unlocked?'<div class="mail-card"><b>ACCESS GRANTED</b><p>三份日历在同一分钟出现空白。时间一致不代表结论一致。</p><button class="action-btn" data-evidence="E-006">打开共同日历</button><button class="secondary-btn" data-evidence="E-012">打开最终视频</button></div>':'<div class="mail-card"><h3>输入访问密码</h3><p>提示：角色手机日历中没有标题的事件时间。</p><input id="desk-password" class="win-input" placeholder="HH:MM" autocomplete="off"><button class="action-btn" data-win="unlock">解锁文件夹</button></div>')}
 if(key==='trash'){title='Recycle Bin';body=winHead('Recycle Bin')+(desk.restored?'<p>缓存已恢复。</p>'+winRow('▤','recovered-message.txt','已恢复 · E-008','data-evidence="E-008"'):'<div class="mail-card"><b>deleted-message.cache</b><p>删除时间：00:17 · 虚构剧情缓存</p><button class="action-btn" data-win="restore">恢复文件</button></div>')}
 if(key==='logs'){title='Event Viewer';body=winHead('System / Event Viewer')+'<div class="win-log"><p>23:40 / SYNC INTERRUPTED</p><p>00:17 / CACHE DELETED</p><p>00:41 / MAIL RECEIVED</p><hr><small>本次调查操作（仅保存在本机）</small>'+desk.events.map(x=>`<p>${x}</p>`).join('')+'</div>'}
 openWindow(title,body)
};
document.addEventListener('click',e=>{
 const a=e.target.closest('[data-win]')?.dataset.win;
 if(a==='unlock'){if(document.querySelector('#desk-password')?.value.trim()==='23:40'){desk.unlocked=true;deskLog('VAULT / UNLOCKED');openPanel('vault')}else toast('密码错误，请核对手机日历')}
 if(a==='restore'){desk.restored=true;deskLog('CACHE / RESTORED');openPanel('trash')}

});
