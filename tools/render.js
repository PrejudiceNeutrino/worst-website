const p=require('puppeteer-core'),fs=require('fs');const [,,W,H,AA,view,out]=process.argv;
const V={main:[[.25,2.35,8.6],[-.15,1.85,0],2.45],face:[[.35,2.95,3.3],[.03,2.98,0],2.1],low:[[-3.1,.75,4.6],[-.75,1.75,.4],2.0]}[view];
(async()=>{const b=await p.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,protocolTimeout:280000,args:['--ignore-gpu-blocklist','--enable-gpu']});
try{const g=await b.newPage();const r=await g.evaluate(async(src,W,H,AA,V,view)=>{
const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('webgl',{preserveDrawingBuffer:true});const dbg=g.getExtension('WEBGL_debug_renderer_info');const gpu=dbg&&g.getParameter(dbg.UNMASKED_RENDERER_WEBGL);
const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));return o};
const P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'));g.attachShader(P,sh(g.FRAGMENT_SHADER,src));g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error('link '+g.getProgramInfoLog(P));g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'p');g.vertexAttribPointer(g.getAttribLocation(P,'p'),2,g.FLOAT,false,0,0);
const u=n=>g.getUniformLocation(P,n);g.uniform2f(u('R'),W,H);g.uniform3f(u('CO'),...V[0]);g.uniform3f(u('CT'),...V[1]);g.uniform1f(u('FOV'),V[2]);g.uniform1f(u('SEED'),3.1);
const acc=new Float32Array(W*H*4),px=new Uint8Array(W*H*4),T=80,t0=performance.now();g.enable(g.SCISSOR_TEST);
for(let s=0;s<AA*AA;s++){g.uniform2f(u('J'),((s%AA)+.5)/AA-.5,(Math.floor(s/AA)+.5)/AA-.5);for(let y=0;y<H;y+=T)for(let x=0;x<W;x+=T){g.scissor(x,y,T,T);g.drawArrays(g.TRIANGLES,0,3);g.readPixels(x,y,1,1,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4))}g.readPixels(0,0,W,H,g.RGBA,g.UNSIGNED_BYTE,px);for(let i=0;i<px.length;i++)acc[i]+=px[i]}
const o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d'),im=q.createImageData(W,H);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=((H-1-y)*W+x)*4,j=(y*W+x)*4,n=(Math.random()-.5)*15,v=1-.38*(((x/W-.5)**2+(y/H-.5)**2)*2);for(let k=0;k<3;k++)im.data[j+k]=acc[i+k]/(AA*AA)*v+n;im.data[j+3]=255}q.putImageData(im,0,0);
q.font=`bold ${H*.035|0}px "Courier New"`;q.fillStyle='#ff9a1f';q.shadowColor='#f30';q.shadowBlur=9;q.textAlign='right';q.fillText("12 31 '69",W*.96,H*.965);
return{d:o.toDataURL('image/jpeg',.82),gpu,ms:performance.now()-t0|0,err:g.getError()}},fs.readFileSync('dennis.frag','utf8'),+W,+H,+AA,V,view);
fs.writeFileSync(out,Buffer.from(r.d.split(',')[1],'base64'));console.log(out,r.gpu,r.ms+'ms','err',r.err,fs.statSync(out).size)}finally{await b.close()}})().catch(e=>{console.error(e.message);process.exit(1)});
