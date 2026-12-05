import{i as e,o as t}from"./projects-UgfGc-N-.js";import{r as n}from"./sound-Cm-dSwWD.js";import{a as r}from"./launch-3scG4uK3.js";var i=class extends Error{},a=`recycle`,o=`desktop`,s=/[\\/:*?"<>|]/,c=e=>{let t=e.lastIndexOf(`.`);return t>0?e.slice(t+1).toLowerCase():``},l=0,u=()=>typeof crypto<`u`&&`randomUUID`in crypto?crypto.randomUUID():`n${Date.now().toString(36)}${(l++).toString(36)}${Math.random().toString(36).slice(2,8)}`,d=class{baseNodes;nodes=new Map;onChange=()=>{};now=()=>Date.now();constructor(e){this.baseNodes=e,this.load([])}load(e){this.nodes=new Map(this.baseNodes.map(e=>[e.id,{...e,base:!0}]));for(let t of e)`gone`in t?this.nodes.delete(t.id):this.nodes.set(t.id,t);let t=!0;for(;t;){t=!1;for(let e of this.nodes.values())e.parent&&!this.nodes.has(e.parent)&&(this.nodes.delete(e.id),t=!0)}}get(e){return this.nodes.get(e)}must(e){let t=this.nodes.get(e);if(!t)throw new i(`That item no longer exists.`);return t}children(e){let t=[];for(let n of this.nodes.values())n.parent===e&&t.push(n);return t.sort((e,t)=>e.kind===t.kind?e.name.localeCompare(t.name,void 0,{numeric:!0,sensitivity:`base`}):e.kind===`folder`?-1:1)}chain(e){let t=[],n=this.nodes.get(e);for(;n;)t.unshift(n),n=n.parent?this.nodes.get(n.parent):void 0;return t}pathOf(e){let t=this.chain(e).map(e=>e.name);return t.length===1?t[0].endsWith(`:`)?`${t[0]}\\`:t[0]:t.join(`\\`)}resolve(e){let t=e.replace(/[\\/]+$/,``).split(/[\\/]+/).filter(Boolean);if(!t.length)return null;let n=[...this.nodes.values()].find(e=>e.parent===null&&e.name.toLowerCase()===t[0].toLowerCase());for(let e of t.slice(1)){if(!n)return null;let t=n.id;n=[...this.nodes.values()].find(n=>n.parent===t&&n.name.toLowerCase()===e.toLowerCase())}return n?n.id:null}isInside(e,t){for(let n=this.nodes.get(e);n;n=n.parent?this.nodes.get(n.parent):void 0)if(n.id===t)return!0;return!1}inRecycle(e){return this.isInside(e,a)}find(e,t,n){let r=t.toLowerCase();for(let t of this.nodes.values())if(t.parent===e&&t.id!==n&&t.name.toLowerCase()===r)return t}uniqueName(e,t,n){if(e===`recycle`||!this.find(e,t,n))return t;let r=c(t),i=r?t.slice(0,-(r.length+1)):t;for(let t=2;;t++){let a=`${i} (${t})${r?`.${r}`:``}`;if(!this.find(e,a,n))return a}}checkName(e){let t=e.trim();if(!t)throw new i(`You must type a file name.`);if(s.test(t))throw new i(`A file name cannot contain any of the following characters: \\ / : * ? " < > |`);if(t.length>120)throw new i(`That name is too long.`);if(/^\.+$/.test(t))throw new i(`That name is not allowed.`);return t}writable(e){let t=this.must(e);if(t.kind!==`folder`)throw new i(`${t.name} is not a folder.`);if(t.id===`recycle`)throw new i(`You cannot create items in the Recycle Bin.`);if(this.inRecycle(e))throw new i(`Restore this folder before changing it.`);return t}emit(e,t=[]){this.onChange(e,t)}mkdir(e,t=`New Folder`){this.writable(e);let n={id:u(),parent:e,name:this.uniqueName(e,this.checkName(t)),kind:`folder`,mtime:this.now()};return this.nodes.set(n.id,n),this.emit([n]),n}createFile(e,t,n={}){this.writable(e);let r={id:u(),parent:e,name:this.uniqueName(e,this.checkName(t)),kind:`file`,mtime:this.now(),...n};return this.nodes.set(r.id,r),this.emit([r]),r}write(e,t){let n=this.must(e);if(n.kind!==`file`)throw new i(`${n.name} is a folder.`);if(n.locked)throw new i(`${n.name} is read-only.`);if(this.inRecycle(e))throw new i(`Restore this file before changing it.`);let r={...n,...t,mtime:this.now()};return this.nodes.set(e,r),this.emit([r]),r}rename(e,t){let n=this.must(e);if(n.locked)throw new i(`${n.name} is a system item and cannot be renamed.`);if(this.inRecycle(e))throw new i(`Restore this item before renaming it.`);let r=this.checkName(t);if(r===n.name)return n;if(n.parent&&this.find(n.parent,r,e))throw new i(`Cannot rename ${n.name}: A file with the name you specified already exists. Specify a different file name.`);let a={...n,name:r,mtime:this.now()};return this.nodes.set(e,a),this.emit([a]),a}move(e,t){let n=this.must(e);if(n.parent===t)return n;if(n.locked)throw new i(`${n.name} is a system item and cannot be moved.`);if(t===`recycle`)return this.trash(e);if(this.isInside(t,e))throw new i(`Cannot move ${n.name}: The destination folder is inside the folder being moved.`);this.writable(t);let r={...n,parent:t,name:this.uniqueName(t,n.name,e),deletedFrom:void 0,deletedAt:void 0};return this.nodes.set(e,r),this.emit([r]),r}copy(e,t){let n=this.must(e);if(this.inRecycle(e))throw new i(`Restore this item before copying it.`);if(n.kind===`folder`&&this.isInside(t,e))throw new i(`Cannot copy ${n.name}: The destination folder is inside the source folder.`);this.writable(t);let r=[],a=n.parent===t||this.find(t,n.name)?`Copy of ${n.name}`:n.name,o=this.uniqueName(t,a),s=(e,t,n)=>{let i={id:u(),parent:t,name:n??e.name,kind:e.kind,mtime:this.now(),...e.content===void 0?{}:{content:e.content},...e.blob===void 0?{}:{blob:e.blob},...e.target===void 0?{}:{target:{...e.target}}};if(this.nodes.set(i.id,i),r.push(i),e.kind===`folder`)for(let t of this.children(e.id))s(t,i.id);return i},c=s(n,t,o);return this.emit(r),c}trash(e){let t=this.must(e);if(t.locked)throw new i(`${t.name} is a system item and cannot be deleted.`);if(this.inRecycle(e))return this.purge(e),t;let n={...t,parent:a,deletedFrom:t.parent??`desktop`,deletedAt:this.now()};return this.nodes.set(e,n),this.emit([n]),n}restore(e){let t=this.must(e);if(t.parent!==`recycle`)return t;let n=t.deletedFrom&&this.nodes.has(t.deletedFrom)&&!this.inRecycle(t.deletedFrom)?t.deletedFrom:o;this.nodes.has(n)||(n=[...this.nodes.values()].find(e=>e.parent===null&&e.id!==`recycle`).id);let r={...t,parent:n,name:this.uniqueName(n,t.name,e),deletedFrom:void 0,deletedAt:void 0};return this.nodes.set(e,r),this.emit([r]),r}purge(e){let t=this.must(e);if(t.locked)throw new i(`${t.name} is a system item and cannot be deleted.`);let n=[],r=e=>{for(let t of this.children(e.id))r(t);this.nodes.delete(e.id),n.push(e)};r(t),this.emit([],n)}emptyRecycle(){for(let e of this.children(a))this.purge(e.id)}sizeOf(e){let t=this.nodes.get(e);return t?t.kind===`folder`?this.children(e).reduce((e,t)=>e+this.sizeOf(t.id),0):t.content==null?t.blob?t.blob.size:t.target?1024:0:new Blob([t.content]).size:0}},f=[{id:`track-valley`,name:`Green Valley Breeze.mel`,content:`# Editable WinXP Synth Track — open in Notepad to remix!
title: Green Valley Breeze
artist: Parbs Synth
bpm: 112
wave: triangle
bassWave: sine
lead: E5:1 G5:1 B5:1.5 A5:0.5 | G5:1 E5:1 D5:2 | C5:1 E5:1 G5:1.5 F#5:0.5 | E5:2 D5:2 | E5:1 G5:1 B5:1 D6:1 | C6:1.5 B5:0.5 A5:2 | G5:1 A5:1 B5:1 G5:1 | E5:3 R:1
bass: C3:4 | G2:4 | A2:4 | E2:4 | C3:4 | F2:4 | G2:4 | C3:4
`},{id:`track-arcade`,name:`Arcade Highway.mel`,content:`# Editable WinXP Synth Track — fast retro chiptune groove
title: Arcade Highway
artist: Parbs Arcade
bpm: 146
wave: square
bassWave: sawtooth
lead: C5:0.5 E5:0.5 G5:0.5 C6:0.5 B5:1 G5:1 | A5:0.5 G5:0.5 F5:0.5 E5:0.5 D5:2 | D5:0.5 F5:0.5 A5:0.5 D6:0.5 C6:1 A5:1 | G5:1 A5:1 B5:1 G5:1 | C6:0.5 G5:0.5 E5:0.5 G5:0.5 A5:1 F5:1 | G5:0.5 E5:0.5 C5:0.5 E5:0.5 D5:2 | E5:0.5 F5:0.5 G5:0.5 A5:0.5 B5:1 D6:1 | C6:3 R:1
bass: C3:1 C3:1 G2:1 G2:1 | F2:1 F2:1 G2:1 G2:1 | D3:1 D3:1 A2:1 A2:1 | G2:1 B2:1 D3:1 G2:1 | C3:1 C3:1 F2:1 F2:1 | C3:1 C3:1 G2:1 G2:1 | A2:1 F2:1 G2:1 G2:1 | C3:2 G2:1 C3:1
`},{id:`track-modem`,name:`Midnight Modem.mel`,content:`# Editable WinXP Synth Track — late-night synthwave arpeggio
title: Midnight Modem
artist: 56k Dreams
bpm: 98
wave: sine
bassWave: triangle
lead: A4:0.5 C5:0.5 E5:0.5 A5:0.5 G5:1 E5:1 | F4:0.5 A4:0.5 C5:0.5 F5:0.5 E5:1 C5:1 | D4:0.5 F4:0.5 A4:0.5 D5:0.5 C5:1 A4:1 | E4:0.5 G#4:0.5 B4:0.5 E5:0.5 D5:1 B4:1 | A4:0.5 C5:0.5 E5:0.5 B5:0.5 A5:1 E5:1 | F4:0.5 A4:0.5 C5:0.5 G5:0.5 F5:1 C5:1 | G4:0.5 B4:0.5 D5:0.5 G5:0.5 F5:1 D5:1 | E5:3 R:1
bass: A2:2 A2:2 | F2:2 F2:2 | D2:2 D2:2 | E2:2 E2:2 | A2:2 E2:2 | F2:2 C2:2 | G2:2 G2:2 | A2:4
`},{id:`track-victory`,name:`Pixel Victory.mel`,content:`# Editable WinXP Synth Track — heroic fanfare loop
title: Pixel Victory
artist: Parbs Games
bpm: 132
wave: triangle
bassWave: square
lead: G4:0.5 G4:0.5 G4:0.5 C5:2.5 | D5:0.5 E5:0.5 F5:1 E5:1 D5:1 | E5:1.5 C5:0.5 G4:1 C5:1 | D5:3 R:1 | G4:0.5 G4:0.5 G4:0.5 E5:2.5 | F5:0.5 G5:0.5 A5:1 G5:1 F5:1 | E5:1 D5:1 C5:1 D5:1 | C5:3 R:1
bass: C3:2 G2:2 | F2:2 G2:2 | C3:2 E2:2 | G2:3 G2:1 | C3:2 C3:2 | F2:2 F2:2 | G2:2 G2:2 | C3:3 R:1
`}],p=Date.UTC(2026,10,16,9,0),m=(e,t,n,r=!0)=>({id:e,parent:t,name:n,kind:`folder`,mtime:p,locked:r}),h=(e,t,n,r)=>({id:e,parent:`desktop`,name:`${t}.lnk`,kind:`file`,mtime:p,target:{app:n,args:r}}),g=`Welcome to WinXP!

This is an early-2000s style desktop that runs in your browser.

Things to try:
  - Make folders and text files on the desktop (right-click > New).
  - Drag files between windows, or onto the Recycle Bin.
  - Save notes in Notepad. They stay in this browser, even after you close the tab.
  - Draw something in Paint, save it to My Pictures, then use
    File > Set As Background to put it on your desktop.

  - Look through My Projects, or open Parbs Explorer to play the games.
  - Play Mine Sweep or Parbs Solitaire from the desktop or Start > All Programs > Games.
  - Open Control Panel to switch themes (Classic Blue, Olive Green, Silver),
    wallpapers, and screensavers.
  - Try Command Prompt, Calculator, WinXP Media Player, or Parbs Messenger!
  - Press Ctrl+Shift+Esc (or right-click the taskbar) for Task Manager, or Start > Run.

Have fun,
Parbs
`,_=[m(`c`,null,`C:`),m(`recycle`,null,`Recycle Bin`),m(`dns`,`c`,`Documents and Settings`),m(`guest`,`dns`,`Guest`),m(`desktop`,`guest`,`Desktop`),m(`docs`,`guest`,`My Documents`),m(`pics`,`docs`,`My Pictures`),m(`music`,`docs`,`My Music`),...f.map(e=>({id:e.id,parent:`music`,name:e.name,kind:`file`,mtime:p,content:e.content})),m(`progs`,`c`,`Program Files`),m(`progs-explorer`,`progs`,`Parbs Explorer`),m(`progs-games`,`progs`,`Games`),m(`windows`,`c`,`WINDOWS`),m(`system32`,`windows`,`system32`),{id:`winxp-ini`,parent:`windows`,name:`winxp.ini`,kind:`file`,mtime:p,locked:!0,content:`; WinXP Guest Edition system configuration
[Desktop]
Theme=Classic Blue
NostalgiaLevel=9001

[Sound]
Synth=WebAudio
Samples=0
`},{id:`nostalgia-txt`,parent:`system32`,name:`nostalgia.txt`,kind:`file`,mtime:p,locked:!0,content:`You found C:\\WINDOWS\\system32!

Good news: deleting system32 is disabled here.
Bad news: there is still no Clippy.

Try opening Command Prompt and typing "parbs" or "matrix".
`},{id:`welcome`,parent:`docs`,name:`Welcome.txt`,kind:`file`,mtime:p,content:g},{id:`boot-ini`,parent:`c`,name:`boot.txt`,kind:`file`,mtime:p,locked:!0,content:`[boot loader]
timeout=30
default=parbs

[operating systems]
parbs="WinXP Guest Edition" /fastdetect /nostalgia
`},m(`myprojects`,`c`,`My Projects`),...v(),h(`browser`,`Parbs Explorer`,`browser`),h(`projects`,`My Projects`,`projects`),h(`notepad`,`Notepad`,`notepad`),h(`paint`,`Paint`,`paint`),h(`mines`,`Mine Sweep`,`mines`),h(`solitaire`,`Parbs Solitaire`,`solitaire`)];function v(){let n=[];for(let r of e){let e=`proj-${r.id}`;n.push({id:e,parent:`myprojects`,name:r.name,kind:`folder`,mtime:p}),n.push({id:`${e}-readme`,parent:e,name:`Read Me.txt`,kind:`file`,mtime:p,content:t(r)});let i=(t,n,r)=>({id:`${e}-${t}`,parent:e,name:`${n}.lnk`,kind:`file`,mtime:p,target:{app:`browser`,args:{url:r}}});r.url&&n.push(i(`play`,r.kind===`showcase`?`Open ${r.name}`:`Play ${r.name}`,r.url)),r.download&&n.push(i(`download`,`Download`,r.download)),r.source&&n.push(i(`source`,`Source code`,r.source))}return n}var y=`winxp`,b=`nodes`,x=null;function S(){return x??=new Promise((e,t)=>{let n=indexedDB.open(y,1);n.onupgradeneeded=()=>n.result.createObjectStore(b,{keyPath:`id`}),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error),n.onblocked=()=>t(Error(`IndexedDB blocked`))}),x}function C(e,t){return S().then(n=>new Promise((r,i)=>{let a=n.transaction(b,e);t(a.objectStore(b)),a.oncomplete=()=>r(),a.onerror=()=>i(a.error),a.onabort=()=>i(a.error)}))}async function w(){let e=await S();return new Promise((t,n)=>{let r=e.transaction(b,`readonly`).objectStore(b).getAll();r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error)})}function T(e){return C(`readwrite`,t=>e.forEach(e=>t.put(e)))}function E(e){return C(`readwrite`,t=>e.forEach(e=>t.delete(e)))}function D(){return C(`readwrite`,e=>e.clear())}var O={system:[`Nice try, though.`,`The system folder has had a long day and would like to be left alone.`,`This item is holding the whole computer together. Please do not pull on it.`],readonly:[`Some files are just not in the mood to change.`,`It said no. It meant no.`],notReady:[`Please insert a disk. A frisbee will not work.`,`The drive is thinking about it. It has been thinking since 2003.`,`There is nothing in there but the idea of a disk.`],unknownFile:[`It might be a very shy file.`,`Neither of us has ever met a program that does.`,`Try asking it nicely. It will not help, but it is polite.`],exists:[`Names are like parking spaces: first come, first served.`]};function k(e,t=Math.random){let n=O[e];return n[Math.floor(t()*n.length)%n.length]}function A(e){return/system item/.test(e)?`system`:/read-only/.test(e)?`readonly`:/already exists/.test(e)?`exists`:null}var j=`mycomputer`,M=new d(_),N=n(0),P=n(!1),F=!0,I=n(!0);M.onChange=(e,t)=>{if(N.set(e=>e+1),!F)return;let n=[...e],r=[];for(let e of t)e.base?n.push({id:e.id,gone:!0}):r.push(e.id);let i=[];n.length&&i.push(T(n)),r.length&&i.push(E(r)),Promise.all(i).catch(e=>console.warn(`WinXP: could not save files`,e))};async function L(){try{M.load(await w())}catch(e){F=!1,I.set(!1),console.warn(`WinXP: file storage unavailable; files will not be kept`,e)}P.set(!0),N.set(e=>e+1)}function R(){return N.use(),M}function z(e,t){try{return t()}catch(t){if(t instanceof i){let n=A(t.message);r({title:e,icon:`error`,text:n?`${t.message}\n\n${k(n)}`:t.message});return}throw t}}async function B(){try{await D()}catch{}try{Object.keys(localStorage).filter(e=>e.startsWith(`winxp.`)).forEach(e=>localStorage.removeItem(e))}catch{}location.reload()}export{L as a,z as c,o as d,i as f,N as i,R as l,c as m,M as n,B as o,a as p,P as r,I as s,j as t,k as u};