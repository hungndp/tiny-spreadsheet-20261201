import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const P=s=>[s.charCodeAt()-64,+s.slice(1)];
const[V,D,R,M,A,U,C]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const E=v=>v?.e;
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(src){
const ts=[];let m,i=0;TOK.lastIndex=0;
while(m=TOK.exec(src))ts.push(m);
const op=v=>ts[i]&&ts[i][5]==v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&~ops.indexOf(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replace(/""/g,'"')];
if(t[3]){const[p,q=p]=t[3].replace(/\$/g,'').split(':').map(P);return p==q?['r',p[0],p[1]]:['g',p[0],p[1],q[0],q[1]]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(op('(')){for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['x',w]}
const e=cmp();i++;return e};
const pc=()=>{let a=op('-')||op('+')?['n',ts[i++][5],pc()]:prim();for(;op('%');i++)a=['p',a];return a};
let cmp=pc;for(const o of['^','*/','+-','&','=<> < > <= >='])cmp=bin(cmp,o);
return cmp()}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function wb(text){
const cells=new Map(),ord=[];
for(const line of text.split('\n'))if(line){
const[f,s]=line.split('\t'),[c,r]=P(f),x={c,r};
if(s[0]=='='){x.a=ps(s.slice(1));ord.push(f)}
else x.v=s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(NT.test(s)&&!isNaN(+s)?+s:s);
cells.set(r<<5|c,x)}
const q=new Set();
const h=f=>{
const s=new Set();
const k=x=>x?.a&&(x==f||!s.has(x)&&s.add(x)&&g(x.a));
const g=n=>{
if(n[0]=='r')return k(cells.get(n[2]<<5|n[1]));
if(n[0]=='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)if(k(cells.get(r<<5|c)))return true;return false}
if(n[0]=='b')return g(n[2])||g(n[3]);
if(n[0]>'l'&&n[0]<'r')return g(n[2]||n[1]);
if(n[0]=='f')return n[2].some(g);
return false};
return g(f.a)};
for(const f of cells.values())if(f.a&&h(f))q.add(f);
const get=(c,r)=>{
const x=cells.get(r<<5|c);
if(!x?.a)return x?.v??null;
if(q.has(x))return C;
return x.v??(x.v=ev(x.a)??0)};
const num=v=>typeof v=='number'?v:v==null?0:E(v)?v:typeof v=='boolean'?+v:((m)=>m==null?V:m[2]=='%'?+m[1]/100:+m[1])(NT.exec(v));
const txt=v=>typeof v=='string'?v:v==null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const boo=v=>typeof v=='boolean'?v:E(v)?v:v==null?false:typeof v=='number'?v!=0:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const nz=(v,o)=>v==null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const od=(a,b)=>{a=nz(a,b);b=nz(b,a);const x=rk(a),y=rk(b);return x!=y?x<y?-1:1:x==1?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a<b?-1:a>b?1:0};
const same=(a,b)=>a!=null&&b!=null&&!E(a)&&!E(b)&&rk(a)==rk(b);
const fin=x=>isFinite(x)?x:U;
const wn=a=>{const v=num(ev(a));return E(v)?v:Math.trunc(v)};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const all=(q,w=q[3])=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=w;c++)o.push(get(c,r));return o};
const each=(a,f)=>{for(const x of a){const q=rc(x);for(const v of q?all(q):[ev(x)]){const r=f(v,!!q);if(r!=undefined)return r}}};
const ag=(a,op)=>{
const x=[];
const r=each(a,(v,g)=>{if(g){if(E(v))return v;if(typeof v=='number')x.push(v)}else{const n=num(v);if(E(n))return n;x.push(n)}});
if(r!=undefined)return r;
if(op==1&&!x.length)return D;
let s=op<2?0:x.length?x[0]:0;
for(const v of x)s=op<2?s+v:op==2?v<s?v:s:v>s?v:s;
return op==1?fin(s/x.length):op==0?fin(s):s};
const lk=(v,l,t)=>{
if(!t)return l.findIndex(x=>same(x,v)&&!od(x,v));
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(!same(x,v))continue;
if(od(x,v)*(t==1?1:-1)<=0)f=k;
else break}
return f};
const chk=(f,lo,hi)=>(a,...r)=>a.length>=lo&&a.length<=hi?f(a,...r):V;
const side=chk((a,l)=>{
const t=txt(ev(a[0]));
if(E(t))return t;
const n=a.length==2?wn(a[1]):1;
if(E(n))return n;
if(n<0)return V;
return l?t.slice(0,n):t.slice(-n||9e9)},1,2);
const part=chk((a,k)=>{
let n=num(ev(a[0]));
if(E(n))return n;
n-=n%1;
if(n<61||n>2958465)return U;
const d=new Date((n-25569)*864e5);
return +d.toISOString().slice(k?k*3+2:0,k?k*3+4:4)},1,1);
const F={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{let n=0;each(a,(v,g)=>{n+=g?typeof v=='number':v!=null&&typeof v!='object'&&(typeof v!='string'||num(v)!=V)});return n},
IF:chk(a=>{
const c=boo(ev(a[0]));
if(E(c))return c;
return c?ev(a[1]):a.length==3?ev(a[2]):false},2,3),
VLOOKUP:chk(a=>{
const v=ev(a[0]);
if(E(v))return v;
if(v==null)return A;
const q=rc(a[1]);
if(!q)return V;
const c=wn(a[2]);
if(E(c))return c;
const ap=a.length==4?boo(ev(a[3])):true;
if(E(ap))return ap;
if(c<1)return V;
if(c>q[3]-q[1]+1)return R;
const k=lk(v,all(q,q[1]),ap?1:0);
return k<0?A:get(q[1]+c-1,q[2]+k)},3,4),
INDEX:chk(a=>{
const q=rc(a[0]);
if(!q)return V;
let r=wn(a[1]);
if(E(r))return r;
let c=1;
if(a.length==3){c=wn(a[2]);if(E(c))return c}
else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return V;
if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;
return get(q[1]+c-1,q[2]+r-1)},2,3),
MATCH:chk(a=>{
const v=ev(a[0]);
if(E(v))return v;
if(v==null)return A;
const q=rc(a[1]);
if(!q)return V;
let t=1;
if(a.length==3){t=wn(a[2]);if(E(t))return t;t=Math.sign(t)}
if(q[2]!=q[4]&&q[1]!=q[3])return A;
const k=lk(v,all(q),t);
return k<0?A:k+1},2,3),
CONCAT:a=>{let s='';const r=each(a,v=>{const t=txt(v);if(E(t))return t;s+=t});return r??s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:chk(a=>{
const t=txt(ev(a[0]));
return E(t)?t:t.length},1,1),
DATE:chk(a=>{
const p=a.map(wn);for(const v of p)if(E(v))return v;
const[y,m,d]=p;
if(y<1900||y>9999)return U;
const mo=y*12+m-1,yy=mo/12|0,s=Date.UTC(yy,mo-yy*12,1)/864e5+d+25568;
return s>=61&&s<=2958465?s:U},3,3),
YEAR:a=>part(a,0),
MONTH:a=>part(a,1),
DAY:a=>part(a,2),
};
function ev(n){
switch(n[0]){
case'l':return n[1];
case'r':return get(n[1],n[2]);
case'g':return V;
case'x':return M;
case'n':{const v=ev(n[2]),x=num(v);return n[1]=='+'?v:E(x)?x:-x||0}
case'p':{const x=num(ev(n[1]));return E(x)?x:x/100}
case'f':return F[n[1]]?F[n[1]](n[2]):M;
case'b':return bi(n[1],ev(n[2]),ev(n[3]))}}
function bi(op,a,b){
if(op=='&'){const s=txt(a),t=txt(b);return E(s)?s:E(t)?t:s+t}
if('<=>'.includes(op[0])){
if(E(a))return a;if(E(b))return b;
const o=od(a,b);
return eval('o'+(op=='<>'?'!=':op=='='?'==':op)+'0')}
const x=num(a),y=num(b);
if(E(x))return x;
if(E(y))return y;
if(op!='^'){const o={'+':x+y,'-':x-y,'*':x*y,'/':y==0?D:x/y}[op];return o==D?D:fin(o)}
if(!x&&y<=0)return y?D:U;
const p=x**y;
return p!=p?U:fin(p)}
const fmt=v=>E(v)?v.e:typeof v=='boolean'?txt(v):typeof v=='string'?JSON.stringify(v):''+v;
return ord.map(ref=>ref+'\t'+fmt(get(...P(ref)))+'\n').join('');
}
for(const id of fs.readdirSync(I)){
const o=O+'/'+id;
fs.mkdirSync(o,{recursive:true});
fs.writeFileSync(o+'/values.txt',wb(''+fs.readFileSync(I+'/'+id+'/workbook.txt')))}
