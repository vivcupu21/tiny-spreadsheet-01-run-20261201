import f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const Q=v=>''+v?.e==v?.e;
const[D,V,R,E,A,G,C]='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
const RX=/\s*(?:(\d+\.?\d*)|("([^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const cc=s=>[s.charCodeAt()-64,+s.slice(1)];
const P=s=>{
const t=[...s.matchAll(RX)];
let i=0;
const o=v=>t[i]?.[6]==v;
const B=(n,p)=>()=>{let a=n(),q;while((q=t[i]?.[6])&&p.includes(q[0])){i++;a=[5,q,a,n()];}return a;};
const A=()=>{
const z=t[i++];
if(!z)throw 0;
if(z[1])return[0,+z[1]];
if(z[2])return[0,z[2].slice(1,-1).replace(/""/g,'"')];
if(z[4]){const p=z[4].replace(/\$/g,'').split(':'),a=cc(p[0]),b=cc(p[1]||p[0]);return p.length==1?[1,a[0],a[1]]:[2,a[0],a[1],b[0],b[1]];}
if(z[5]){const w=z[5].toUpperCase();if(o('(')){i++;const a=[];if(!o(')'))do{a.push(C())}while(o(',')&&i++);if(!o(')'))throw 0;i++;return[4,w,a];}if(w=='TRUE'||w=='FALSE')return[0,w=='TRUE'];return[3,w];}
const e=C();if(!o(')'))throw 0;i++;return e;};
const U=()=>o('-')||o('+')?[6,t[i++][6],U()]:A();
const Y=()=>{let a=U();while(o('%')){i++;a=[7,a];}return a;};
const C=B(B(B(B(B(Y,'^'),'*/'),'+-'),'&'),'<=>');
const r=C();
if(i<t.length)throw 0;
return r;}
const Z=t=>{
const M={},L=[];
for(const l of t.split('\n')){
if(!l)continue;
const[r,s]=l.split('\t'),x={c:cc(r)[0],r:+r.slice(1),ref:r};
if(s[0]=='='){x.a=P(s.slice(1));L.push(x);}
else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[x.r*32+x.c]=x;}
const st=[];
const b=n=>{const k=n[0];if(k==1)w(n[1],n[2]);else if(k==2)for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)w(c,r);else if(k==5)b(n[2]),b(n[3]);else if(k==4)n[2].forEach(b);else if(k>5)b(n[8-k]);};
const i=x=>isFinite(x)?x:G;
const N=v=>{
if(r(v)==0)return v;
if(v==null)return 0;
if(Q(v))return v;
if(r(v)==2)return+v;
const m=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);
return m?m[4]?+m[1]/100:+m[1]:V;};
const T=v=>{
if(r(v))return r(v)==1?v:v==null?'':Q(v)?v:v?'TRUE':'FALSE';
return+v.toPrecision(15)+'';};
const U=v=>{
if(r(v)==0)return v!==0;
if(r(v)==2)return v==null?false:Q(v)?v:v;
const u=v.toUpperCase();
return u=='TRUE'?true:u=='FALSE'?false:V;};
const r=v=>v===+v?0:v==''+v?1:2;
const z=(a,b)=>{
if(a==null)a=[0,'',false][r(b)];
if(b==null)b=[0,'',false][r(a)];
const p=r(a),q=r(b);
if(p!==q)return p<q?-1:1;
if(p==1){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0;};
const w=(c,r)=>{
const x=M[r*32+c];
if(x==null)return null;
if(!x.a)return x.v;
if(x.ci)return C;
if(x.v!=null)return x.v;
let j=st.indexOf(x);
if(j>=0){for(;j<st.length;)st[j++].ci=1;return C;}
st.push(x);
b(x.a);
if(x.ci){st.pop();return C;}
x.v=e(x.a);if(x.v==null)x.v=0;
st.pop();
return x.v;};
const y=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const j=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(w(c,r));return o;};
const ns=a=>{
const o=[];
for(const x of a){
const q=y(x);
if(q){for(const v of j(q)){if(Q(v))return v;if(r(v)==0)o.push(v);}}
else{const v=N(e(x));if(Q(v))return v;o.push(v);}}
return o;};
const u=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x==null||v==null||Q(x)||Q(v)||r(x)!=r(v))continue;
const o=z(x,v);
if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return k;f=k;}
else if(t)break;}
return f;};
const h=v=>Q(v)?v:Math.trunc(v);
const d=(a,l,h)=>a.length>=l&&a.length<=h;
const H=(a,f)=>{const x=ns(a);return Q(x)?x:f(x);};
const S=x=>x.reduce((s,v)=>s+v,0);
const s=(a,lf)=>{
if(!d(a,1,2))return V;
const t=T(e(a[0]));
if(Q(t))return t;
const n=a.length==2?h(N(e(a[1]))):1;
if(Q(n))return n;
if(n<0)return V;
return lf?t.slice(0,n):n?t.slice(-n):'';};
const p=(a,k)=>{
if(!d(a,1,1))return V;
let n=N(e(a[0]));
if(Q(n)||(n=h(n))<61||n>2958465)return Q(n)?n:G;
const g=new Date((n-25569)*864e5);
return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k];};
const FN={
SUM:a=>H(a,x=>i(S(x))),
AVERAGE:a=>H(a,x=>x.length?i(S(x)/x.length):D),
MIN:a=>H(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
MAX:a=>H(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
COUNT:a=>{let n=0;for(const x of a){const q=y(x);if(q){for(const v of j(q))if(r(v)==0)n++;}else{const v=e(x);if(r(v)==0)n++;else if(v===!0||v===!1||r(v)==1&&!Q(N(v)))n++;}}return n;},
IF:a=>{if(!d(a,2,3))return V;const c=U(e(a[0]));if(Q(c))return c;if(c)return e(a[1]);return a.length==3?e(a[2]):false;},
VLOOKUP:a=>{if(!d(a,3,4))return V;const v=e(a[0]);if(Q(v))return v;if(v==null)return A;const q=y(a[1]);if(!q)return V;const c=h(N(e(a[2]))),p=a.length==4?U(e(a[3])):true;if(Q(c))return c;if(Q(p))return p;if(c<1||c>q[3]-q[1]+1)return c<1?V:R;const k=u(v,j([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return A;return w(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(!d(a,2,3))return V;const q=y(a[0]);if(!q)return V;let r=h(N(e(a[1])));if(Q(r))return r;let c=1;if(a.length==3){c=h(N(e(a[2])));if(Q(c))return c;}else if(q[2]==q[4]&&q[3]>q[1])c=r,r=1;if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return r<1||c<1?V:R;return w(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(!d(a,2,3))return V;const v=e(a[0]);if(Q(v))return v;if(v==null)return A;const q=y(a[1]);if(!q)return V;let t=1;if(a.length==3){t=h(N(e(a[2])));if(Q(t))return t;t=Math.sign(t);}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=u(v,j(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=y(x);for(const v of q?j(q):[e(x)]){const t=T(v);if(Q(t))return t;s+=t;}}return s;},
LEFT:a=>s(a,true),
RIGHT:a=>s(a,false),
LEN:a=>{if(!d(a,1,1))return V;const t=T(e(a[0]));return Q(t)?t:t.length;},
DATE:a=>{if(!d(a,3,3))return V;const p=a.map(x=>h(N(e(x))));for(const v of p)if(Q(v))return v;if(p[0]<1900||p[0]>9999)return G;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:G;},
YEAR:a=>p(a,0),
MONTH:a=>p(a,1),
DAY:a=>p(a,2)};
const K=[n=>n[1],n=>w(n[1],n[2]),()=>V,()=>E,n=>(FN[n[1]]||(_=>E))(n[2]),n=>bn(n[1],e(n[2]),e(n[3])),n=>{const v=e(n[2]);if(n[1]=='+')return v;const x=N(v);return Q(x)?x:x==0?0:-x;},n=>{const x=N(e(n[1]));return Q(x)?x:x/100;}];
const e=n=>K[n[0]](n);
function bn(op,a,b){
if(op=='&'){const s=T(a);if(Q(s))return s;const t=T(b);return Q(t)?t:s+t;}
if(op[0]>'/'&&op[0]!='^'){
if(Q(a))return a;
if(Q(b))return b;
const o=z(a,b);
return o?o<0?op[0]=='<':op[0]=='>'||op=='<>':op[1]=='='||op=='=';}
const x=N(a);
if(Q(x))return x;
const y=N(b);
if(Q(y))return y;
if(op!='^')return op=='+'?i(x+y):op=='-'?i(x-y):op=='*'?i(x*y):y==0?D:i(x/y);
if(x==0)return y==0?G:y<0?D:0;

const p=x**y;
return p!=p?G:i(p);}
const fm=v=>Q(v)?v.e:v===!0||v===!1?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':''+v;
return L.map(x=>x.ref+'\t'+fm(w(x.c,x.r))+'\n').join('');}
for(const id of f.readdirSync(I)){const o=O+'/'+id,p=I+'/'+id;f.mkdirSync(o,{recursive:!0});f.writeFileSync(o+'/values.txt',Z(''+f.readFileSync(p+'/workbook.txt')));}
