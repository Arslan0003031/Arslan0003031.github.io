const $=id=>document.getElementById(id);
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function copyBtn(t){return `<button class="ghost" onclick="navigator.clipboard.writeText(document.getElementById('${t}').innerText);this.textContent='Copied ✓'">Copy result</button>`}
let CAT='All';const CATS=['All','PDF','Image','Video','Audio','Text','Calculators','Developer','QR','SEO','Business'];
if(document.getElementById('cats'))$('cats').innerHTML=CATS.map(c=>`<button type="button" aria-pressed="${c=='All'}" class="chip${c=='All'?' on':''}" onclick="CAT='${c}';document.querySelectorAll('.chip').forEach(x=>(x.classList.toggle('on',x.textContent=='${c}'),x.setAttribute('aria-pressed',x.textContent=='${c}')));renderGrid()">${c}</button>`).join('');
const TOOLS=[];
function tool(id,name,cat,desc,render){TOOLS.push({id,name,cat,desc,render})}
function textTool(id,name,cat,desc,fn,ph){tool(id,name,cat,desc,el=>{el.innerHTML=`<textarea id="in" placeholder="${ph||'Type or paste here...'}"></textarea><button class="act" id="go">Run</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{try{el.querySelector('#out').textContent=fn(el.querySelector('#in').value)}catch(e){el.querySelector('#out').textContent='Error: '+e.message}}})}
/* TEXT */
textTool('word-counter','Word Counter','Text','Count words, characters, sentences and reading time.',s=>{const w=(s.match(/\S+/g)||[]).length;return `Words: ${w}\nCharacters: ${s.length}\nCharacters (no spaces): ${s.replace(/\s/g,'').length}\nSentences: ${(s.match(/[.!?]+/g)||[]).length}\nLines: ${s?s.split('\n').length:0}\nReading time: ${Math.max(1,Math.round(w/200))} min`});
textTool('case-converter','Case Converter','Text','UPPERCASE, lowercase, Title Case and Sentence case.',s=>`UPPERCASE:\n${s.toUpperCase()}\n\nlowercase:\n${s.toLowerCase()}\n\nTitle Case:\n${s.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())}\n\nSentence case:\n${s.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g,c=>c.toUpperCase())}`);
textTool('remove-duplicates','Remove Duplicate Lines','Text','Clean lists by removing repeated lines.',s=>[...new Set(s.split('\n').map(x=>x.trim()).filter(Boolean))].join('\n'));
textTool('sort-lines','Sort Lines A–Z','Text','Sort any list alphabetically or reverse it.',s=>s.split('\n').filter(x=>x.trim()).sort((a,b)=>a.localeCompare(b)).join('\n'));
textTool('slug-generator','URL Slug Generator','Text','Turn any title into a clean SEO URL slug.',s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
textTool('lorem','Lorem Ipsum Generator','Text','Placeholder text — type number of paragraphs.',s=>{const n=Math.min(20,parseInt(s)||3),w='lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam'.split(' ');return Array.from({length:n},()=>Array.from({length:60},()=>w[Math.floor(Math.random()*w.length)]).join(' ')+'.').join('\n\n')},'Number of paragraphs, e.g. 3');
tool('password','Strong Password Generator','Text','Random secure passwords, generated on your device.',el=>{el.innerHTML=`<div class="row"><input id="len" type="number" value="16" min="6" max="64"><input id="num" type="number" value="5" min="1" max="50"></div><button class="act" id="go">Generate</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const L=+el.querySelector('#len').value,N=+el.querySelector('#num').value,ch='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*';el.querySelector('#out').textContent=Array.from({length:N},()=>Array.from(crypto.getRandomValues(new Uint32Array(L)),v=>ch[v%ch.length]).join('')).join('\n')}});
/* DEVELOPER */
textTool('json','JSON Formatter','Developer','Format, validate and minify JSON.',s=>JSON.stringify(JSON.parse(s),null,2),'Paste JSON here...');
textTool('base64','Base64 Encode / Decode','Developer','Encode text to Base64 and decode it back.',s=>{try{return 'Encoded:\n'+btoa(unescape(encodeURIComponent(s)))+'\n\nDecoded (if input was Base64):\n'+decodeURIComponent(escape(atob(s.trim())))}catch(e){return 'Encoded:\n'+btoa(unescape(encodeURIComponent(s)))}});
textTool('url-encode','URL Encoder / Decoder','Developer','Encode and decode URLs safely.',s=>'Encoded:\n'+encodeURIComponent(s)+'\n\nDecoded:\n'+(()=>{try{return decodeURIComponent(s)}catch(e){return '(not valid encoded text)'}})());
tool('hash','SHA-256 Hash Generator','Developer','Hash any text with SHA-256, locally.',el=>{el.innerHTML=`<textarea id="in" placeholder="Text to hash..."></textarea><button class="act" id="go">Hash</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=async()=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(el.querySelector('#in').value));el.querySelector('#out').textContent=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}});
tool('uuid','UUID Generator','Developer','Generate random UUID v4 values.',el=>{el.innerHTML=`<input id="num" type="number" value="5" min="1" max="100"><button class="act" id="go">Generate</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>el.querySelector('#out').textContent=Array.from({length:+el.querySelector('#num').value},()=>crypto.randomUUID()).join('\n')});
tool('color','Color Converter','Developer','HEX, RGB and HSL conversion with preview.',el=>{el.innerHTML=`<input id="in" type="color" value="#0284c7" style="height:56px"><div class="out" id="out"></div>`;
const f=()=>{const h=el.querySelector('#in').value,r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16);el.querySelector('#out').textContent=`HEX: ${h}\nRGB: rgb(${r}, ${g}, ${b})`};el.querySelector('#in').oninput=f;f()});
/* CALCULATORS */
tool('age','Age Calculator','Calculators','Exact age in years, months and days.',el=>{el.innerHTML=`<label>Date of birth</label><input id="in" type="date"><button class="act" id="go">Calculate</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const d=new Date(el.querySelector('#in').value),n=new Date();let y=n.getFullYear()-d.getFullYear(),m=n.getMonth()-d.getMonth(),dd=n.getDate()-d.getDate();if(dd<0){m--;dd+=30}if(m<0){y--;m+=12}el.querySelector('#out').textContent=`Age: ${y} years, ${m} months, ${dd} days\nTotal days lived: ${Math.floor((n-d)/864e5).toLocaleString()}`}});
tool('percent','Percentage Calculator','Calculators','Percent of a number, increase and decrease.',el=>{el.innerHTML=`<div class="row"><input id="a" type="number" placeholder="Value (e.g. 200)"><input id="b" type="number" placeholder="Percent (e.g. 15)"></div><button class="act" id="go">Calculate</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const a=+el.querySelector('#a').value,b=+el.querySelector('#b').value;el.querySelector('#out').textContent=`${b}% of ${a} = ${a*b/100}\n${a} increased by ${b}% = ${a*(1+b/100)}\n${a} decreased by ${b}% = ${a*(1-b/100)}`}});
tool('bmi','BMI Calculator','Calculators','Body Mass Index from height and weight.',el=>{el.innerHTML=`<div class="row"><input id="h" type="number" placeholder="Height (cm)"><input id="w" type="number" placeholder="Weight (kg)"></div><button class="act" id="go">Calculate</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const h=+el.querySelector('#h').value/100,w=+el.querySelector('#w').value,b=w/(h*h);el.querySelector('#out').textContent=`BMI: ${b.toFixed(1)} — ${b<18.5?'Underweight':b<25?'Normal':b<30?'Overweight':'Obese'}\n(General information only, not medical advice.)`}});
tool('emi','Loan / EMI Calculator','Calculators','Monthly payment for any loan.',el=>{el.innerHTML=`<input id="p" type="number" placeholder="Loan amount"><div class="row"><input id="r" type="number" placeholder="Yearly interest %"><input id="y" type="number" placeholder="Years"></div><button class="act" id="go">Calculate</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const P=+el.querySelector('#p').value,r=+el.querySelector('#r').value/1200,n=+el.querySelector('#y').value*12,e=r?P*r/(1-Math.pow(1+r,-n)):P/n;el.querySelector('#out').textContent=`Monthly payment: ${e.toFixed(2)}\nTotal paid: ${(e*n).toFixed(2)}\nTotal interest: ${(e*n-P).toFixed(2)}`}});
tool('unit','Unit Converter','Calculators','Length, weight and temperature conversion.',el=>{el.innerHTML=`<input id="v" type="number" placeholder="Value"><select id="t"><option value="km-mi">Kilometers → Miles</option><option value="mi-km">Miles → Kilometers</option><option value="kg-lb">Kilograms → Pounds</option><option value="lb-kg">Pounds → Kilograms</option><option value="c-f">Celsius → Fahrenheit</option><option value="f-c">Fahrenheit → Celsius</option><option value="mb-gb">MB → GB</option><option value="in-cm">Inches → Centimeters</option></select><button class="act" id="go">Convert</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const v=+el.querySelector('#v').value,t=el.querySelector('#t').value,f={'km-mi':v*.621371,'mi-km':v*1.60934,'kg-lb':v*2.20462,'lb-kg':v*.453592,'c-f':v*9/5+32,'f-c':(v-32)*5/9,'mb-gb':v/1024,'in-cm':v*2.54};el.querySelector('#out').textContent='Result: '+f[t].toFixed(4)}});
/* SEO */
tool('meta','Meta Tag Generator','SEO','Title, description and Open Graph tags for any page.',el=>{el.innerHTML=`<input id="t" placeholder="Page title"><textarea id="d" placeholder="Page description"></textarea><input id="u" placeholder="Page URL"><button class="act" id="go">Generate</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const t=esc(el.querySelector('#t').value),d=esc(el.querySelector('#d').value),u=esc(el.querySelector('#u').value);el.querySelector('#out').textContent=`<title>${t}</title>\n<link rel="canonical" href="https://arslan0003031.github.io/">
<meta property="og:title" content="Sheno Tool Hub — 117 Free Online Tools">
<meta property="og:description" content="Free PDF, image, video, audio transcription, text, calculator, QR and SEO tools. No signup, files stay on your device.">
<meta property="og:type" content="website">
<meta property="og:url" content="https://arslan0003031.github.io/">
<meta name="description" content="${d}">\n<meta property="og:title" content="${t}">\n<meta property="og:description" content="${d}">\n<meta property="og:url" content="${u}">\n<meta property="og:type" content="website">\n<meta name="twitter:card" content="summary_large_image">`}});
textTool('keyword-density','Keyword Density Checker','SEO','See which words repeat most in your content.',s=>{const w=(s.toLowerCase().match(/[a-z]{3,}/g)||[]),m={};w.forEach(x=>m[x]=(m[x]||0)+1);return Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,20).map(([k,v])=>`${k}: ${v} (${(v/w.length*100).toFixed(1)}%)`).join('\n')||'No words found.'});
tool('robots','Robots.txt Generator','SEO','A clean robots.txt with your sitemap.',el=>{el.innerHTML=`<input id="u" placeholder="https://yoursite.com"><button class="act" id="go">Generate</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>el.querySelector('#out').textContent=`User-agent: *\nAllow: /\n\nSitemap: ${el.querySelector('#u').value.replace(/\/$/,'')}/sitemap.xml`});
/* QR */
tool('qr','QR Code Generator','QR','QR code for any link or text. Download as PNG.',el=>{el.innerHTML=`<input id="in" placeholder="https://example.com or any text"><button class="act" id="go">Generate QR</button><button class="ghost" id="dn">Download PNG</button><br><canvas id="cv"></canvas>`;
el.querySelector('#go').onclick=()=>QRCode.toCanvas(el.querySelector('#cv'),el.querySelector('#in').value||' ',{width:280,margin:2});
el.querySelector('#dn').onclick=()=>el.querySelector('#cv').toBlob(b=>dl(b,'sheno-qr.png'))});
/* IMAGE */
function imageTool(id,name,desc,mode){tool(id,name,'Image',desc,el=>{
el.innerHTML=`<input id="f" type="file" accept="image/*">
${mode=='resize'?'<div class="row"><input id="w" type="number" placeholder="Width px"><input id="h" type="number" placeholder="Height px"></div>':''}
${mode=='compress'?'<label>Quality (10–100)</label><input id="q" type="number" value="70" min="10" max="100">':''}
${mode=='convert'?'<select id="fmt"><option value="image/png">PNG</option><option value="image/jpeg">JPG</option><option value="image/webp">WebP</option></select>':''}
${mode=='filter'?'<select id="flt"><option value="grayscale(1)">Grayscale</option><option value="sepia(1)">Sepia</option><option value="invert(1)">Invert</option><option value="blur(3px)">Blur</option><option value="brightness(1.3)">Brighter</option><option value="contrast(1.4)">High contrast</option></select>':''}
<button class="act" id="go">Process image</button><div class="out" id="out">Your image stays on your device.</div><canvas id="cv"></canvas>`;
el.querySelector('#go').onclick=()=>{const file=el.querySelector('#f').files[0];if(!file)return el.querySelector('#out').textContent='Choose an image first.';
const img=new Image();img.onload=()=>{let w=img.width,h=img.height;
if(mode=='resize'){w=+el.querySelector('#w').value||w;h=+el.querySelector('#h').value||Math.round(h*w/img.width)}
if(mode=='compress'&&w>1920){h=Math.round(h*1920/w);w=1920}
const cv=el.querySelector('#cv');cv.width=w;cv.height=h;const cx=cv.getContext('2d');
if(mode=='filter')cx.filter=el.querySelector('#flt').value;
if(mode=='rotate'){cv.width=h;cv.height=w;cx.translate(h/2,w/2);cx.rotate(Math.PI/2);cx.drawImage(img,-w/2,-h/2)}
else cx.drawImage(img,0,0,w,h);
const fmt=mode=='convert'?el.querySelector('#fmt').value:'image/jpeg',q=mode=='compress'?(+el.querySelector('#q').value)/100:.92;
cv.toBlob(b=>{el.querySelector('#out').textContent=`Original: ${(file.size/1024).toFixed(0)} KB → Result: ${(b.size/1024).toFixed(0)} KB (${cv.width}×${cv.height})`;dl(b,'sheno-image.'+fmt.split('/')[1])},fmt,q)};
img.src=URL.createObjectURL(file)}})}
imageTool('img-compress','Image Compressor','Shrink JPG/PNG/WebP size without visible quality loss.','compress');
imageTool('img-resize','Image Resizer','Resize any image to exact pixels.','resize');
imageTool('img-convert','Image Converter','Convert between PNG, JPG and WebP.','convert');
imageTool('img-filter','Image Filters','Grayscale, sepia, invert, blur and more.','filter');
imageTool('img-rotate','Rotate Image 90°','Fix sideways photos in one click.','rotate');
/* PDF */
tool('pdf-merge','Merge PDF','PDF','Combine multiple PDFs into one file.',el=>{el.innerHTML=`<input id="f" type="file" accept="application/pdf" multiple><button class="act" id="go">Merge PDFs</button><div class="out" id="out">Files are merged in your browser.</div>`;
el.querySelector('#go').onclick=async()=>{try{const {PDFDocument}=PDFLib,out=await PDFDocument.create();
for(const file of el.querySelector('#f').files){const src=await PDFDocument.load(await file.arrayBuffer());(await out.copyPages(src,src.getPageIndices())).forEach(p=>out.addPage(p))}
dl(new Blob([await out.save()],{type:'application/pdf'}),'sheno-merged.pdf');el.querySelector('#out').textContent='Done ✓ Merged PDF downloaded.'}catch(e){el.querySelector('#out').textContent='Error: '+e.message}}});
tool('img-to-pdf','Images to PDF','PDF','Turn JPG/PNG images into a single PDF.',el=>{el.innerHTML=`<input id="f" type="file" accept="image/*" multiple><button class="act" id="go">Create PDF</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=async()=>{try{const {PDFDocument}=PDFLib,out=await PDFDocument.create();
for(const file of el.querySelector('#f').files){const bmp=await createImageBitmap(file),cv=document.createElement('canvas');cv.width=bmp.width;cv.height=bmp.height;cv.getContext('2d').drawImage(bmp,0,0);
const jpg=await new Promise(r=>cv.toBlob(async b=>r(new Uint8Array(await b.arrayBuffer())),'image/jpeg',.92));
const im=await out.embedJpg(jpg),pg=out.addPage([bmp.width,bmp.height]);pg.drawImage(im,{x:0,y:0,width:bmp.width,height:bmp.height})}
dl(new Blob([await out.save()],{type:'application/pdf'}),'sheno-images.pdf');el.querySelector('#out').textContent='Done ✓ PDF downloaded.'}catch(e){el.querySelector('#out').textContent='Error: '+e.message}}});
tool('pdf-info','PDF Page Counter','PDF','Count pages and check PDF details instantly.',el=>{el.innerHTML=`<input id="f" type="file" accept="application/pdf"><button class="act" id="go">Check PDF</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=async()=>{try{const file=el.querySelector('#f').files[0],doc=await PDFLib.PDFDocument.load(await file.arrayBuffer());
el.querySelector('#out').textContent=`File: ${file.name}\nPages: ${doc.getPageCount()}\nSize: ${(file.size/1024).toFixed(0)} KB\nTitle: ${doc.getTitle()||'—'}`}catch(e){el.querySelector('#out').textContent='Error: '+e.message}}});
tool('pdf-split','Extract PDF Pages','PDF','Save a page range as a new PDF. Example: 2-5',el=>{el.innerHTML=`<input id="f" type="file" accept="application/pdf"><input id="r" placeholder="Pages, e.g. 2-5 or 3"><button class="act" id="go">Extract</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=async()=>{try{const {PDFDocument}=PDFLib,src=await PDFDocument.load(await el.querySelector('#f').files[0].arrayBuffer());
const[a,b]=el.querySelector('#r').value.split('-').map(Number),out=await PDFDocument.create();
const idx=[];for(let i=(a||1)-1;i<=(b||a||1)-1;i++)idx.push(i);
(await out.copyPages(src,idx)).forEach(p=>out.addPage(p));
dl(new Blob([await out.save()],{type:'application/pdf'}),'sheno-pages.pdf');el.querySelector('#out').textContent='Done ✓ Extracted PDF downloaded.'}catch(e){el.querySelector('#out').textContent='Error: check the file and page range.'}}});
/* VIDEO + AUDIO */
tool('video-thumb','Video Thumbnail Extractor','Video','Capture a frame from any video as a PNG image.',el=>{el.innerHTML=`<input id="f" type="file" accept="video/*"><input id="t" type="number" value="1" min="0" placeholder="Second"><button class="act" id="go">Capture frame</button><div class="out" id="out"></div><canvas id="cv"></canvas>`;
el.querySelector('#go').onclick=()=>{const file=el.querySelector('#f').files[0];if(!file)return;const v=document.createElement('video');v.src=URL.createObjectURL(file);v.muted=true;
v.onloadeddata=()=>{v.currentTime=Math.min(+el.querySelector('#t').value||0,v.duration-.1)};
v.onseeked=()=>{const cv=el.querySelector('#cv');cv.width=v.videoWidth;cv.height=v.videoHeight;cv.getContext('2d').drawImage(v,0,0);
cv.toBlob(b=>dl(b,'sheno-thumbnail.png'));el.querySelector('#out').textContent=`Captured ${v.videoWidth}×${v.videoHeight} frame ✓`}}});
tool('media-info','Video / Audio Info','Video','Duration, resolution and size of any media file.',el=>{el.innerHTML=`<input id="f" type="file" accept="video/*,audio/*"><button class="act" id="go">Check file</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const file=el.querySelector('#f').files[0];if(!file)return;const v=document.createElement(file.type.startsWith('video')?'video':'audio');
v.src=URL.createObjectURL(file);v.onloadedmetadata=()=>el.querySelector('#out').textContent=`File: ${file.name}\nType: ${file.type}\nSize: ${(file.size/1048576).toFixed(2)} MB\nDuration: ${Math.floor(v.duration/60)}m ${Math.round(v.duration%60)}s${v.videoWidth?`\nResolution: ${v.videoWidth}×${v.videoHeight}`:''}`}});
tool('audio-trim','Audio Trimmer (WAV)','Audio','Cut the first seconds of an audio file, save as WAV.',el=>{el.innerHTML=`<input id="f" type="file" accept="audio/*"><div class="row"><input id="s" type="number" value="0" placeholder="Start second"><input id="e" type="number" value="10" placeholder="End second"></div><button class="act" id="go">Trim audio</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=async()=>{try{const file=el.querySelector('#f').files[0],ctx=new AudioContext(),buf=await ctx.decodeAudioData(await file.arrayBuffer());
const sr=buf.sampleRate,a=Math.floor((+el.querySelector('#s').value)*sr),b=Math.min(buf.length,Math.floor((+el.querySelector('#e').value)*sr)),len=b-a,ch=buf.numberOfChannels;
const out=new Int16Array(len*ch);for(let i=0;i<len;i++)for(let c=0;c<ch;c++)out[i*ch+c]=Math.max(-1,Math.min(1,buf.getChannelData(c)[a+i]))*32767;
const hdr=new DataView(new ArrayBuffer(44)),ws=(o,s)=>{for(let i=0;i<s.length;i++)hdr.setUint8(o+i,s.charCodeAt(i))};
ws(0,'RIFF');hdr.setUint32(4,36+out.length*2,true);ws(8,'WAVEfmt ');hdr.setUint32(16,16,true);hdr.setUint16(20,1,true);hdr.setUint16(22,ch,true);
hdr.setUint32(24,sr,true);hdr.setUint32(28,sr*ch*2,true);hdr.setUint16(32,ch*2,true);hdr.setUint16(34,16,true);ws(36,'data');hdr.setUint32(40,out.length*2,true);
dl(new Blob([hdr.buffer,out.buffer],{type:'audio/wav'}),'sheno-trimmed.wav');el.querySelector('#out').textContent='Done ✓ Trimmed WAV downloaded.'}catch(e){el.querySelector('#out').textContent='Error: '+e.message}}});
/* MORE TEXT */
textTool('reverse-text','Reverse Text','Text','Reverse any text or flip each line.',s=>[...s].reverse().join(''));
textTool('extra-spaces','Remove Extra Spaces','Text','Clean double spaces and blank lines.',s=>s.replace(/[ \t]+/g,' ').replace(/\n{3,}/g,'\n\n').trim());
textTool('extract-emails','Extract Emails','Text','Pull every email address out of any text.',s=>[...new Set(s.match(/[\w.+-]+@[\w-]+\.[\w.]+/g)||[])].join('\n')||'No emails found.');
textTool('extract-urls','Extract URLs','Text','Pull every link out of any text.',s=>[...new Set(s.match(/https?:\/\/[^\s"'<>]+/g)||[])].join('\n')||'No URLs found.');
textTool('extract-numbers','Extract Numbers','Text','Pull all numbers and see their total.',s=>{const n=(s.match(/-?\d+(?:\.\d+)?/g)||[]).map(Number);return n.join('\n')+`\n\nCount: ${n.length}\nTotal: ${n.reduce((a,b)=>a+b,0)}`});
textTool('line-numbers','Add Line Numbers','Text','Number every line of a list or document.',s=>s.split('\n').map((l,i)=>`${i+1}. ${l}`).join('\n'));
textTool('random-picker','Random Name Picker','Text','Pick a fair winner from a list, one name per line.',s=>{const l=s.split('\n').map(x=>x.trim()).filter(Boolean);return l.length?'🏆 Winner: '+l[Math.floor(Math.random()*l.length)]:'Add names first.'});
tool('find-replace','Find & Replace','Text','Replace every occurrence of a word in your text.',el=>{el.innerHTML=`<textarea id="in" placeholder="Your text..."></textarea><div class="row"><input id="f" placeholder="Find"><input id="r" placeholder="Replace with"></div><button class="act" id="go">Replace all</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>el.querySelector('#out').textContent=el.querySelector('#in').value.split(el.querySelector('#f').value).join(el.querySelector('#r').value)});
tool('text-repeater','Text Repeater','Text','Repeat any text as many times as you need.',el=>{el.innerHTML=`<input id="in" placeholder="Text to repeat"><input id="n" type="number" value="10" min="1" max="1000"><button class="act" id="go">Repeat</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>el.querySelector('#out').textContent=Array(+el.querySelector('#n').value).fill(el.querySelector('#in').value).join(' ')});
/* MORE CALCULATORS + BUSINESS */
function numTool(id,name,cat,desc,fields,fn){tool(id,name,cat,desc,el=>{el.innerHTML=fields.map((f,i)=>`<input id="f${i}" type="number" placeholder="${f}">`).join('')+`<button class="act" id="go">Calculate</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{try{el.querySelector('#out').textContent=fn(...fields.map((_,i)=>+el.querySelector('#f'+i).value))}catch(e){el.querySelector('#out').textContent='Check your numbers.'}}})}
numTool('discount','Discount Calculator','Calculators','Final price after any discount.',['Original price','Discount %'],(p,d)=>`You pay: ${(p*(1-d/100)).toFixed(2)}\nYou save: ${(p*d/100).toFixed(2)}`);
numTool('compound','Compound Interest','Calculators','Growth of savings with yearly compounding.',['Starting amount','Yearly interest %','Years'],(p,r,y)=>`Final amount: ${(p*Math.pow(1+r/100,y)).toFixed(2)}\nInterest earned: ${(p*Math.pow(1+r/100,y)-p).toFixed(2)}`);
numTool('date-diff','Days Between Dates','Calculators','Use YYYYMMDD numbers, e.g. 20261226.',['Start YYYYMMDD','End YYYYMMDD'],(a,b)=>{const f=n=>new Date(String(n).slice(0,4),String(n).slice(4,6)-1,String(n).slice(6,8));return `Days between: ${Math.round(Math.abs(f(b)-f(a))/864e5)}`});
numTool('average','Average / Median','Calculators','Average, median, min and max of numbers. Enter sum inputs below.',['Number 1','Number 2','Number 3','Number 4','Number 5'],(...n)=>{n=n.filter(x=>x);const s=[...n].sort((a,b)=>a-b);return `Average: ${(n.reduce((a,b)=>a+b,0)/n.length).toFixed(2)}\nMedian: ${s[Math.floor(s.length/2)]}\nMin: ${s[0]} · Max: ${s[s.length-1]}`});
numTool('profit-margin','Profit Margin','Business','Margin and markup from cost and selling price.',['Cost price','Selling price'],(c,s)=>`Profit: ${(s-c).toFixed(2)}\nMargin: ${((s-c)/s*100).toFixed(1)}%\nMarkup: ${((s-c)/c*100).toFixed(1)}%`);
numTool('break-even','Break-Even Calculator','Business','Units you must sell to cover fixed costs.',['Fixed costs','Price per unit','Cost per unit'],(f,p,c)=>`Break-even units: ${Math.ceil(f/(p-c))}\nBreak-even revenue: ${(Math.ceil(f/(p-c))*p).toFixed(2)}`);
numTool('roas','ROAS / Ad Return','Business','Return on ad spend for any campaign.',['Ad spend','Revenue from ads'],(s,r)=>`ROAS: ${(r/s).toFixed(2)}x\nProfit after ads: ${(r-s).toFixed(2)}`);
numTool('cpm','CPM Calculator','Business','Cost per 1,000 ad impressions.',['Ad spend','Impressions'],(s,i)=>`CPM: ${(s/i*1000).toFixed(2)}`);
numTool('engagement','Engagement Rate','Business','Social media engagement rate calculator.',['Likes + comments + shares','Followers or reach'],(e,f)=>`Engagement rate: ${(e/f*100).toFixed(2)}%`);
numTool('invoice','Invoice Total + Tax','Business','Subtotal, tax and grand total for invoices.',['Subtotal','Tax %'],(s,t)=>`Tax: ${(s*t/100).toFixed(2)}\nGrand total: ${(s*(1+t/100)).toFixed(2)}`);
/* MORE DEVELOPER */
textTool('html-encode','HTML Encode / Decode','Developer','Escape HTML entities and decode them back.',s=>'Encoded:\n'+esc(s)+'\n\nDecoded:\n'+s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&amp;/g,'&'));
textTool('binary','Text to Binary','Developer','Convert text to binary and back.',s=>/^[01\s]+$/.test(s.trim())?s.trim().split(/\s+/).map(b=>String.fromCharCode(parseInt(b,2))).join(''):[...s].map(c=>c.charCodeAt(0).toString(2).padStart(8,'0')).join(' '));
tool('timestamp','Unix Timestamp Converter','Developer','Timestamp to date and date to timestamp.',el=>{el.innerHTML=`<input id="in" placeholder="Unix timestamp, e.g. 1767225600"><button class="act" id="go">Convert</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const v=+el.querySelector('#in').value;el.querySelector('#out').textContent=`Date: ${new Date(v*1000).toLocaleString()}\nNow (Unix): ${Math.floor(Date.now()/1000)}`}});
tool('gradient','CSS Gradient Generator','Developer','Pick two colors, copy ready CSS.',el=>{el.innerHTML=`<div class="row"><input id="a" type="color" value="#0284c7" style="height:52px"><input id="b" type="color" value="#7c3aed" style="height:52px"></div><div id="pv" style="height:110px;border-radius:12px"></div>${copyBtn('out')}<div class="out" id="out"></div>`;
const f=()=>{const g=`linear-gradient(135deg, ${el.querySelector('#a').value}, ${el.querySelector('#b').value})`;el.querySelector('#pv').style.background=g;el.querySelector('#out').textContent='background: '+g+';'};el.querySelectorAll('input').forEach(i=>i.oninput=f);f()});
tool('regex','Regex Tester','Developer','Test a regular expression against your text.',el=>{el.innerHTML=`<input id="p" placeholder="Pattern, e.g. \\d+"><textarea id="in" placeholder="Text to test..."></textarea><button class="act" id="go">Test</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{try{const m=el.querySelector('#in').value.match(new RegExp(el.querySelector('#p').value,'g'));el.querySelector('#out').textContent=m?`Matches (${m.length}):\n`+m.join('\n'):'No matches.'}catch(e){el.querySelector('#out').textContent='Invalid pattern.'}}});
tool('device-info','My Device Info','Developer','Screen, browser and device details instantly.',el=>{el.innerHTML=`<div class="out">Screen: ${screen.width}×${screen.height}\nWindow: ${innerWidth}×${innerHeight}\nDevice pixel ratio: ${devicePixelRatio}\nLanguage: ${navigator.language}\nOnline: ${navigator.onLine?'Yes':'No'}\nBrowser: ${navigator.userAgent}</div>`});
textTool('markdown','Markdown to HTML','Developer','Basic Markdown headings, bold, italic and links to HTML.',s=>esc(s).replace(/^### (.*)$/gm,'<h3>$1</h3>').replace(/^## (.*)$/gm,'<h2>$1</h2>').replace(/^# (.*)$/gm,'<h1>$1</h1>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[(.+?)\]\((.+?)\)/g,'<a href="$2">$1</a>').replace(/\n/g,'<br>'));
/* MORE SEO */
tool('serp','Google SERP Preview','SEO','See how your title and description look on Google.',el=>{el.innerHTML=`<input id="t" placeholder="SEO title (50–60 characters)"><textarea id="d" placeholder="Meta description (140–160 characters)"></textarea><button class="act" id="go">Preview</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const t=el.querySelector('#t').value,d=el.querySelector('#d').value;el.querySelector('#out').innerHTML=`<div style="color:#8ab4f8;font-size:19px">${esc(t)}</div><div style="color:#bdc1c6">${esc(d)}</div>\nTitle: ${t.length} chars ${t.length>60?'⚠️ too long':'✓'}\nDescription: ${d.length} chars ${d.length>160?'⚠️ too long':'✓'}`}});
textTool('sitemap-gen','Sitemap Generator','SEO','One URL per line → ready sitemap.xml.',s=>'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+s.split('\n').map(x=>x.trim()).filter(Boolean).map(u=>`  <url><loc>${esc(u)}</loc></url>`).join('\n')+'\n</urlset>','https://yoursite.com/\nhttps://yoursite.com/about');
tool('faq-schema','FAQ Schema Generator','SEO','FAQ structured data for Google rich results.',el=>{el.innerHTML=`<input id="q" placeholder="Question"><textarea id="a" placeholder="Answer"></textarea><button class="act" id="go">Generate schema</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>el.querySelector('#out').textContent='<script type="application/ld+json">\n'+JSON.stringify({'@context':'https://schema.org','@type':'FAQPage',mainEntity:[{'@type':'Question',name:el.querySelector('#q').value,acceptedAnswer:{'@type':'Answer',text:el.querySelector('#a').value}}]},null,2)+'\n<\/script>'});
/* MORE QR */
function qrTool(id,name,desc,fields,build){tool(id,name,'QR',desc,el=>{el.innerHTML=fields.map((f,i)=>`<input id="f${i}" placeholder="${f}">`).join('')+`<button class="act" id="go">Generate QR</button><button class="ghost" id="dn">Download PNG</button><br><canvas id="cv"></canvas>`;
el.querySelector('#go').onclick=()=>QRCode.toCanvas(el.querySelector('#cv'),build(...fields.map((_,i)=>el.querySelector('#f'+i).value)),{width:280,margin:2});
el.querySelector('#dn').onclick=()=>el.querySelector('#cv').toBlob(b=>dl(b,'sheno-qr.png'))})}
qrTool('wifi-qr','WiFi QR Code','Guests scan and connect to your WiFi instantly.',['WiFi name (SSID)','WiFi password'],(s,p)=>`WIFI:T:WPA;S:${s};P:${p};;`);
qrTool('whatsapp-qr','WhatsApp QR Code','Scan to start a WhatsApp chat with you.',['WhatsApp number with country code','First message'],(n,m)=>`https://wa.me/${n.replace(/\D/g,'')}?text=${encodeURIComponent(m)}`);
qrTool('vcard-qr','Contact Card QR','Save your contact by scanning one code.',['Full name','Phone','Email'],(n,p,e)=>`BEGIN:VCARD\nVERSION:3.0\nFN:${n}\nTEL:${p}\nEMAIL:${e}\nEND:VCARD`);
/* MORE IMAGE */
function imgCanvas(el,fn){const file=el.querySelector('#f').files[0];if(!file)return el.querySelector('#out').textContent='Choose an image first.';
const img=new Image();img.onload=()=>fn(img);img.src=URL.createObjectURL(file)}
tool('img-square','Square Crop (1:1)','Image','Center-crop any photo to a perfect square for Instagram.',el=>{el.innerHTML=`<input id="f" type="file" accept="image/*"><button class="act" id="go">Crop square</button><div class="out" id="out"></div><canvas id="cv"></canvas>`;
el.querySelector('#go').onclick=()=>imgCanvas(el,img=>{const s=Math.min(img.width,img.height),cv=el.querySelector('#cv');cv.width=cv.height=s;
cv.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,s,s);cv.toBlob(b=>dl(b,'sheno-square.jpg'),'image/jpeg',.92);el.querySelector('#out').textContent='Done ✓ Square image downloaded.'})});
tool('img-flip','Flip Image','Image','Mirror any image horizontally.',el=>{el.innerHTML=`<input id="f" type="file" accept="image/*"><button class="act" id="go">Flip image</button><div class="out" id="out"></div><canvas id="cv"></canvas>`;
el.querySelector('#go').onclick=()=>imgCanvas(el,img=>{const cv=el.querySelector('#cv');cv.width=img.width;cv.height=img.height;const cx=cv.getContext('2d');
cx.translate(img.width,0);cx.scale(-1,1);cx.drawImage(img,0,0);cv.toBlob(b=>dl(b,'sheno-flipped.jpg'),'image/jpeg',.92);el.querySelector('#out').textContent='Done ✓ Flipped image downloaded.'})});
tool('img-watermark','Add Text Watermark','Image','Put your name or logo text on any photo.',el=>{el.innerHTML=`<input id="f" type="file" accept="image/*"><input id="t" placeholder="Watermark text, e.g. © Sheno"><button class="act" id="go">Add watermark</button><div class="out" id="out"></div><canvas id="cv"></canvas>`;
el.querySelector('#go').onclick=()=>imgCanvas(el,img=>{const cv=el.querySelector('#cv');cv.width=img.width;cv.height=img.height;const cx=cv.getContext('2d');cx.drawImage(img,0,0);
cx.font=`bold ${Math.max(20,img.width/18)}px sans-serif`;cx.fillStyle='rgba(255,255,255,.85)';cx.textAlign='right';cx.fillText(el.querySelector('#t').value,img.width-20,img.height-20);
cv.toBlob(b=>dl(b,'sheno-watermark.jpg'),'image/jpeg',.92);el.querySelector('#out').textContent='Done ✓ Watermarked image downloaded.'})});
tool('img-base64','Image to Base64','Image','Convert an image to a Base64 code for websites.',el=>{el.innerHTML=`<input id="f" type="file" accept="image/*"><button class="act" id="go">Convert</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const file=el.querySelector('#f').files[0];if(!file)return;const r=new FileReader();r.onload=()=>el.querySelector('#out').textContent=r.result;r.readAsDataURL(file)}});
tool('favicon','Favicon Generator','Image','Make a 512×512 favicon PNG from any image.',el=>{el.innerHTML=`<input id="f" type="file" accept="image/*"><button class="act" id="go">Create favicon</button><div class="out" id="out"></div><canvas id="cv" width="512" height="512"></canvas>`;
el.querySelector('#go').onclick=()=>imgCanvas(el,img=>{const cv=el.querySelector('#cv'),s=Math.min(img.width,img.height);
cv.getContext('2d').drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,512,512);cv.toBlob(b=>dl(b,'favicon.png'));el.querySelector('#out').textContent='Done ✓ favicon.png downloaded.'})});
/* MORE PDF */
tool('pdf-rotate','Rotate PDF Pages','PDF','Rotate every page of a PDF by 90 degrees.',el=>{el.innerHTML=`<input id="f" type="file" accept="application/pdf"><button class="act" id="go">Rotate PDF</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=async()=>{try{const doc=await PDFLib.PDFDocument.load(await el.querySelector('#f').files[0].arrayBuffer());
doc.getPages().forEach(p=>p.setRotation(PDFLib.degrees((p.getRotation().angle+90)%360)));
dl(new Blob([await doc.save()],{type:'application/pdf'}),'sheno-rotated.pdf');el.querySelector('#out').textContent='Done ✓ Rotated PDF downloaded.'}catch(e){el.querySelector('#out').textContent='Error: '+e.message}}});
tool('pdf-numbers','Add PDF Page Numbers','PDF','Stamp page numbers on every PDF page.',el=>{el.innerHTML=`<input id="f" type="file" accept="application/pdf"><button class="act" id="go">Add numbers</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=async()=>{try{const doc=await PDFLib.PDFDocument.load(await el.querySelector('#f').files[0].arrayBuffer());
const font=await doc.embedFont(PDFLib.StandardFonts.Helvetica);
doc.getPages().forEach((p,i)=>p.drawText(String(i+1),{x:p.getWidth()/2,y:24,size:12,font}));
dl(new Blob([await doc.save()],{type:'application/pdf'}),'sheno-numbered.pdf');el.querySelector('#out').textContent='Done ✓ Numbered PDF downloaded.'}catch(e){el.querySelector('#out').textContent='Error: '+e.message}}});
tool('pdf-delete','Delete PDF Pages','PDF','Remove pages. Example: 2,4-6',el=>{el.innerHTML=`<input id="f" type="file" accept="application/pdf"><input id="r" placeholder="Pages to delete, e.g. 2,4-6"><button class="act" id="go">Delete pages</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=async()=>{try{const doc=await PDFLib.PDFDocument.load(await el.querySelector('#f').files[0].arrayBuffer()),del=new Set();
el.querySelector('#r').value.split(',').forEach(part=>{const[a,b]=part.split('-').map(Number);for(let i=a;i<=(b||a);i++)del.add(i-1)});
[...del].sort((a,b)=>b-a).forEach(i=>{if(i>=0&&i<doc.getPageCount())doc.removePage(i)});
dl(new Blob([await doc.save()],{type:'application/pdf'}),'sheno-cleaned.pdf');el.querySelector('#out').textContent='Done ✓ Cleaned PDF downloaded.'}catch(e){el.querySelector('#out').textContent='Error: '+e.message}}});
/* AUDIO / VIDEO / FUN */
tool('tts','Text to Speech','Audio','Listen to any text read aloud in your browser.',el=>{el.innerHTML=`<textarea id="in" placeholder="Text to speak..."></textarea><button class="act" id="go">▶ Speak</button><button class="ghost" id="stop">Stop</button>`;
el.querySelector('#go').onclick=()=>{speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(el.querySelector('#in').value))};
el.querySelector('#stop').onclick=()=>speechSynthesis.cancel()});
tool('tone','Tone Generator','Audio','Generate a pure tone at any frequency.',el=>{el.innerHTML=`<input id="hz" type="number" value="440" placeholder="Frequency Hz"><button class="act" id="go">▶ Play tone</button><button class="ghost" id="stop">Stop</button>`;
let ctx,osc;el.querySelector('#go').onclick=()=>{ctx=new AudioContext();osc=ctx.createOscillator();osc.frequency.value=+el.querySelector('#hz').value;osc.connect(ctx.destination);osc.start()};
el.querySelector('#stop').onclick=()=>{if(osc)osc.stop()}});
tool('random-number','Random Number Generator','Calculators','Fair random numbers in any range.',el=>{el.innerHTML=`<div class="row"><input id="a" type="number" value="1"><input id="b" type="number" value="100"></div><button class="act" id="go">Generate</button><div class="out" id="out" style="font-size:32px;text-align:center"></div>`;
el.querySelector('#go').onclick=()=>{const a=+el.querySelector('#a').value,b=+el.querySelector('#b').value;el.querySelector('#out').textContent=a+Math.floor(Math.random()*(b-a+1))}});
tool('coin-dice','Coin Flip & Dice','Calculators','Flip a coin or roll a dice instantly.',el=>{el.innerHTML=`<button class="act" id="coin">Flip coin</button><button class="act" id="dice">Roll dice 🎲</button><div class="out" id="out" style="font-size:28px;text-align:center"></div>`;
el.querySelector('#coin').onclick=()=>el.querySelector('#out').textContent=Math.random()<.5?'🪙 Heads':'🪙 Tails';
el.querySelector('#dice').onclick=()=>el.querySelector('#out').textContent='🎲 '+(1+Math.floor(Math.random()*6))});
tool('stopwatch','Stopwatch & Timer','Calculators','Simple stopwatch with lap-free clean design.',el=>{el.innerHTML=`<div class="out" id="out" style="font-size:40px;text-align:center">00:00.0</div><button class="act" id="go">Start / Pause</button><button class="ghost" id="rs">Reset</button>`;
let t=0,run=null,last=0;const show=()=>el.querySelector('#out').textContent=`${String(Math.floor(t/60000)).padStart(2,'0')}:${String(Math.floor(t/1000)%60).padStart(2,'0')}.${Math.floor(t/100)%10}`;
el.querySelector('#go').onclick=()=>{if(run){clearInterval(run);run=null}else{last=Date.now();run=setInterval(()=>{t+=Date.now()-last;last=Date.now();show()},50)}};
el.querySelector('#rs').onclick=()=>{t=0;show()}});
textTool('hashtags','Hashtag Generator','SEO','Turn keywords into ready-to-post hashtags.',s=>s.split(/[,\n]/).map(x=>x.trim().toLowerCase().replace(/[^a-z0-9 ]/g,'').replace(/\s+/g,'')).filter(Boolean).map(x=>'#'+x).join(' '),'free tools, online tools, pdf tools');
/* FINAL 32 — TEXT */
textTool('clean-text','Remove Numbers & Punctuation','Text','Keep only clean words from messy text.',s=>s.replace(/[0-9]/g,'').replace(/[^\w\s]/g,'').replace(/\s+/g,' ').trim());
textTool('shuffle-lines','Shuffle Lines','Text','Randomize the order of any list.',s=>{const l=s.split('\n').filter(x=>x.trim());for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l.join('\n')});
textTool('unique-words','Unique Word Counter','Text','How many different words does your text use?',s=>{const w=s.toLowerCase().match(/[a-z']+/g)||[];return `Total words: ${w.length}\nUnique words: ${new Set(w).size}\nVocabulary richness: ${w.length?(new Set(w).size/w.length*100).toFixed(1):0}%`});
textTool('code-case','camelCase / snake_case','Text','Convert names for programming in every style.',s=>{const w=s.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);return `camelCase: ${w.map((x,i)=>i?x[0].toUpperCase()+x.slice(1):x).join('')}\nPascalCase: ${w.map(x=>x[0].toUpperCase()+x.slice(1)).join('')}\nsnake_case: ${w.join('_')}\nkebab-case: ${w.join('-')}\nCONSTANT_CASE: ${w.join('_').toUpperCase()}`});
tool('text-diff','Text Difference Checker','Text','Compare two texts line by line.',el=>{el.innerHTML=`<textarea id="a" placeholder="Original text"></textarea><textarea id="b" placeholder="New text"></textarea><button class="act" id="go">Compare</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const A=el.querySelector('#a').value.split('\n'),B=el.querySelector('#b').value.split('\n');
el.querySelector('#out').textContent='Only in original:\n'+A.filter(x=>!B.includes(x)).join('\n')+'\n\nOnly in new:\n'+B.filter(x=>!A.includes(x)).join('\n')}});
tool('wrap-text','Text Wrapper','Text','Wrap long text to a fixed line width.',el=>{el.innerHTML=`<textarea id="in" placeholder="Long text..."></textarea><input id="w" type="number" value="60" placeholder="Characters per line"><button class="act" id="go">Wrap</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const W=+el.querySelector('#w').value||60,words=el.querySelector('#in').value.split(/\s+/);let lines=[],cur='';
words.forEach(w=>{if((cur+' '+w).trim().length>W){lines.push(cur);cur=w}else cur=(cur+' '+w).trim()});lines.push(cur);el.querySelector('#out').textContent=lines.join('\n')}});
/* FINAL 32 — CALCULATORS + BUSINESS */
numTool('tip','Tip Calculator','Calculators','Tip amount and total per person.',['Bill amount','Tip %','People'],(b,t,p)=>`Tip: ${(b*t/100).toFixed(2)}\nTotal: ${(b*(1+t/100)).toFixed(2)}\nPer person: ${(b*(1+t/100)/p).toFixed(2)}`);
numTool('salary','Salary Calculator','Calculators','Hourly, daily, monthly and yearly pay.',['Hourly pay','Hours per week'],(h,w)=>`Weekly: ${(h*w).toFixed(2)}\nMonthly: ${(h*w*52/12).toFixed(2)}\nYearly: ${(h*w*52).toFixed(2)}`);
numTool('grade','Grade / Percentage','Calculators','Marks to percentage and grade.',['Marks obtained','Total marks'],(o,t)=>{const p=o/t*100;return `Percentage: ${p.toFixed(1)}%\nGrade: ${p>=90?'A+':p>=80?'A':p>=70?'B':p>=60?'C':p>=50?'D':'F'}`});
numTool('fuel','Fuel Cost Calculator','Calculators','Trip fuel cost from distance and mileage.',['Distance (km)','Mileage (km per litre)','Fuel price per litre'],(d,m,p)=>`Fuel needed: ${(d/m).toFixed(2)} litres\nTrip cost: ${(d/m*p).toFixed(2)}`);
numTool('electricity','Electricity Bill Estimator','Calculators','Units and cost from watts and daily hours.',['Appliance watts','Hours per day','Price per unit (kWh)'],(w,h,p)=>{const u=w*h*30/1000;return `Monthly units: ${u.toFixed(1)} kWh\nMonthly cost: ${(u*p).toFixed(2)}`});
numTool('aspect','Aspect Ratio Calculator','Calculators','Ratio and 16:9 / 9:16 sizes for video.',['Width','Height'],(w,h)=>{const g=(a,b)=>b?g(b,a%b):a,d=g(w,h);return `Ratio: ${w/d}:${h/d}\nDecimal: ${(w/h).toFixed(3)}\nAt 1080 wide, height = ${Math.round(1080*h/w)}`});
numTool('ctr','CTR Calculator','Business','Click-through rate for ads and videos.',['Clicks','Impressions or views'],(c,i)=>`CTR: ${(c/i*100).toFixed(2)}%`);
numTool('cpc','CPC Calculator','Business','Cost per click for any ad campaign.',['Ad spend','Clicks'],(s,c)=>`CPC: ${(s/c).toFixed(2)}`);
numTool('conversion','Conversion Rate','Business','Visitors to customers conversion rate.',['Conversions','Visitors'],(c,v)=>`Conversion rate: ${(c/v*100).toFixed(2)}%`);
numTool('tax-reverse','Remove Tax / VAT','Business','Price before tax from a tax-included price.',['Price including tax','Tax %'],(p,t)=>`Before tax: ${(p/(1+t/100)).toFixed(2)}\nTax inside: ${(p-p/(1+t/100)).toFixed(2)}`);
/* FINAL 32 — DEVELOPER + SEO */
textTool('hex','Text to Hex','Developer','Convert text to hexadecimal and back.',s=>/^[0-9a-f\s]+$/i.test(s.trim())&&s.trim().length%2==0?s.trim().replace(/\s/g,'').match(/../g).map(h=>String.fromCharCode(parseInt(h,16))).join(''):[...s].map(c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join(' '));
textTool('morse','Morse Code Translator','Developer','English to Morse code and back.',s=>{const M={a:'.-',b:'-...',c:'-.-.',d:'-..',e:'.',f:'..-.',g:'--.',h:'....',i:'..',j:'.---',k:'-.-',l:'.-..',m:'--',n:'-.',o:'---',p:'.--.',q:'--.-',r:'.-.',s:'...',t:'-',u:'..-',v:'...-',w:'.--',x:'-..-',y:'-.--',z:'--..','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.','0':'-----'};
if(/^[.\-\s\/]+$/.test(s.trim())){const R={};Object.entries(M).forEach(([k,v])=>R[v]=k);return s.trim().split(' / ').map(w=>w.split(' ').map(c=>R[c]||'').join('')).join(' ')}
return s.toLowerCase().split(' ').map(w=>[...w].map(c=>M[c]||'').join(' ')).join(' / ')});
tool('caesar','Caesar Cipher','Developer','Shift letters to encode or decode secret text.',el=>{el.innerHTML=`<textarea id="in" placeholder="Text..."></textarea><input id="n" type="number" value="3" placeholder="Shift (use negative to decode)"><button class="act" id="go">Encode / Decode</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const n=((+el.querySelector('#n').value)%26+26)%26;el.querySelector('#out').textContent=el.querySelector('#in').value.replace(/[a-z]/gi,c=>{const b=c<='Z'?65:97;return String.fromCharCode((c.charCodeAt(0)-b+n)%26+b)})}});
textTool('csv-json','CSV to JSON','Developer','Convert simple CSV with a header row to JSON.',s=>{const rows=s.trim().split('\n').map(r=>r.split(',').map(x=>x.trim())),h=rows[0];return JSON.stringify(rows.slice(1).map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]]))),null,2)},'name,city\nAli,Lahore\nSara,Karachi');
textTool('json-csv','JSON to CSV','Developer','Convert a JSON array of objects to CSV.',s=>{const a=JSON.parse(s),h=Object.keys(a[0]);return h.join(',')+'\n'+a.map(o=>h.map(k=>o[k]).join(',')).join('\n')},'[{"name":"Ali","city":"Lahore"}]');
tool('alt-text','Image Alt Text Generator','SEO','SEO-friendly alt text from a short description.',el=>{el.innerHTML=`<input id="in" placeholder="Describe the image, e.g. red shoes on white background"><button class="act" id="go">Generate alt text</button>${copyBtn('out')}<div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const d=el.querySelector('#in').value.trim();el.querySelector('#out').textContent=`alt="${d}"\nFile name: ${d.toLowerCase().replace(/[^a-z0-9]+/g,'-')}.jpg\nCaption: ${d[0].toUpperCase()+d.slice(1)}.`}});
textTool('headline','Headline Analyzer','SEO','Check headline length and power words.',s=>{const pw=['free','best','how','why','new','easy','fast','secret','proven','ultimate','guide','tips','save','powerful'],found=pw.filter(w=>s.toLowerCase().includes(w));
return `Characters: ${s.length} ${s.length>=40&&s.length<=65?'✓ good length':'⚠️ aim for 40–65'}\nWords: ${(s.match(/\S+/g)||[]).length}\nPower words: ${found.join(', ')||'none — add one like Free, Best or How'}\nHas number: ${/\d/.test(s)?'Yes ✓':'No — numbers raise clicks'}`});
textTool('anchor','Anchor Text Ideas','SEO','Internal-link anchor ideas from a keyword.',s=>{const k=s.trim().toLowerCase();return [k,`best ${k}`,`${k} guide`,`how to use ${k}`,`free ${k} online`,`${k} tips`,`complete ${k} tutorial`,`${k} for beginners`].join('\n')},'e.g. pdf compressor');
/* FINAL 32 — IMAGE + PDF */
tool('img-frame','Add Photo Frame','Image','Add a clean border frame to any photo.',el=>{el.innerHTML=`<input id="f" type="file" accept="image/*"><input id="c" type="color" value="#0284c7" style="height:48px"><button class="act" id="go">Add frame</button><div class="out" id="out"></div><canvas id="cv"></canvas>`;
el.querySelector('#go').onclick=()=>imgCanvas(el,img=>{const b=Math.round(Math.max(img.width,img.height)*.04),cv=el.querySelector('#cv');cv.width=img.width+b*2;cv.height=img.height+b*2;const cx=cv.getContext('2d');
cx.fillStyle=el.querySelector('#c').value;cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(img,b,b);cv.toBlob(x=>dl(x,'sheno-framed.jpg'),'image/jpeg',.92);el.querySelector('#out').textContent='Done ✓ Framed photo downloaded.'})});
tool('img-pixelate','Pixelate Image','Image','Blur faces or details with a pixel effect.',el=>{el.innerHTML=`<input id="f" type="file" accept="image/*"><button class="act" id="go">Pixelate</button><div class="out" id="out"></div><canvas id="cv"></canvas>`;
el.querySelector('#go').onclick=()=>imgCanvas(el,img=>{const cv=el.querySelector('#cv');cv.width=img.width;cv.height=img.height;const cx=cv.getContext('2d'),s=18;
const t=document.createElement('canvas');t.width=Math.max(1,img.width/s);t.height=Math.max(1,img.height/s);t.getContext('2d').drawImage(img,0,0,t.width,t.height);
cx.imageSmoothingEnabled=false;cx.drawImage(t,0,0,img.width,img.height);cv.toBlob(x=>dl(x,'sheno-pixelated.jpg'),'image/jpeg',.92);el.querySelector('#out').textContent='Done ✓ Pixelated image downloaded.'})});
tool('img-palette','Color Palette from Image','Image','Extract the main colors from any photo.',el=>{el.innerHTML=`<input id="f" type="file" accept="image/*"><button class="act" id="go">Extract colors</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>imgCanvas(el,img=>{const cv=document.createElement('canvas');cv.width=cv.height=60;const cx=cv.getContext('2d');cx.drawImage(img,0,0,60,60);
const d=cx.getImageData(0,0,60,60).data,m={};for(let i=0;i<d.length;i+=16){const k=[d[i],d[i+1],d[i+2]].map(v=>Math.round(v/32)*32).join(',');m[k]=(m[k]||0)+1}
el.querySelector('#out').innerHTML=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k])=>{const[r,g,b]=k.split(',').map(Number),h='#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');
return `<span style="display:inline-block;width:22px;height:22px;background:${h};border-radius:5px;vertical-align:middle"></span> ${h}`}).join('<br>')})});
tool('pdf-watermark','PDF Text Watermark','PDF','Stamp DRAFT or your name across every page.',el=>{el.innerHTML=`<input id="f" type="file" accept="application/pdf"><input id="t" placeholder="Watermark text, e.g. DRAFT"><button class="act" id="go">Add watermark</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=async()=>{try{const doc=await PDFLib.PDFDocument.load(await el.querySelector('#f').files[0].arrayBuffer());
const font=await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
doc.getPages().forEach(p=>p.drawText(el.querySelector('#t').value||'DRAFT',{x:p.getWidth()/4,y:p.getHeight()/2,size:54,font,color:PDFLib.rgb(.75,.75,.75),opacity:.45,rotate:PDFLib.degrees(35)}));
dl(new Blob([await doc.save()],{type:'application/pdf'}),'sheno-watermarked.pdf');el.querySelector('#out').textContent='Done ✓ Watermarked PDF downloaded.'}catch(e){el.querySelector('#out').textContent='Error: '+e.message}}});
tool('pdf-meta','PDF Title & Author Editor','PDF','Set the title and author inside a PDF file.',el=>{el.innerHTML=`<input id="f" type="file" accept="application/pdf"><input id="t" placeholder="New title"><input id="a" placeholder="Author name"><button class="act" id="go">Save PDF</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=async()=>{try{const doc=await PDFLib.PDFDocument.load(await el.querySelector('#f').files[0].arrayBuffer());
doc.setTitle(el.querySelector('#t').value);doc.setAuthor(el.querySelector('#a').value);
dl(new Blob([await doc.save()],{type:'application/pdf'}),'sheno-titled.pdf');el.querySelector('#out').textContent='Done ✓ Updated PDF downloaded.'}catch(e){el.querySelector('#out').textContent='Error: '+e.message}}});
/* FINAL 32 — AUDIO / VIDEO */
tool('metronome','Metronome','Audio','Steady beat at any BPM for music practice.',el=>{el.innerHTML=`<input id="bpm" type="number" value="90" min="30" max="240" placeholder="BPM"><button class="act" id="go">▶ Start</button><button class="ghost" id="stop">Stop</button>`;
let iv,ctx;const tick=()=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=880;g.gain.setValueAtTime(.25,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.09);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.1)};
el.querySelector('#go').onclick=()=>{ctx=ctx||new AudioContext();clearInterval(iv);tick();iv=setInterval(tick,60000/(+el.querySelector('#bpm').value||90))};
el.querySelector('#stop').onclick=()=>clearInterval(iv)});
tool('voice-recorder','Voice Recorder','Audio','Record from your microphone and download the audio.',el=>{el.innerHTML=`<button class="act" id="go">● Start recording</button><button class="ghost" id="stop">Stop & download</button><div class="out" id="out">Your browser will ask for microphone permission.</div>`;
let rec,chunks=[];el.querySelector('#go').onclick=async()=>{try{const st=await navigator.mediaDevices.getUserMedia({audio:true});rec=new MediaRecorder(st);chunks=[];
rec.ondataavailable=e=>chunks.push(e.data);rec.onstop=()=>{dl(new Blob(chunks,{type:rec.mimeType}),'sheno-recording.webm');st.getTracks().forEach(t=>t.stop())};
rec.start();el.querySelector('#out').textContent='Recording...'}catch(e){el.querySelector('#out').textContent='Microphone permission denied.'}};
el.querySelector('#stop').onclick=()=>{if(rec&&rec.state=='recording'){rec.stop();el.querySelector('#out').textContent='Done ✓ Recording downloaded.'}}});
tool('srt','Subtitle (SRT) Generator','Video','One line per subtitle → timed .srt file for YouTube.',el=>{el.innerHTML=`<textarea id="in" placeholder="One subtitle line per row..."></textarea><input id="sec" type="number" value="3" min="1" placeholder="Seconds per line"><button class="act" id="go">Create SRT</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const sec=+el.querySelector('#sec').value||3,f=s=>{const h=String(Math.floor(s/3600)).padStart(2,'0'),m=String(Math.floor(s/60)%60).padStart(2,'0'),x=String(Math.floor(s%60)).padStart(2,'0');return `${h}:${m}:${x},000`};
const out=el.querySelector('#in').value.split('\n').filter(x=>x.trim()).map((l,i)=>`${i+1}\n${f(i*sec)} --> ${f((i+1)*sec)}\n${l}`).join('\n\n');
dl(new Blob([out],{type:'text/plain'}),'sheno-subtitles.srt');el.querySelector('#out').textContent='Done ✓ SRT file downloaded.'}});
/* TRANSCRIBE TOOLS — Whisper AI runs in the browser, file never uploads */
let _whisper=null,_whisperModel='';
async function transcribeFile(file,lang,out){
out.textContent='Step 1/3: Reading file...';
const buf=await file.arrayBuffer();
const ac=new (window.AudioContext||window.webkitAudioContext)();
let audio;try{audio=await ac.decodeAudioData(buf)}catch(e){throw new Error('This file format could not be read. Try MP3, WAV, M4A or MP4.')}
const off=new OfflineAudioContext(1,Math.ceil(audio.duration*16000),16000);
const src=off.createBufferSource();src.buffer=audio;src.connect(off.destination);src.start();
const rendered=await off.startRendering(),pcm=rendered.getChannelData(0);
const model=lang=='en'?'Xenova/whisper-tiny.en':'Xenova/whisper-tiny';
if(!_whisper||_whisperModel!=model){out.textContent='Step 2/3: Loading AI model (first time only, about 40 MB, then saved in browser)...';
const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2');
env.allowLocalModels=false;
_whisper=await pipeline('automatic-speech-recognition',model);_whisperModel=model}
out.textContent='Step 3/3: Transcribing... long files take time, keep this tab open.';
const opts={chunk_length_s:30,stride_length_s:5,return_timestamps:true};
if(lang!='en')opts.language=lang;
const res=await _whisper(pcm,opts);
return res}
function transcribeTool(id,name,cat,desc,accept){tool(id,name,cat,desc,el=>{el.innerHTML=`<input id="f" type="file" accept="${accept}">
<select id="lang"><option value="en">English (fastest)</option><option value="ur">Urdu</option><option value="hi">Hindi</option><option value="ar">Arabic</option><option value="es">Spanish</option></select>
<button class="act" id="go">Transcribe to text</button><button class="ghost" id="dn">Download transcript .txt</button>${copyBtn('out')}<div class="out" id="out">Free, unlimited, private: the AI runs on your own device, your file is never uploaded. First use downloads the model once.</div>`;
let last='';
el.querySelector('#go').onclick=async()=>{const file=el.querySelector('#f').files[0],out=el.querySelector('#out');
if(!file)return out.textContent='Choose a file first.';
try{const res=await transcribeFile(file,el.querySelector('#lang').value,out);
last=(res.chunks&&res.chunks.length)?res.chunks.map(c=>{const t=c.timestamp&&c.timestamp[0]!=null?`[${Math.floor(c.timestamp[0]/60)}:${String(Math.floor(c.timestamp[0]%60)).padStart(2,'0')}] `:'';return t+c.text.trim()}).join('\n'):res.text;
out.textContent=last||'No speech detected.'}catch(e){out.textContent='Error: '+e.message}};
el.querySelector('#dn').onclick=()=>{if(last)dl(new Blob([last],{type:'text/plain'}),'sheno-transcript.txt')}})}
transcribeTool('audio-to-text','Audio to Text — Transcribe','Audio','MP3, WAV or M4A voice recording to written text with timestamps, free and private.','audio/*');
transcribeTool('video-to-text','Video to Text — Transcript','Video','Upload any video and get its full spoken transcript with timestamps.','video/*,audio/*');
tool('live-dictation','Live Speech to Text','Audio','Speak into your microphone and watch it become text. Urdu and English supported.',el=>{el.innerHTML=`<select id="lang"><option value="en-US">English</option><option value="ur-PK">Urdu</option><option value="hi-IN">Hindi</option><option value="ar-SA">Arabic</option></select>
<button class="act" id="go">🎤 Start speaking</button><button class="ghost" id="stop">Stop</button>${copyBtn('out')}<div class="out" id="out">Tap start, allow microphone, then speak.</div>`;
let rec,final='';
el.querySelector('#go').onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
if(!SR)return el.querySelector('#out').textContent='Live dictation needs Chrome browser.';
rec=new SR();rec.lang=el.querySelector('#lang').value;rec.continuous=true;rec.interimResults=true;final='';
rec.onresult=e=>{let interim='';for(const r of e.results){if(r.isFinal)final+=r[0].transcript+' ';else interim+=r[0].transcript}
el.querySelector('#out').textContent=final+interim};
rec.onerror=e=>el.querySelector('#out').textContent='Error: '+e.error+' (allow microphone permission)';
rec.start();el.querySelector('#out').textContent='Listening... speak now.'};
el.querySelector('#stop').onclick=()=>{if(rec)rec.stop()}});
tool('youtube-transcript','YouTube Link to Transcript','Video','Paste a YouTube link: get the video ID, caption links and a one-click transcript route.',el=>{el.innerHTML=`<input id="in" placeholder="Paste YouTube link..."><button class="act" id="go">Get transcript options</button><div class="out" id="out"></div>`;
el.querySelector('#go').onclick=()=>{const m=el.querySelector('#in').value.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{6,})/);
if(!m)return el.querySelector('#out').textContent='That does not look like a YouTube link.';
const id=m[1];
el.querySelector('#out').innerHTML=`Video ID: ${id}<br><br>Fastest free route:<br>1. Open the video on YouTube<br>2. Tap ... (more) → Open transcript<br>3. Copy all, then paste into our Transcript Cleaner tool below for clean text.<br><br><a href="https://www.youtube.com/watch?v=${id}" target="_blank" style="color:var(--acc)">Open this video on YouTube ↗</a><br><br>No captions on the video? Download the video file and use our Video to Text tool — it transcribes any speech with AI, free.`}});
textTool('transcript-cleaner','Transcript Cleaner','Text','Paste a YouTube transcript: timestamps removed, clean paragraphs ready.',s=>s.replace(/^\d{1,2}:\d{2}(:\d{2})?\s*/gm,'').replace(/\n{2,}/g,'\n').split('\n').map(x=>x.trim()).filter(Boolean).join(' ').replace(/([.!?])\s+/g,'$1\n\n'),'0:00 Welcome to the video\n0:05 today we learn...');
/* RENDER v2 */
const PAGE_TOOL=document.body&&document.body.dataset?document.body.dataset.tool:'';
function toolHref(id){return (PAGE_TOOL?'../../tools/':'tools/')+id+'/'}
function renderGrid(){const q=(($('q')||{}).value||'').toLowerCase();
const list=TOOLS.filter(t=>(CAT=='All'||t.cat==CAT)&&(t.name+' '+t.desc+' '+t.cat).toLowerCase().includes(q));
$('grid').innerHTML=list.map(t=>`<a class="card" href="${toolHref(t.id)}"><div class="tag">${t.cat}</div><h3>${t.name}</h3><p>${t.desc}</p><span class="go">Open tool →</span></a>`).join('')||'<p class="empty">No tool found. Try another search.</p>';
const c=$('count');if(c)c.textContent=list.length+' free tools'}
function openTool(id){const t=TOOLS.find(x=>x.id==id);if(!t)return;
if($('homeView'))$('homeView').classList.add('hidden');
if($('pageView'))$('pageView').classList.add('hidden');
$('toolView').classList.remove('hidden');
$('toolView').innerHTML=`<a class="ghost btn" href="../../">← All tools</a><h1>${t.name}</h1><p class="sub">${t.desc} Free, no sign-up, processed in your browser.</p><div class="panel" id="panel"></div>`;
t.render($('panel'))}
function home(){if(PAGE_TOOL){location.href='../../';return}
$('toolView').classList.add('hidden');$('pageView').classList.add('hidden');$('homeView').classList.remove('hidden');history.replaceState(null,'',' ');window.scrollTo(0,0)}
const PAGES={about:['About Sheno Tool Hub','Sheno Tool Hub is a free online tools website built for students, creators, office workers and small businesses everywhere. Every tool runs in your browser — no sign-up, no uploads, no waiting.'],
privacy:['Privacy Policy','Your files are processed locally in your browser and are not uploaded to our servers. We may use privacy-respecting analytics and, after approval, advertising cookies. You can control cookies in your browser settings.'],
terms:['Terms of Service','Tools are provided free, as-is, for lawful use. Always keep a backup of important files. We are not responsible for results produced from files you process.'],
contact:['Contact','Questions, tool requests or advertising enquiries: our dedicated contact email is launching soon with our own domain. Until then, please check back here — every tool on Sheno Tool Hub stays free and works without an account.']};
function page(k){if(PAGE_TOOL){location.href='../../#'+k;return}
$('homeView').classList.add('hidden');$('toolView').classList.add('hidden');$('pageView').classList.remove('hidden');
$('pageView').innerHTML=`<button class="ghost" onclick="home()">← Home</button><h1>${PAGES[k][0]}</h1><p class="sub">${PAGES[k][1]}</p>`;window.scrollTo(0,0)}
if(PAGE_TOOL){const t=TOOLS.find(x=>x.id==PAGE_TOOL);if(t&&$('panel'))t.render($('panel'))}
else if($('grid')){renderGrid();
if(location.hash&&TOOLS.some(t=>t.id==location.hash.slice(1)))location.href='tools/'+location.hash.slice(1)+'/';
else if(location.hash&&PAGES[location.hash.slice(1)])page(location.hash.slice(1))}
