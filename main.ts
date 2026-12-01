import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[V,D,R,M,A,U,C]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(e=>({e}));
const isE=v=>v?.e;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(src){
const ts=[];let m;TOK.lastIndex=0;
while(TOK.lastIndex<src.length&&(m=TOK.exec(src)))ts.push(m);
let i=0;
const op=v=>ts[i]&&ts[i][5]===v;
const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a};
const prim=()=>{
const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return p===q?['r',p[0],p[1]]:['g',p[0],p[1],q[0],q[1]]}
if(t[4]){const w=t[4].toUpperCase(),a=[];if(op('(')){for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a]}if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['x',w]}
const e=cmp();i++;return e};
const pc=()=>{let a=op('-')||op('+')?['n',ts[i++][5],pc()]:prim();for(;op('%');i++)a=['p',a];return a};
let cmp=pc;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cmp=bin(cmp,o);
return cmp()}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function wb(text){
const cells=new Map(),ord=[];
for(const line of text.split('\n')){
if(!line)continue;
const t=line.indexOf('\t'),c=line.charCodeAt(0)-64,r=+line.slice(1,t),s=line.slice(t+1),x={c,r};
if(s[0]==='='){x.a=ps(s.slice(1));ord.push(line.slice(0,t))}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:NT.test(s)&&!isNaN(+s)?+s:s;
cells.set(r*32+c,x)}
const q=new Set();
const h=f=>{
const s=new Set();
const k=x=>x?.a&&(x===f||(!s.has(x)&&(s.add(x),g(x.a))));
const g=n=>{
if(n[0]==='r')return k(cells.get(n[2]*32+n[1]));
if(n[0]==='g'){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)if(k(cells.get(r*32+c)))return true;return false}
if(n[0]==='b')return g(n[2])||g(n[3]);
if(n[0]==='n'||n[0]==='p')return g(n[n[0]==='n'?2:1]);
if(n[0]==='f')return n[2].some(g);
return false};
return g(f.a)};
for(const f of cells.values())if(f.a&&h(f))q.add(f);
const get=(c,r)=>{
const x=cells.get(r*32+c);
if(!x||!x.a)return x?x.v:null;
if(q.has(x))return C;
if(x.v===undefined)x.v=ev(x.a)??0;
return x.v};
const num=v=>{
if(typeof v=='number')return v;
if(v===null)return 0;
if(isE(v))return v;
if(typeof v=='boolean')return+v;
const m=NT.exec(v);
return m===null?V:m[2]==='%'?+m[1]/100:+m[1]};
const nt=n=>''+(+n.toPrecision(15));
const txt=v=>{
if(typeof v=='string')return v;
if(v===null)return'';
if(isE(v))return v;
if(typeof v=='boolean')return v?'TRUE':'FALSE';
return nt(v)};
const boo=v=>{
if(typeof v=='boolean')return v;
if(isE(v))return v;
if(v===null)return false;
if(typeof v=='number')return v!==0;
const u=v.toUpperCase();
return u==='TRUE'?true:u==='FALSE'?false:V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{
if(a===null)a=b==null||typeof b=='number'?0:typeof b=='string'?'':false;
if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
const x=rk(a),y=rk(b);
if(x!==y)return x<y?-1:1;
if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0}
return a<b?-1:a>b?1:0};
const same=(a,b)=>a!==null&&b!==null&&!isE(a)&&!isE(b)&&rk(a)===rk(b);
const fin=x=>Number.isFinite(x)?x:U;
const wh=v=>isE(v)?v:Math.trunc(v);
const wn=a=>wh(num(ev(a)));
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const all=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o};
const ns=a=>{
const o=[];
for(const n of a){
const q=rc(n);
if(q){for(const v of all(q)){if(isE(v))return v;if(typeof v=='number')o.push(v)}}
else{const v=num(ev(n));if(isE(v))return v;o.push(v)}}
return o};
const lk=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(!same(x,v))continue;
const o=od(x,v);
if(t===0){if(!o)return k}
else if(t===1?o<=0:o>=0)f=k;
else break}
return f};
const cnt=(a,lo,hi)=>a.length>=lo&&a.length<=hi;
const side=(a,l)=>{
if(!cnt(a,1,2))return V;
const t=txt(ev(a[0]));
if(isE(t))return t;
const n=a.length===2?wn(a[1]):1;
if(isE(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n===0?'':t.slice(-n)};
const part=(a,k)=>{
if(!cnt(a,1,1))return V;
let n=num(ev(a[0]));
if(isE(n))return n;
n=Math.floor(n);
if(n<61||n>2958465)return U;
const d=new Date(-2209161600000+n*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,op)=>{
const x=ns(a);
if(isE(x))return x;
if(op===1&&!x.length)return D;
let s=op<2?0:x.length?x[0]:0;
for(const v of x)s=op<2?s+v:op===2?v<s?v:s:v>s?v:s;
return op===1?fin(s/x.length):op===0?fin(s):s};
const F={
SUM:a=>ag(a,0),
AVERAGE:a=>ag(a,1),
MIN:a=>ag(a,2),
MAX:a=>ag(a,3),
COUNT:a=>{
let n=0;
for(const x of a){
const q=rc(x);
if(q){for(const v of all(q))n+=typeof v=='number'}
else{const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&!isE(num(v)))}}
return n},
IF:a=>{
if(!cnt(a,2,3))return V;
const c=boo(ev(a[0]));
if(isE(c))return c;
return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{
if(!cnt(a,3,4))return V;
const v=ev(a[0]);
if(isE(v))return v;
if(v===null)return A;
const q=rc(a[1]);
if(!q)return V;
const c=wn(a[2]);
if(isE(c))return c;
const ap=a.length===4?boo(ev(a[3])):true;
if(isE(ap))return ap;
if(c<1)return V;
if(c>q[3]-q[1]+1)return R;
const k=lk(v,all(['g',q[1],q[2],q[1],q[4]]),ap?1:0);
return k<0?A:get(q[1]+c-1,q[2]+k)},
INDEX:a=>{
if(!cnt(a,2,3))return V;
const q=rc(a[0]);
if(!q)return V;
let r=wn(a[1]);
if(isE(r))return r;
let c=1;
if(a.length===3){c=wn(a[2]);if(isE(c))return c}
else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return V;
if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;
return get(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{
if(!cnt(a,2,3))return V;
const v=ev(a[0]);
if(isE(v))return v;
if(v===null)return A;
const q=rc(a[1]);
if(!q)return V;
let t=1;
if(a.length===3){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t)}
if(q[2]!==q[4]&&q[1]!==q[3])return A;
const k=lk(v,all(q),t);
return k<0?A:k+1},
CONCAT:a=>{
let s='';
for(const x of a){
const q=rc(x);
for(const v of q?all(q):[ev(x)]){const t=txt(v);if(isE(t))return t;s+=t}}
return s},
LEFT:a=>side(a,1),
RIGHT:a=>side(a,0),
LEN:a=>{
if(!cnt(a,1,1))return V;
const t=txt(ev(a[0]));
return isE(t)?t:t.length},
DATE:a=>{
if(!cnt(a,3,3))return V;
const p=[];
for(const x of a){const v=wn(x);if(isE(v))return v;p.push(v)}
const[y,m,d]=p;
if(y<1900||y>9999)return U;
const mo=y*12+m-1,yy=Math.floor(mo/12),s=(Date.UTC(yy,mo-yy*12,1)+(d-1)*864e5+2209161600000)/864e5;
return s<61||s>2958465||s!==s?U:s},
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
case'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=num(v);return isE(x)?x:-x||0}
case'p':{const x=num(ev(n[1]));return isE(x)?x:x/100}
case'f':return Object.hasOwn(F,n[1])?F[n[1]](n[2]):M;
case'b':return bi(n[1],ev(n[2]),ev(n[3]))}}
function bi(op,a,b){
if(op==='&'){const s=txt(a);if(isE(s))return s;const t=txt(b);return isE(t)?t:s+t}
if('<=>'.includes(op[0])){
if(isE(a))return a;if(isE(b))return b;
const o=od(a,b);
return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=num(a);
if(isE(x))return x;
const y=num(b);
if(isE(y))return y;
if(op==='+')return fin(x+y);
if(op==='-')return fin(x-y);
if(op==='*')return fin(x*y);
if(op==='/')return y===0?D:fin(x/y);
if(x===0&&y===0)return U;
if(x===0&&y<0)return D;
const p=Math.pow(x,y);
return Number.isNaN(p)?U:fin(p)}
const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0);
return ord.map(ref=>{const c=ref.charCodeAt(0)-64,r=+ref.slice(1);return ref+'\t'+fmt(get(c,r))+'\n'}).join('');
}
for(const id of fs.readdirSync(I).sort()){
const o=O+'/'+id;
fs.mkdirSync(o,{recursive:true});
fs.writeFileSync(o+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
