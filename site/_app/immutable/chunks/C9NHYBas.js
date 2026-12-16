var El=Object.defineProperty;var _r=n=>{throw TypeError(n)};var Tl=(n,e,o)=>e in n?El(n,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):n[e]=o;var Sr=(n,e,o)=>Tl(n,typeof e!="symbol"?e+"":e,o),Aa=(n,e,o)=>e.has(n)||_r("Cannot "+o);var zs=(n,e,o)=>(Aa(n,e,"read from private field"),o?o.call(n):e.get(n)),Do=(n,e,o)=>e.has(n)?_r("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,o),Na=(n,e,o,r)=>(Aa(n,e,"write to private field"),r?r.call(n,o):e.set(n,o),o),Er=(n,e,o)=>(Aa(n,e,"access private method"),o);import"./CWj6FrbW.js";import"./9dBM4cHm.js";import{s as xt,a as Jn,o as is,e as Q,c as or,d as an,j as mi}from"./CLhnmxEA.js";import{h as Al,d as Nl,bv as Pl,c as Ml,k as ao,u as rt,p as Ge,L as u,O as p,au as d,J as W,a as m,b as We,f as S,C as x,N as s,F as Z,G as t,I as Rn,K as c,A as fn,B as Gt,as as So,av as as,at as Oe,bw as Ve,aN as Le,$ as Ws,aQ as rn,aw as fs,aM as ls,bc as Cl,M as xn,aA as Ha,bx as $o}from"./Igep7Oju.js";import{b as ia}from"./CPwLOqZt.js";import{p as v,s as ft,a as Hn}from"./DDA767cf.js";import{i as K}from"./BsCCmA56.js";import{a as Dl,s as ar}from"./Dfqj_M2V.js";import{h as Rl}from"./D2UljNpk.js";import{a as H,s as Pt,r as rs,b as ne,f as zl,e as Tr,c as Fl}from"./BvVO4YU2.js";import{b as Ae}from"./BlINimc2.js";import{i as _n}from"./CWnfk1lg.js";/* empty css        */import{v as Ao,a as Ba,g as gi,d as Ll}from"./Cx5l-pIF.js";import{e as In,i as ys}from"./BD4aQ1Yf.js";import{a as wo,d as so,g as la,M as Ar,h as Nr,i as Ka,n as Ol,N as $l,j as Il,b as Pa,f as Pr,p as Hl}from"./qnSbyyRQ.js";import{a as As,b as bi}from"./COdZlRFX.js";import{C as Un,b as go,c as Mr,h as Bl,t as qa,S as Kl,a as ql,N as Ul}from"./EPHgKgjg.js";import{w as $e,g as ve,d as ro}from"./DFGlBQJG.js";import{a as rr,c as sa,f as Gl,g as Wl,h as jl,d as Ua,i as Vl,j as Yl,r as Ma,k as Cr,m as Ql,n as Xl,o as Jl,q as Zl,t as tc,u as ec,v as nc,w as sc,x as Dr,y as oc,z as ac,p as rc,A as ic,B as lc,C as cc}from"./C9fH8bUO.js";import{n as Eo}from"./AfN24mnf.js";import{d as ga,f as pc,i as dc}from"./Bej5v-hA.js";import{s as vs}from"./B8d_9_dL.js";import{a as ko,c as ba,o as uc,b as yi,r as Ga,d as Wa,e as Rr,f as hc,u as fc,g as vc,h as zr,j as Fr,k as Xo,l as Ca,m as Da,n as mc,p as gc,q as bc,t as yc}from"./D1PTrzVH.js";import{p as Ko,b as qo}from"./Cz_mjblQ.js";import{D as wi,E as ja,F as oa,G as wc,H as kc,J as xc,K as _c,L as Sc,M as Ec,N as Tc,O as Ac,P as Lr,Q as Nc,R as Pc,T as Mc,U as Cc,V as Or,W as Dc,X as Rc,Y as zc,Z as Fc,_ as $s,$ as $r,a0 as Lc,j as Oc,b as Ra,k as $c,a1 as no,r as Ic,a2 as Hc,a3 as Bc}from"./CBbv4ZQn.js";import{r as ya,a as ki,b as Kc}from"./Wk6ntuYn.js";import{a as qc}from"./VDE4dk43.js";import{c as ir,e as Uc,i as xi,s as aa,p as Gc,a as Wc,b as jc,d as Vc}from"./D_QNEt50.js";import{p as Yc,b as Ir,a as qs}from"./DtdWeuj_.js";import{b as xo}from"./Bk1OUcXc.js";import{f as Qc,C as Xc,e as Jc,L as Hr,s as Zc,b as tp,p as ep,i as np,j as sp,k as op,l as ap}from"./DiyAssUN.js";import{S as rp,b as ip,d as lp,f as Br,a as _i,l as cp,e as pp,M as dp}from"./qyY91Cz4.js";import{b as Us}from"./Cm14rxGd.js";import{m as Kr,b as up,a as lr,d as hp,e as fp,f as qr,g as ca,D as Si,h as Ei,i as Ti,j as Ai,l as Bs,o as Va,p as Ni,q as Pi,r as Ur,t as Mi,u as pa,v as Ci,w as Ya,x as vp,y as mp,z as gp,A as za,B as bp,C as yp,E as wp,S as kp,F as xp,G as _p,H as Sp,I as Ep,J as Tp,k as Ap,K as Np,L as Pp,M as Mp,N as Cp,O as Dp,P as Rp,Q as zp,R as Fp}from"./XisnDPf9.js";import{B as Lp}from"./DAXZ5mLB.js";function Di(n){return function(...e){var o=e[0];o.target===this&&(n==null||n.apply(this,e))}}function hn(n){return function(...e){var o=e[0];return o.stopPropagation(),n==null?void 0:n.apply(this,e)}}function cr(n){return function(...e){var o=e[0];return o.preventDefault(),n==null?void 0:n.apply(this,e)}}const Op=Symbol("NaN");function Gr(n,e,o){Al&&Nl();var r=new Lp(n),a=!Pl();Ml(()=>{var i=e();i!==i&&(i=Op),a&&i!==null&&typeof i=="object"&&(i={}),r.ensure(i,o)})}var Gs,_o,Bo,va,Ri;const ma=class ma{constructor(e){Do(this,va);Do(this,Gs,new WeakMap);Do(this,_o);Do(this,Bo);Na(this,Bo,e)}observe(e,o){var r=zs(this,Gs).get(e)||new Set;return r.add(o),zs(this,Gs).set(e,r),Er(this,va,Ri).call(this).observe(e,zs(this,Bo)),()=>{var a=zs(this,Gs).get(e);a.delete(o),a.size===0&&(zs(this,Gs).delete(e),zs(this,_o).unobserve(e))}}};Gs=new WeakMap,_o=new WeakMap,Bo=new WeakMap,va=new WeakSet,Ri=function(){return zs(this,_o)??Na(this,_o,new ResizeObserver(e=>{for(var o of e){ma.entries.set(o.target,o);for(var r of zs(this,Gs).get(o.target)||[])r(o)}}))},Sr(ma,"entries",new WeakMap);let Qa=ma;var $p=new Qa({box:"border-box"});function yo(n,e,o){var r=$p.observe(n,()=>o(n[e]));ao(()=>(rt(()=>o(n[e])),r))}function Ip(n){return typeof n!="string"?"":n.replace(/\/+$/,"").split("/").pop()??""}const Hp=n=>!Number.isFinite(n)||n<=0?0:n>=1?1:n;function Bp(n,e){const o=Array.isArray(n)?n.filter(f=>!!f&&typeof f=="object"):[],r=Ao(o),a=r.length,i=typeof e=="string"?e:"",l=i?r.findIndex(f=>f.path===i):-1;if(l<0)return{index:-1,position:0,total:a,fraction:0,present:!1};const g=l+1;return{index:l,position:g,total:a,fraction:Hp(g/a),present:!0}}var Kp=S('<div class="copyright svelte-1ltucza"><span class="text svelte-1ltucza"> </span> <span class="hover-text svelte-1ltucza"><a target="_blank">Copyright <b> </b> </a></span></div>');function qp(n,e){Ge(e,!1);let o=v(e,"name",24,()=>Ba.copyright.name),r=v(e,"url",24,()=>Ba.copyright.url),a=v(e,"year",24,()=>new Date().getFullYear().toString());_n();var i=Kp(),l=u(i),g=u(l);p(l);var f=d(l,2),N=u(f),y=d(u(N)),j=u(y);p(y);var L=d(y);p(N),p(f),p(i),W(()=>{xt(g,`© ${o()??""} ${a()??""}`),H(N,"href",r()),xt(j,`${o()??""} <${r()??""}>`),xt(L,` ${a()??""}`)}),m(n,i),We()}const Up=/<(script|style)\b[\s\S]*?<\/\1>/gi,Gp=/<!--[\s\S]*?-->/g,Wp=/\{[^{}]*\}/g,jp=/<[^>]+>/g,Vp=/\s+/g,Yp={"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&#39;":"'","&nbsp;":" "};function Qp(n){if(typeof n!="string")return"";let e=n.replace(Up," ").replace(Gp," ").replace(Wp," ").replace(jp," ");for(const[o,r]of Object.entries(Yp))e=e.split(o).join(r);return e.replace(Vp," ").trim()}function Xp(n){const e={};for(const[o,r]of Object.entries(n??{})){if(typeof o!="string")continue;const a=o.match(/\/src\/routes\/(.+)\/([^/]+)\/\+page\.svelte$/);if(!a)continue;const i=a[2];if(!i||!i.endsWith(".html"))continue;const l=a[1].replace(/\/\([^/]+\)/g,"").replace(/^\([^/]+\)\//,"").replace(/\/{2,}/g,"/").replace(/^\/+|\/+$/g,"");if(!l||l.startsWith("_"))continue;const g=l.replace(/\//g,"-");(e[g]??(e[g]={}))[i]=Qp(r)}return e}function Jp(n,e,o=48){if(typeof n!="string"||!e)return"";const r=n.toLowerCase().indexOf(e.toLowerCase());if(r<0)return"";const a=Math.max(0,r-o),i=Math.min(n.length,r+e.length+o),l=a>0?"…":"",g=i<n.length?"…":"";return`${l}${n.slice(a,i).trim()}${g}`}function Zp(n){return typeof n!="string"?"":n.replace(/\.html?$/i,"")}function zi(n,e){const o=(typeof e=="string"?e:"").trim().toLowerCase();if(!o)return[];const r=[];for(const a of n??[]){if(!a)continue;const i=typeof a.title=="string"?a.title:"",l=typeof a.text=="string"?a.text:"",g=Zp(a.path),f=Number.isFinite(a.number)?a.number:void 0;i.toLowerCase().includes(o)?r.push({path:a.path,title:i,snippet:"",where:"title",number:f}):g.toLowerCase().includes(o)?r.push({path:a.path,title:i,snippet:a.path,where:"path",number:f}):f!=null&&String(f).includes(o)?r.push({path:a.path,title:i,snippet:`#${f}`,where:"number",number:f}):l.toLowerCase().includes(o)&&r.push({path:a.path,title:i,snippet:Jp(l,o),where:"body",number:f})}return r}function Fi(n,e,o){const r=Number.isFinite(o)?Math.floor(o):0;if(r<=0)return-1;const a=Number.isFinite(e)?Math.floor(e):0,i=Number.isFinite(n)?Math.floor(n):-1;return i<0||i>=r?a<0?r-1:0:((i+a)%r+r)%r}const td=`<!-- Framework route — the code lives in $lib/framework (shipped in @geekpresent/core).
     This stub only puts it at its URL; a project using the package has the same file. -->
<script lang="ts">
	import HandoutPage from '@geekpresent/core/framework/HandoutPage.svelte';

	export let data: { deck: string };
<\/script>

<HandoutPage {data} />
`,ed=`<!--
  7 · anywhere — export just what the vars file names, then run from that file with no store.

  The session is real \`folio\` output from demos/ep001/capture.sh (a sandbox store, fake values).
  The export's long report is cut to two of its lines, and its questions (how to lock the file,
  then gpg's passphrase, twice) are left out: the capture gives the passphrase on fd 3.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
<\/script>

<Shot kicker="another machine" title="Take it anywhere" size={110}>
	<Steps>
		<p class="punch" style="font-size: 45px">Securely export items and use elsewhere.</p>
		<div class="leg">
			<StepTerminal
				{...pace}
				autoplay
				title="💻 your laptop"
				style="--terminal-ok: #00b356; font-size: 0.72em"
				lines={[
					{ cmd: 'folio export -s --vars app2.vars \\\\' },
					{ cmd: '    -o app2.folio', cont: true },
					{ out: '✓ Items: 3 (texts: 1, secrets: 2)', tone: 'ok' },
					{ out: '✓ File: app2.folio', tone: 'ok' }
				]}
			/>
		</div>
		<div class="hop">↓ <code>app2.folio</code> — one encrypted file</div>
		<div class="leg">
			<StepTerminal
				{...pace}
				title="☁️ a server, or a cloud booth — no store"
				style="font-size: 0.72em"
				lines={[
					{ cmd: 'folio exec -s --from app2.folio \\\\' },
					{ cmd: '    --vars app2.vars -- deploy.sh', cont: true },
					{ out: '==| Super Cool App -- Deployment |==' },
					{ out: 'Parameter check:' },
					{ out: ' GH_TOKEN : ✅ Given' },
					{ out: ' DB_URL   : ✅ pg://app:###@12.34.56.7/app' },
					{ out: ' LOG_LEVEL: info' },
					{ out: '...' },
					{ out: '--| Deploying is completed |--' }
				]}
			/>
		</div>
		<ul class="never" style="margin-top: 0px; margin-bottom: 10px">
			<li>Export directly to encrypted folio file.</li>
			<li>Inject directly from the folio file</li>
		</ul>
	</Steps>
</Shot>

<Note>
	<p>You can export your items to an encrypted 'folio; file.</p>
	<p>You can send them anywhere.</p>
	<p>And use it as just like a local item store.</p>
</Note>

<style>
	/* A wrapper keeps each console its own size: a bare one in the slide body stretches. */
	.leg {
		display: flex;
		flex-direction: column;
	}
	.hop {
		color: var(--ep-accent);
		font-size: 40px;
		text-align: center;
	}
	.punch {
		margin: 0;
		font-size: 52px;
		font-weight: 700;
		text-align: center;
	}
</style>
`,nd=`<!--
  5b · exec-multiple — name a folder and every item under it becomes a variable; --names shows
  which variable gets which item, reading no value. One item: ../exec.html.

  The session is real \`folio\` output from demos/ep001/capture.sh (a sandbox store, fake values).
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
<\/script>

<Shot kicker="use several" title="A whole folder." size={120}>
	<Steps>
		<div class="map">
			<code>gh</code>
			<span class="arrow">→</span>
			<div class="vars">
				<code class="s">GH_TOKEN</code>
				<code class="t">GH_USER</code>
			</div>
		</div>
		<StepTerminal
			{...pace}
			autoplay
			title="EnvFolio"
			style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.8em"
			lines={[
				{ cmd: '# Use every items in a folder', tone: 'comment' },
				{ cmd: 'folio exec -s gh \\\\' },
				{ cmd: "    -- sh -c 'env | grep GH_'", cont: true },
				'GH_TOKEN=ghp_DEMO0000fake0000token',
				'GH_USER=demo@example.com',
				{ cmd: '' },
				{ cmd: '# See which is which, dryrun', tone: 'comment' },
				{ cmd: 'folio exec --names -s gh \\\\' },
				{ cmd: '    -- gh repo list', cont: true },
				{ lead: 'GH_TOKEN <- ', out: '🔑gh/token', tone: 'warn' },
				{ lead: 'GH_USER  <- ', out: '📄gh/user', tone: 'ok' }
			]}
		/>
		<ul class="never">
			<li>A folder brings every item under it</li>
			<li>
				<code>--names</code> shows where each variable comes from — nothing is read, nothing runs
			</li>
		</ul>
		<p></p>
	</Steps>
</Shot>

<Note>
	<p>Specify the folder and get every keys under it.</p>
	<p>Link in this case, <code>\`gh\`</code> is a folder containing these two items.</p>
	<p>You can organize your items in group for quick grabs.</p>
</Note>

<style>
	.map {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 30px;
		font-size: 64px;
		font-weight: 700;
	}
	.arrow {
		color: var(--ep-accent);
	}
	.vars {
		display: flex;
		flex-direction: column;
	}
	.never {
		margin: 0;
		padding-left: 1.1em;
		font-size: 42px;
	}
	.never li + li {
		margin-top: 12px;
	}
</style>
`,sd=`<!--
  5 · exec — one item becomes a variable for one command: the naming rule, or a name you
  pick (VAR=<name>); secrets only with --secrets. Several items: ../exec-multiple.html.

  The session is real \`folio\` output from demos/ep001/capture.sh (a sandbox store, fake values).
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
<\/script>

<Shot kicker="use them" title="<code>folio exec</code>" size={120}>
	<Steps>
		<p style="margin-bottom: 0px">
			Your command directly gets the secrets. Never shown on screen or saved to a file.
		</p>
		<div class="syntax">
			<div class="tag">▶ usage</div>
			<code class="form"
				>folio exec <span class="s">[-s]</span> &lt;item&gt;… <span class="sep">--</span> &lt;command&gt;</code
			>
			<div>each item → a variable, for <b>that one command</b></div>
		</div>
		<div class="naming">
			<div class="map">
				<code class="s">gh/token</code>
				<span class="arrow">→</span>
				<code>GH_TOKEN</code>
			</div>
			<div class="rule"><code>/</code> becomes <code>_</code>, then UPPERCASE</div>
		</div>
		<StepTerminal
			{...pace}
			autoplay
			title="EnvFolio"
			style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.8em; margin-bottom: 0px"
			lines={[
				{ cmd: '# Use an item as a variable', tone: 'comment' },
				{ cmd: 'folio exec -s gh/token \\\\' },
				{ cmd: "-- sh -c 'echo \${GH_TOKEN}'", cont: true },
				'ghp_DEMO0000fake0000token',
				{ cmd: '# Or pick its name', tone: 'comment' },
				{ cmd: 'folio exec -s GITHUB_TOKEN=gh/token \\\\' },
				{ cmd: "-- sh -c 'echo \${GITHUB_TOKEN}'", cont: true },
				'ghp_DEMO0000fake0000token'
			]}
		/>
		<p style="margin-top: 0px; margin-bottom: 0px">
			-s|--secrets : include secrets in the injection.
		</p>
	</Steps>
</Shot>

<Note>
	<p>
		When needed, it converts the item into an environmental variable and inject directly to the
		command.
	</p>
	<p>The conversion rule is just to change slash to underscore and uppercase the wholething.</p>
	<p>So the command gets it directly -- not showing on screen or saved to file.</p>
</Note>

<style>
	/* The usage card: the same card as texts-and-secrets' text/secret kinds. */
	.syntax {
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-top: 10px solid var(--ep-accent);
		border-radius: 18px;
		padding: 26px 28px;
		font-size: 36px;
	}
	.tag {
		margin-bottom: 8px;
		color: var(--ep-accent);
		font:
			700 44px 'Fira Code',
			monospace;
	}
	.form {
		display: block;
		margin-bottom: 14px;
		font-size: 36px;
		white-space: nowrap;
	}
	.sep {
		color: var(--ep-accent);
	}
	.naming {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
	}
	.map {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 30px;
		font-size: 64px;
		font-weight: 700;
	}
	.arrow {
		color: var(--ep-accent);
	}
	.rule {
		color: var(--ep-dim);
		font-size: 38px;
	}
	.rule code {
		color: var(--ep-fg);
	}
</style>
`,od=`<!--
  9 · get-it — the call to action: the GitHub release, Homebrew or the install script (README
  _Install_); then the article, all episodes and the README. The Note is as recorded.
-->
<script>
	import { base } from '$app/paths';
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import QRCode from '@geekpresent/core/components/QRCode.svelte';
<\/script>

<Shot>
	<div class="hero">
		<img class="logo" src="{base}/logo-dark.svg" alt="EnvFolio logo" />
		<div class="name"><b>Env</b>Folio</div>
	</div>
	<div class="where">
		<div class="label">Get it on GitHub</div>
		<code class="url">github.com/NawaMan/EnvFolio</code>
	</div>
	<div class="qr">
		<QRCode value="https://github.com/NawaMan/EnvFolio/releases/latest" size={300} />
	</div>
	<div class="where">
		<div class="label">or with Homebrew, or the install script</div>
		<div class="install">
			<code class="brew"><span class="prompt">$</span> brew install nawaman/tap/folio</code>
			<a href="https://github.com/NawaMan/EnvFolio#install"
				><code class="brew"><span class="prompt">$</span> curl -fsSL …/install.sh | bash</code></a
			>
		</div>
	</div>
	<p class="punch">Keep your secrets</p>
	<p class="punch">out of plain sight.</p>
	<p class="more">
		<a href="{base}/ep001-envfolio-intro-article">The article</a> ·
		<a href="{base}/">All episodes</a>
		·
		<a href="https://github.com/NawaMan/EnvFolio#readme">README</a>
	</p>
</Shot>

<Note>
	<p>Get EnvFolio now.</p>
	<p>From GitHub, or with Homebrew.</p>
	<p>and Keep your secrets out of plain sight.</p>
</Note>

<style>
	.hero {
		text-align: center;
	}
	.logo {
		display: block;
		width: 220px;
		height: 220px;
		margin: 0 auto 30px;
	}
	.name {
		font-size: 170px;
		font-weight: 300;
		line-height: 1;
	}
	.name b {
		font-weight: 800;
	}
	.where {
		text-align: center;
	}
	.label {
		color: var(--ep-dim);
		font-size: 40px;
	}
	.url {
		font-size: 50px;
	}
	/* The install line, as a one-line terminal: the deck's panel, a green prompt. */
	.brew {
		display: inline-block;
		margin-top: 10px;
		padding: 14px 28px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		font-size: 42px;
	}
	.prompt {
		color: #00b356;
	}
	.install {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
	}
	.install a {
		color: inherit;
		text-decoration: none;
	}
	.qr {
		display: flex;
		justify-content: center;
	}
	.punch {
		margin: 0;
		font-size: 54px;
		font-weight: 700;
		text-align: center;
	}
	.more {
		margin: 0;
		color: var(--ep-dim);
		font-size: 36px;
		text-align: center;
	}
	.more a {
		color: var(--ep-accent);
	}
</style>
`,ad=`<!--
  3 · meet — the name, what it does in one line, and that it hands them over directly.
-->
<script>
	import { base } from '$app/paths';
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<Shot kicker="meet">
	<div class="hero">
		<img class="logo" src="{base}/logo-dark.svg" alt="EnvFolio logo" />
		<div class="name"><b>Env</b>Folio</div>
		<code class="cmd">$ folio</code>
	</div>
	<p class="line">
		Your <span class="t">texts</span> and <span class="s">secrets</span> in one store<br />
		handed to a program <b>directly</b>.
	</p>
	<p class="line">
		<b>Secure</b> while <b>Portable</b>.
	</p>
</Shot>

<Note>
	<p>Meet EnvFolio.</p>
	<p>A small command-line tool that keeps your texts and your secrets</p>
	<p>-- Secure while Portable</p>
</Note>

<style>
	.hero {
		text-align: center;
	}
	.logo {
		display: block;
		width: 280px;
		height: 280px;
		margin: 0 auto 30px;
	}
	.name {
		font-size: 190px;
		font-weight: 300;
		line-height: 1;
		letter-spacing: -0.02em;
	}
	.name b {
		font-weight: 800;
	}
	.cmd {
		display: inline-block;
		margin-top: 50px;
		padding: 14px 36px;
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		background: var(--ep-panel);
		color: #00b356;
		font-size: 56px;
	}
	.line {
		margin: 0;
		font-size: 50px;
		text-align: center;
	}
	.stable {
		margin: 0;
		color: var(--ep-dim);
		font-size: 38px;
		text-align: center;
	}
</style>
`,rd=`<!--
  1 · problem — the token in plain text, in the three places it usually is.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<Shot kicker="quick question" title="Where are your secrets right now?" size={120}>
	<p class="punch">In files as plain text?<br />On every machine?</p>
	<div class="spots">
		<div class="spot">
			<div class="where"><code>.env</code></div>
			<code class="leak">GH_TOKEN=ghp_DEMO0000…</code>
		</div>
		<div class="spot">
			<div class="where"><code>~/.bashrc</code></div>
			<code class="leak">export AWS_SECRET=…</code>
		</div>
		<div class="spot">
			<div class="where"><code>~/.bash_history</code></div>
			<code class="leak">curl -H "Authorization: …"</code>
		</div>
	</div>
</Shot>

<Note>
	<p>Where are your secret credentials right now?</p>
	<p>Are they in plain text in some files.</p>
</Note>

<style>
	.spots {
		display: flex;
		flex-direction: column;
		gap: 28px;
	}
	.spot {
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-bad);
		border-radius: 14px;
		padding: 26px 32px;
	}
	.where {
		color: var(--ep-dim);
		font-size: 34px;
	}
	.leak {
		display: block;
		margin-top: 8px;
		color: var(--ep-bad);
		font-size: 38px;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.punch {
		margin: 0;
		font-size: 60px;
		font-weight: 700;
		text-align: center;
	}
</style>
`,id=`<!--
  2 · spread — the same .env, copied into every place you work.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';

	const places = [
		{ icon: '💻', name: 'your laptop' },
		{ icon: '📦', name: 'a container' },
		{ icon: '☁️', name: 'a cloud dev box' },
		{ icon: '🤖', name: 'an AI agent' }
	];
<\/script>

<Shot kicker="the problem" title="... everywhere." size={110}>
	<div class="grid">
		{#each places as p}
			<div class="place">
				<div class="icon">{p.icon}</div>
				<div class="name">{p.name}</div>
				<code class="env">.env</code>
			</div>
		{/each}
	</div>
	<p class="punch">Plain-text secrets go wherever you use them.</p>
</Shot>

<Note>
	<p>...and everywhere.</p>
</Note>

<style>
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 28px;
	}
	.place {
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 18px;
		padding: 34px 20px;
		text-align: center;
	}
	.icon {
		font-size: 96px;
		line-height: 1.1;
	}
	.name {
		margin: 10px 0 18px;
		font-size: 38px;
	}
	.env {
		display: inline-block;
		padding: 6px 18px;
		border-radius: 10px;
		background: color-mix(in srgb, var(--ep-bad) 18%, transparent);
		color: var(--ep-bad);
		font-size: 34px;
	}
	.punch {
		margin: 0;
		font-size: 56px;
		font-weight: 700;
		text-align: center;
	}
</style>
`,ld=`<!--
  4 · texts-and-secrets — the two kinds of item, and \`folio ls\` showing both.

  The session is real \`folio\` output from demos/ep001/capture.sh (a sandbox store, fake values).
  On a screen \`folio ls\` marks a text 📄 and a secret 🔑; on a Terminal, tone \`ok\` is a TEXT
  (teal) and \`warn\` a SECRET (amber), as \`folio\` colours them green and yellow.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
<\/script>

<Shot
	kicker="two kinds of item"
	title="<span class='t'>Texts</span> & <span class='s'>secrets</span>"
	size={110}
>
	<Steps>
		<div class="kinds">
			<div class="kind t-kind">
				<div class="tag">📄 text</div>
				<div>stored plain, <b>signed</b></div>
				<code>folio text …</code>
			</div>
			<div class="kind s-kind">
				<div class="tag">🔑 secret</div>
				<div><b>encrypted</b></div>
				<code>folio secret …</code>
			</div>
		</div>
		<StepTerminal
			{...pace}
			autoplay
			title="EnvFolio"
			style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.95em"
			lines={[
				{ cmd: 'folio ls' },
				{ out: 'EnvFolio Store', tone: 'muted' },
				{ lead: '├── ', out: 'aws', tone: 'dir' },
				{ lead: '│   └── ', out: '📄region', tone: 'ok' },
				{ lead: '├── ', out: 'db', tone: 'dir' },
				{ lead: '│   ├── ', out: '🔑pass', tone: 'warn' },
				{ lead: '│   └── ', out: '📄user', tone: 'ok' },
				{ lead: '├── ', out: 'gh', tone: 'dir' },
				{ lead: '│   ├── ', out: '🔑token', tone: 'warn' },
				{ lead: '│   └── ', out: '📄user', tone: 'ok' },
				{ lead: '└── ', out: 'git', tone: 'dir' },
				{ lead: '    └── ', out: '📄user_name', tone: 'ok' }
			]}
		/>
	</Steps>
</Shot>

<Note>
	<p>It can store plain texts and encrypted secrets.</p>
	<p>Because your applications need both.</p>
</Note>

<style>
	.kinds {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 24px;
	}
	.kind {
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 18px;
		padding: 26px 28px;
		font-size: 38px;
	}
	.t-kind {
		border-top: 10px solid var(--ep-text);
	}
	.s-kind {
		border-top: 10px solid var(--ep-secret);
	}
	.tag {
		font:
			700 44px 'Fira Code',
			monospace;
		margin-bottom: 8px;
	}
	.t-kind .tag {
		color: var(--ep-text);
	}
	.s-kind .tag {
		color: var(--ep-secret);
	}
	.kind code {
		display: block;
		margin-top: 14px;
		color: var(--ep-dim);
		font-size: 32px;
	}
</style>
`,cd=`<!--
  8 · trust — one bash script, small dependencies, backup and restore, readable.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';

	const facts = [
		{ big: '1', small: 'bash script' },
		{ big: 'pass · gpg · git', small: 'and a few standard tools' },
		{ big: 'backup / restore', small: 'the whole store, key included — take it anywhere' }
	];
<\/script>

<Shot kicker="why trust it" title="One script you can read." size={110}>
	<div class="facts">
		{#each facts as f}
			<div class="fact">
				<div class="big">{f.big}</div>
				<div class="small">{f.small}</div>
			</div>
		{/each}
	</div>
	<p class="punch">Read every line. See that no secret goes where it shouldn't.</p>
	<p class="punch">
		No lock-in: <a href="https://www.passwordstore.org/">\`<code>pass</code>\`</a> opens your secrets; texts
		are plain files.
	</p>
</Shot>

<Note>
	<p>EnvFolio is one bash script so there is nothing to hide -- look at the code.</p>
	<p>It needs only a few standard dependencies like pass, gpg, and git.</p>
	<p>Is secret store is readable by \`pass\` so you can always fall back to that.</p>
	<p>It also has built-in backup and restore feature so you don't loose your items.</p>
</Note>

<style>
	.facts {
		display: flex;
		flex-direction: column;
		gap: 24px;
	}
	.fact {
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 18px;
		padding: 26px 34px;
	}
	.big {
		color: var(--ep-accent);
		font-size: 66px;
		font-weight: 800;
		line-height: 1.1;
	}
	.small {
		color: var(--ep-dim);
		font-size: 36px;
	}
	.punch {
		margin: 0;
		font-size: 46px;
		font-weight: 700;
		text-align: center;
	}
</style>
`,pd=`<!--
  6 · vars — a vars file says where each value comes from; it holds no secret, so commit it.

  The session is real \`folio\` output from demos/ep001/capture.sh (a sandbox store, fake values).
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
<\/script>

<Shot kicker="for a project" title="Write it once." size={120}>
	<Steps>
		<p class="punch">Specify what items are needed in a file.</p>
		<div class="file">
			<div class="fname">app.vars <span>· committed with the code</span></div>
			<pre><code
					>GH_TOKEN=<span class="s">@&#123;gh/token&#125;</span>
DB_URL=pg://<span class="t">@&#123;db/user&#125;</span>:<span class="s">@&#123;db/pass&#125;</span
					>@<span class="env">$&#123;DB_HOST&#125;</span>/app
LOG_LEVEL=info</code
				></pre>
		</div>
		<StepTerminal
			{...pace}
			autoplay
			title="EnvFolio"
			style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.72em"
			lines={[
				{ cmd: 'folio exec -s --vars app.vars -- deploy.sh' },
				{ out: '==| Super Cool App -- Deployment |==' },
				{ out: 'Parameter check:' },
				{ out: [' GH_TOKEN : ✅ Given'] },
				{ out: ' DB_URL   : ✅ pg://app:###@12.34.56.7/app' },
				{ out: ' LOG_LEVEL: info' },
				{ out: 'Deployment will now start ...' },
				{ out: '...' },
				{ out: '--| Deploying is completed |--' }
			]}
		/>
		<p class="punch">No secrets inside. No code inside.</p>
		<dl class="legend">
			<dt><code class="t">@&#123;name&#125;</code></dt>
			<dd>a text or secret from the store</dd>
			<dt><code class="env">$&#123;NAME&#125;</code></dt>
			<dd>from the running shell environment</dd>
			<dt><code>…:-<i>fallback</i></code></dt>
			<dd>if unset or missing: <code>@&#123;gh/token:-none&#125;</code></dd>
			<dt><code class="t">@&#123;folder/*&#125;</code></dt>
			<dd>every item under a folder</dd>
		</dl>
		<br />
	</Steps>
</Shot>

<Note>
	<p>You can list the items you want in a file and EnvFolio will pupolate them at use.</p>
</Note>

<style>
	.file {
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		overflow: hidden;
		/* Its whole height: the Terminal below fills the column and would squeeze it. */
		flex-shrink: 0;
	}
	.fname {
		padding: 14px 26px;
		border-bottom: 2px solid var(--ep-line);
		font:
			600 32px 'Fira Code',
			monospace;
	}
	.fname span {
		color: var(--ep-dim);
		font:
			400 28px system-ui,
			sans-serif;
	}
	pre {
		margin: 0;
		padding: 22px 26px;
		font-size: 30px;
		line-height: 1.5;
	}
	.env {
		color: var(--ep-accent);
	}
	/* The syntax legend: what each form in a vars file means (MANUAL, "From a vars file"). */
	.legend {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 14px 28px;
		align-items: baseline;
		margin: 0;
		font-size: 34px;
	}
	.legend dt {
		font-size: 36px;
		font-weight: 700;
	}
	.legend dd {
		margin: 0;
		color: var(--ep-dim);
	}
	.legend dd code {
		color: var(--ep-fg);
	}
	.punch {
		margin: 0;
		font-size: 46px;
		font-weight: 700;
		text-align: center;
	}
</style>
`,dd=`<!--
  clipboard — usable, 3: show secret -c copies a secret's first line (or --clip=<line>) without
  showing it, and the clipboard is cleared after 45 seconds (PASSWORD_STORE_CLIP_TIME); a text can
  be copied too, and is not cleared (MANUAL \`folio show secret\`, \`folio show text\`; README _Texts
  and secrets_).

  The terminal is real \`folio show secret -c\` output from demos/ep003/capture.sh (a sandbox store,
  fake values), as on EP003's ls slide.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Terminal from '@geekpresent/core/components/Terminal.svelte';
<\/script>

<Shot kicker="usable · 3 / 4" title="Clipboard" size={120}>
	<p class="d-sub">Need a value somewhere else? Copy it, without showing it.</p>
	<div class="rest">
		<div class="term">
			<Terminal
				typing={false}
				controls={false}
				title="Folio"
				style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.75em"
				lines={[
					{ cmd: 'folio show secret -c gh/token' },
					{ out: 'Copied gh/token to clipboard. Will clear in 45 seconds.', tone: 'muted' }
				]}
			/>
		</div>
		<ul class="d-points">
			<li>never shown on the screen</li>
			<li>the clipboard is cleared after 45 seconds</li>
			<li>a <span class="t">text</span> copies too, and stays</li>
		</ul>
	</div>
</Shot>

<Note>
	<p>
		For a value you need somewhere else, \`dash c\` copies it to the clipboard, and clears it after
		forty-five seconds.
	</p>
	<!--
		The long version (the 5:15 video) says this instead. Kept for that video; not read out
		for the Short.

		<p>
			If you want an item's value to be used somewhere else, not in an application directly, you can
			use \`dash c\` to put the value on the clipboard, and paste it wherever you want.
		</p>
		<p>The clipboard will hold the value for forty-five seconds, and then it is cleared.</p>
		<p>A plain text, though, stays there.</p>
	-->
</Note>

<style>
	/* Under the d-sub, the rest of the body, centred in it, so the d-sub stays right under the
	   headline. The padding below evens the space above and below, as on names.html. */
	.rest {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 40px;
		padding-bottom: 300px;
	}
	/* The Terminal fills its box: a box of four lines, so the card stays small. */
	.term {
		height: 380px;
	}
</style>
`,ud=`<!--
  get-it — the call to action: the GitHub release, Homebrew or the install script (README
  _Install_); the article, with the whole design in detail; then all episodes and the README. Laid out
  as EP001's and EP003's get-it.
-->
<script>
	import { base } from '$app/paths';
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import QRCode from '@geekpresent/core/components/QRCode.svelte';
<\/script>

<!-- The big mark takes the morph names, so the small one at the foot of three-ways grows into it. -->
<Shot morph={false}>
	<div class="hero">
		<img
			class="logo"
			src="{base}/logo-dark.svg"
			alt="Folio logo"
			style="view-transition-name: ep-logo"
		/>
		<div class="name" style="view-transition-name: ep-name">Folio</div>
	</div>
	<div class="where">
		<div class="label">Get it on GitHub</div>
		<code class="url">github.com/NawaMan/EnvFolio</code>
	</div>
	<div class="qr">
		<QRCode value="https://github.com/NawaMan/EnvFolio/releases/latest" size={300} />
	</div>
	<div class="where">
		<div class="label">or with Homebrew, or the install script</div>
		<div class="install">
			<code class="brew"><span class="prompt">$</span> brew install nawaman/tap/folio</code>
			<a href="https://github.com/NawaMan/EnvFolio#install"
				><code class="brew"><span class="prompt">$</span> curl -fsSL …/install.sh | bash</code></a
			>
		</div>
	</div>
	<p class="read">
		The whole design, in detail: <a href="{base}/ep002-by-design-article">read the article</a>.
	</p>
	<p class="punch">Keep your secrets<br />out of sight.</p>
	<p class="more">
		<a href="{base}/">All episodes</a> ·
		<a href="https://github.com/NawaMan/EnvFolio#readme">README</a>
	</p>
</Shot>

<Note>
	<p>Get Folio from GitHub or Homebrew.</p>
	<p>Keep your secrets out of sight.</p>
	<!--
		The long version (the 5:15 video) says this instead. Kept for that video; not read out
		for the Short.

		<p>Get Folio from GitHub or Homebrew, or install it directly using the install script.</p>
		<p>There is also an article version of this video in the link here.</p>
		<p>Keep your secrets out of sight.</p>
	-->
</Note>

<style>
	.hero {
		text-align: center;
	}
	.logo {
		display: block;
		width: 220px;
		height: 220px;
		margin: 0 auto 30px;
	}
	/* As wide as the word, not the slide: the morph scales the word's box, and a full-width box
	   would stretch the small word as it grows. */
	.name {
		width: fit-content;
		margin: 0 auto;
		font-size: 170px;
		font-weight: 300;
		line-height: 1;
	}
	.where {
		text-align: center;
	}
	.label {
		color: var(--ep-dim);
		font-size: 40px;
	}
	.url {
		font-size: 50px;
	}
	/* The install line, as a one-line terminal: the deck's panel, a green prompt. */
	.brew {
		display: inline-block;
		margin-top: 10px;
		padding: 14px 28px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		font-size: 42px;
	}
	.prompt {
		color: #00b356;
	}
	.install {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
	}
	.install a {
		color: inherit;
		text-decoration: none;
	}
	.qr {
		display: flex;
		justify-content: center;
	}
	.read {
		margin: 0;
		color: var(--ep-dim);
		font-size: 40px;
		text-align: center;
	}
	.punch {
		margin: 0;
		font-size: 54px;
		font-weight: 700;
		text-align: center;
	}
	.more {
		margin: 0;
		color: var(--ep-dim);
		font-size: 36px;
		text-align: center;
	}
	.more a,
	.read a {
		color: var(--ep-accent);
	}
</style>
`,hd=`<!--
  key — trusted, 1: Folio stands on GPG. The store key is your own GPG key, in your own
  keyring, locked with your passphrase (MANUAL \`folio init\`: picks or creates the key); gpg-agent
  remembers the passphrase for its cache time, so the next \`folio\`, \`pass\` or \`gpg\` needs none
  (MANUAL _Leave no passphrase behind_). It does no cryptography itself: gpg is the only crypto
  tool the folio script calls (README _Built on \`pass\`_, _Why not …?_). The pass store is the
  next slide's; texts, the one after.
-->
<script>
	import Part from '../Part.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<Part
	kicker="trusted · 1 / 4"
	title="Built on GPG"
	sub="GPG holds your key, locked with your passphrase. <code>gpg-agent</code> remembers it for a while."
	shown={2}
	fresh={2}
/>

<Note>
	<p>How can a new tool be trusted?</p>
	<p>Well, it leans heavily on existing trusted tools, such as GPG and pass.</p>
	<p>
		Folio does not do any cryptographic operations by itself: it delegates all of those to GPG and
		pass.
	</p>
	<p>The keys used are all GPG keys managed by the GPG key ring and agent.</p>
</Note>
`,fd=`<!--
  names — usable, 1: naming a variable. Auto naming: from the path, \`/\`, \`-\` and \`.\` turn into \`_\`, uppercased
  (gh/token → GH_TOKEN, gh/api-key → GH_API_KEY); a name that is still not a valid variable
  (gh/api+key) is left out with a warning. Explicit naming: VAR=<name> picks the
  name. Namespace: a top @namespace is dropped (@me/gh/token → GH_TOKEN) (README _Naming the variables_; MANUAL
  \`folio exec\`, Variable names).
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<Shot kicker="usable · 1 / 4" title="Name it your way" size={110}>
	<p class="d-sub">Name environmental variables the way you want.</p>
	<div class="parts">
		<section class="part">
			<h2>Auto naming</h2>
			<p class="rule">From the path.</p>
			<div class="map">
				<code class="s">gh/token</code><span class="arrow">→</span><code>GH_TOKEN</code>
				<code class="s">gh/api-key</code><span class="arrow">→</span><code>GH_API_KEY</code>
				<code class="s">gh/api+key</code><span class="arrow">→</span><span class="none"
					>none, with a warning</span
				>
			</div>
		</section>
		<section class="part">
			<h2>Explicit naming</h2>
			<pre class="cmd"><code
					><span class="prompt">$</span> folio exec -s \\
    GITHUB_TOKEN=gh/token \\
    -- gh release list</code
				></pre>
		</section>
		<section class="part">
			<h2>Namespace</h2>
			<p class="rule">A top <code>@namespace</code> is dropped.</p>
			<div class="map">
				<code class="s">@group/gh/token</code><span class="arrow">→</span><code>GH_TOKEN</code>
			</div>
		</section>
	</div>
</Shot>

<Note>
	<p>Last, usability. Folio comes with many conveniences.</p>
	<p>
		For example, each item becomes a variable named from its path, or you can pick the name
		yourself.
	</p>
	<!--
		The long version (the 5:15 video) says this instead. Kept for that video; not read out
		for the Short.

		<p>Next, usability.</p>
		<p>There are many things here. One of them is the naming.</p>
		<p>
			Folio automatically converts the names of the items into variable names, so you don't need to
			type them all the time.
		</p>
		<p>But if you want, you can name one explicitly, and Folio will happily use it.</p>
		<p>
			Lastly, you can use namespaces to organize your items, for example to have GitHub tokens for
			different accounts.
		</p>
	-->
</Note>

<style>
	/* Under the d-sub, the rest of the body: the three parts centred in it, so the d-sub stays
	   right under the headline, as on the other slides. The padding below, set by eye, evens the
	   space above the parts and below them. */
	.parts {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		padding-bottom: 120px;
	}
	/* Three parts: auto naming, explicit naming, namespace. Each as tall as its content, so no
	   empty space above a heading. */
	.part {
		display: flex;
		flex-direction: column;
		gap: 20px;
		padding: 28px 0;
		font-size: 40px;
	}
	.part + .part {
		border-top: 3px solid var(--ep-line);
	}
	h2 {
		margin: 0;
		color: var(--ep-accent);
		font-size: 56px;
		font-weight: 800;
	}
	.rule {
		margin: 0;
		color: var(--ep-dim);
	}
	.map {
		display: grid;
		grid-template-columns: auto auto auto;
		justify-content: center;
		align-items: center;
		gap: 24px 24px;
		margin: 0;
		font-size: 48px;
	}
	.arrow {
		color: var(--ep-dim);
	}
	.none {
		color: var(--ep-dim);
		font-size: 40px;
	}
	.cmd {
		margin: 0;
		font-size: 42px;
		line-height: 1.4;
	}
	/* A command, not a name: no chip behind it. */
	.cmd code {
		padding: 0;
		background: none;
	}
	.prompt {
		color: #00b356;
	}
</style>
`,vd=`<!--
  portable — export some items into one locked file; import it into another store, or use the file
  itself as the store with exec --from, on a machine with no store (MANUAL \`folio export\`: always
  locked, with a passphrase or to a public key, --to; a key made for the export alone, so the
  store's key never leaves; \`folio import\`; _From an export file_: nothing is kept).

  The terminals are real output from demos/ep002/portable.sh (a sandbox store, fake values): the
  same setup as EP001's anywhere slide, with a deploy.sh of its own that prints just these three
  lines. The laptop shows two of the export's ✓ lines; the rest of its report is left out.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Terminal from '@geekpresent/core/components/Terminal.svelte';
<\/script>

<Shot kicker="portable" title="Take it with you" size={110}>
	<div class="laptop">
		<Terminal
			typing={false}
			controls={false}
			title="💻 your laptop"
			style="--terminal-ok: #00b356; font-size: 0.7em"
			lines={[
				{ cmd: 'folio export -s --vars app2.vars \\\\' },
				{ cmd: '    -o app2.folio', cont: true },
				{ out: '✓ Items: 3 (texts: 1, secrets: 2)', tone: 'ok' },
				{ out: '✓ File: app2.folio', tone: 'ok' }
			]}
		/>
	</div>
	<div class="hop">↓ <code>app2.folio</code> · one locked file</div>
	<div class="server">
		<Terminal
			typing={false}
			controls={false}
			title="☁️ a server, or a cloud booth · no store"
			style="font-size: 0.7em"
			lines={[
				{ cmd: 'folio exec -s --from app2.folio \\\\' },
				{ cmd: '    --vars app2.vars -- deploy.sh', cont: true },
				{ out: '==| Super Cool App -- Deployment |==' },
				{ out: '...' },
				{ out: '--| Deploying is completed |--' }
			]}
		/>
	</div>
	<ul class="d-points">
		<li>locked: a passphrase, or their public key</li>
		<li>store's key never leaves your machine</li>
		<li><code>import</code> it, or use the file as the store</li>
	</ul>
</Shot>

<Note>
	<p>Third, portable.</p>
	<p>Folio \`export\` puts just what you need into one locked file.</p>
	<p>A new key will be created specifically for that locked file.</p>
	<p>Your local store's key stays there; it never leaves the computer.</p>
	<p>
		Then you can import it somewhere else, or use the file directly as the store, on any remote
		machine you need.
	</p>
</Note>

<style>
	/* Each Terminal fills its box: boxes just tall enough for their lines, so no empty space below. */
	.laptop {
		height: 400px;
	}
	.server {
		height: 455px;
	}
	.hop {
		color: var(--ep-dim);
		font-size: 40px;
		text-align: center;
	}
</style>
`,md=`<!--
  readable — trusted, 3: a text is plain, and gpg signs it with the store's key; a text changed
  outside Folio, or signed by another key, is refused (MANUAL \`insert text\`: "signed with the
  store's key as <name>.txt.sig, so a changed text can be told"; \`show text\`: checking needs no
  passphrase; _A text changed outside Folio is not shown_; README _Texts and secrets_). And
  folio runs pass, gpg and git for you; pass still opens every secret, so nothing is locked in
  (README _Using \`pass\` directly_).
-->
<script>
	import Part from '../Part.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<Part
	kicker="trusted · 3 / 4"
	title="<span class='t'>Texts</span> are signed"
	sub="<code>gpg</code> signs each one with your key. A text changed behind Folio's back is refused."
	shown={7}
	fresh={1}
/>

<Note>
	<p>
		Plain text items stay plain, and they are stored in the same folder structure as the secrets.
	</p>
	<p>That is, they follow the \`pass\` structure.</p>
	<p>Additionally, Folio uses GPG to sign the text value to ensure its integrity.</p>
</Note>
`,gd=`<!--
  script — trusted, 4: Folio is one bash script, plain text you can read; check the folio you
  installed against the SHA256SUMS its release publishes (install.sh checks the download
  too); plain, linear bash, so anyone can read it and see that no secret is sent anywhere (README
  _Install_, _Design principles_). Having an AI read it is the viewer's own check, not a claim
  about Folio.

  The terminal, printed whole (no typing, no steps), is real output from demos/ep002/capture.sh: a real 1.1.0 install (Folio's own
  install.sh, in a temp HOME), then these four lines. The long lines are split with \`\\\` to fit; they
  run the same.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Terminal from '@geekpresent/core/components/Terminal.svelte';
<\/script>

<Shot kicker="trusted · 4 / 4" title="One readable script" size={88}>
	<p class="d-sub">One bash file, plain text, start to end.</p>
	<div class="term">
		<Terminal
			typing={false}
			controls={false}
			title="Folio"
			style="--terminal-ok: var(--ep-text); font-size: 0.675em"
			lines={[
				{ cmd: 'pushd "$(dirname "$(which folio)")"' },
				{ out: '~/.local/bin ~', tone: 'muted' },
				{ cmd: 'version=$(folio version | cut -d" " -f2)' },
				{ cmd: 'releases=https://github.com/NawaMan/\\\\' },
				{ cmd: 'EnvFolio/releases/download', cont: true },
				{ cmd: 'curl -fsSL $releases/v$version/SHA256SUMS \\\\' },
				{ cmd: '    | sha256sum -c', cont: true },
				{ out: 'folio: OK', tone: 'ok' },
				{ cmd: 'popd' },
				{ out: '~', tone: 'muted' }
			]}
		/>
	</div>
	<ul class="d-points">
		<li>plain text: every line to read</li>
		<li>your <code>folio</code> = the release's hash</li>
		<li>flat, linear: nothing hidden</li>
		<li>or ask an AI: does a secret leave?</li>
	</ul>
</Shot>

<Note>
	<p>To further the trustworthiness, Folio is implemented as one single bash script.</p>
	<p>It might be long, but it can be read from top to bottom.</p>
	<p>
		You can ask an AI to read it for you, and check if the handling of secrets is proper and secure.
	</p>
	<p>
		Also, with a very limited list of dependencies, such as GPG, pass and git, there is no place to
		hide any misbehavior.
	</p>
</Note>

<style>
	/* The Terminal fills its box: a box just tall enough for its lines, so no empty space below. */
	.term {
		height: 770px;
	}
</style>
`,bd=`<!--
  secure — each item becomes a variable by its path (gh/token → GH_TOKEN; README _Naming
  the variables_: \`/\` turns into \`_\`, uppercased) and goes straight into the environment of the one
  command that needs it (MANUAL \`folio exec\`). No need to show it, save it to a file or copy it,
  so nothing to clean up after: the variables live in that command's environment only. No option
  takes a secret as an argument, so none lands in your shell history (README _Security model_).
  "No need", not "never": \`show secret\` and \`-c\` do show and copy, when you ask.

  The terminal is real \`folio exec\` output from demos/ep003/capture.sh (a sandbox store, fake
  values). release.sh is a stand-in, as EP001's deploy.sh: it uses what it is given, prints the
  text, and only says the secret is there.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Terminal from '@geekpresent/core/components/Terminal.svelte';
<\/script>

<Shot kicker="secure" title="Direct to process" size={96}>
	<p class="d-sub">The command gets texts and secrets directly, as variables.</p>
	<div class="term">
		<Terminal
			typing={false}
			controls={false}
			title="Folio"
			style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.75em"
			lines={[
				{ cmd: 'folio exec -s gh -- release.sh' },
				'==| Releasing v1.2.0 |==',
				'GH_USER : demo@example.com',
				'GH_TOKEN: ✅ given',
				'Publishing ...',
				'...',
				'--| Done |--'
			]}
		/>
	</div>
	<ul class="d-points">
		<li>convert item to variable, automatically: <code>gh/token</code> → <code>GH_TOKEN</code></li>
		<li>
			direct to the sub process;
			<ul>
				<li>no need to show on screen</li>
				<li>save it to a file</li>
				<li>nor copy to clipboard</li>
			</ul>
		</li>
		<li>nothing to clean up: no variable left, no file to delete</li>
		<li>nothing in your shell history</li>
	</ul>
</Shot>

<Note>
	<p>Second, being secure.</p>
	<p>Folio exec turns each item into a variable, and hands it directly to the command.</p>
	<p>No need to show it to you, to save it to a file, or to copy it to the clipboard.</p>
	<p>Nothing to clean up afterward. Nothing in your shell history.</p>
</Note>

<style>
	/* The Terminal fills its box: a box just tall enough for its lines, so no empty space below. */
	.term {
		height: 600px;
	}
</style>
`,yd=`<!--
  start — the question a new secret manager has to answer, and the four answers this episode
  gives, one section each: trusted, secure, portable, usable. Each answer's line is a fact from
  ../EnvFolio README (_Built on \`pass\`_, _Security model_, _Easy to move_, _Naming the variables_,
  _Vars files_) and MANUAL (_Never asked_, _Leave no passphrase behind_).
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<Shot kicker="EP002 · by design" title="Why & How Folio?" size={90}>
	<div class="four">
		<div class="one">
			<div class="d-tag">trusted</div>
			<div>built on already trusted tools, and inspectable</div>
		</div>
		<div class="one">
			<div class="d-tag">secure</div>
			<div>secrets go straight to the command</div>
		</div>
		<div class="one">
			<div class="d-tag">portable</div>
			<div>export to a locked file, use it on any machine</div>
		</div>
		<div class="one">
			<div class="d-tag">usable</div>
			<div>plain texts, names, vars files, the clipboard, your passphrase your way</div>
		</div>
	</div>
</Shot>

<Note>
	<p>This new software offers to handle your sensitive information.</p>
	<p>So being suspicious about it is a fair reaction.</p>
	<p>In this video, I will discuss how Folio is designed and built to be:</p>
	<ul>
		<li>trusted,</li>
		<li>secure,</li>
		<li>portable, and</li>
		<li>easy to use.</li>
	</ul>
</Note>

<style>
	.four {
		display: flex;
		flex-direction: column;
		gap: 26px;
	}
	.one {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 26px 32px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-accent);
		border-radius: 14px;
		font-size: 44px;
		line-height: 1.25;
	}
</style>
`,wd=`<!--
  store — trusted, 2: the store is a plain pass store (~/.folio, private, 700), its .gpg-id names
  the store key, secrets are encrypted to it, and git keeps every change (MANUAL \`folio init\`,
  \`insert secret\`; README _Built on \`pass\`_, _Texts and secrets_, _Syncing the store with git_).
  The key is the previous slide's; texts are the next slide's.
-->
<script>
	import Part from '../Part.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<Part
	kicker="trusted · 2 / 4"
	title="<span class='s'>Secrets</span> in <code>pass</code>"
	sub="<code>pass</code> keeps the <span class='s'>secrets</span> encrypted to your key, and git keeps every change."
	shown={6}
	fresh={4}
/>

<Note>
	<p>The secret store is managed by \`pass\`, another trusted, standard Unix tool.</p>
	<p>So we get the same file and folder structure, and the encryption is done by \`pass\`.</p>
	<p>
		In fact, if you stop using Folio, the existing secrets in the store can be read by just using
		\`pass\`.
	</p>
</Note>
`,kd=`<!--
  three-ways — usable, 4: how often the passphrase is asked, your choice. Auto: never asked, from a
  file only you can read, FOLIO_STORE_PASSPHRASE_FILE (MANUAL _Never asked, on a machine you
  trust_). Normal: pinentry asks, gpg-agent remembers it for its cache time (the default).
  Strict: --fresh-passphrase or FOLIO_FRESH_PASSPHRASE=1, the agent forgets it when each command
  starts and ends (MANUAL _Leave no passphrase behind_).
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<Shot kicker="usable · 4 / 4" title="Three ways to unlock" size={90}>
	<p class="d-sub">How often you type the passphrase is up to you.</p>
	<div class="rest">
		<div class="ways">
			<div class="way normal">
				<div class="head">
					<span class="d-tag">default</span><span class="when">asked once, then a while</span>
				</div>
				<code>pinentry</code>
				<div class="what">gpg-agent remembers it · the default</div>
			</div>
			<div class="way">
				<div class="head"><span class="d-tag">auto</span><span class="when">never asked</span></div>
				<code>FOLIO_STORE_PASSPHRASE_FILE</code>
				<div class="what">a file only you can read · a machine you trust</div>
			</div>
			<div class="way">
				<div class="head">
					<span class="d-tag">strict</span><span class="when">asked every time</span>
				</div>
				<code>--fresh-passphrase</code>
				<div class="what">forgotten when each command ends · a machine you trust less</div>
			</div>
		</div>
	</div>
</Shot>

<Note>
	<p>
		And you choose how often to type your passphrase: once in a while by default, never on a machine
		you fully trust, or every time on one you don't.
	</p>
	<!--
		The long version (the 5:15 video) says this instead. Kept for that video; not read out
		for the Short.

		<p>Folio (or more like GPG) will ask you for the key passphrase to decrypt the value.</p>
		<p>Folio provides 3 ways to control how the passphrase caching is done.</p>
		<p>
			By default, you will be asked once, and the GPG agent will remember it for an amount of time.
		</p>
		<p>With auto mode, you put the passphrase in a file, and Folio will use it from there.</p>
		<p>This should be done only on a fully trusted machine, and mostly for automation.</p>
		<p>Strict mode: Folio will ask every time a passphrase is needed.</p>
		<p>It can be useful on a machine you are not sure you can trust.</p>
	-->
</Note>

<style>
	/* Under the d-sub, the rest of the body, centred in it, so the d-sub stays right under the
	   headline. The padding below evens the space above and below, as on names.html. */
	.rest {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 40px;
		padding-bottom: 160px;
	}
	.way code {
		padding: 15px;
	}
	.ways {
		display: flex;
		flex-direction: column;
		gap: 26px;
	}
	.way {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 26px 30px;
		margin-bottom: 40px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		font-size: 38px;
	}
	.normal {
		border-color: var(--ep-accent);
		border-width: 3px;
	}
	.head {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 20px;
	}
	.when {
		font-size: 40px;
		font-weight: 800;
	}
	.what {
		color: var(--ep-dim);
		font-size: 34px;
	}
</style>
`,xd=`<!--
  title — the Folio mark, big, alone on the slide. One line of narration: the bridge from EP001.

  The icon and the word carry the same view-transition names as the small mark at the foot of
  every Shot (../Shot.svelte), so paging on (\`transition: 'morph'\` in pages.ts) glides them down
  into it (../view-transitions.css).
-->
<script>
	import { base } from '$app/paths';
	import EmptyPage from '@geekpresent/core/templates/EmptyPage.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<EmptyPage style="background: var(--ep-bg)">
	<div class="title">
		<img src="{base}/logo-dark.svg" alt="" style="view-transition-name: ep-logo" />
		<div class="name" style="view-transition-name: ep-name">Folio</div>
	</div>
</EmptyPage>
<Note>
	<p>In the previous video, I introduced you to EnvFolio or just Folio -- a secret manager.</p>
</Note>

<style>
	.title {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 40px;
		height: 100%;
		font-family: system-ui, sans-serif;
	}
	img {
		width: 400px;
		height: 400px;
	}
	.name {
		color: var(--ep-dim);
		font-size: 150px;
	}
</style>
`,_d=`<!--
  vars — usable, 2: a vars file says what a command needs, by its own names, and where each value
  comes from; it holds no value itself, so it can go in the project's repository (README _Vars
  files_ — the file is the README's deploy.vars; \`folio check vars\` needs no store; with --vars,
  the command gets only what the file sets).
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Terminal from '@geekpresent/core/components/Terminal.svelte';
<\/script>

<Shot kicker="usable · 2 / 4" title="A vars file" size={120}>
	<p class="d-sub">List what a command needs, by its own names. No value inside.</p>
	<div class="rest">
		<div class="term">
			<Terminal
				typing={false}
				controls={false}
				title="Folio"
				style="--terminal-ok: var(--ep-text); font-size: 0.7em"
				lines={[
					{ cmd: 'folio check vars deploy.vars' },
					{ cmd: 'folio exec -s --vars deploy.vars \\\\' },
					{ cmd: '    -- ./deploy.sh', cont: true }
				]}
			/>
		</div>
		<div class="file">
			<div class="fname">deploy.vars <span>· commit it with the code</span></div>
			<pre><code
					>GITHUB_TOKEN=<span class="s">@&#123;gh/token&#125;</span>
AUTH=Bearer <span class="s">@&#123;gh/token&#125;</span>
REGION=<span class="t">@&#123;aws/region</span>:-<span class="env">$&#123;AWS_REGION&#125;</span
					><span class="t">&#125;</span><span class="t">@&#123;aws/*&#125;</span></code
				></pre>
		</div>
		<dl class="legend">
			<dt><code class="t">@&#123;name&#125;</code></dt>
			<dd>an item from the store</dd>
			<dt><code class="env">$&#123;NAME&#125;</code></dt>
			<dd>an environmental variable from the running shell</dd>
			<dt><code>:-</code></dt>
			<dd>a fallback, when the item is not there</dd>
		</dl>
	</div>
</Shot>

<Note>
	<p>
		A vars file lists what a project needs, with no value in it, so you can commit it with the code.
	</p>
	<!--
		The long version (the 5:15 video) says this instead. Kept for that video; not read out
		for the Short.

		<p>
			A vars file stores a list of the environment variables you will need, and where each value comes
			from.
		</p>
		<p>Think of it as a \`.env\` example, or a \`.env\` template, something like that.</p>
		<p>
			It holds no value by itself, so you can commit it with the code, as a document of which
			environment variables the application needs.
		</p>
	-->
</Note>

<style>
	/* Under the d-sub, the rest of the body: the file, the legend and the commands centred in it,
	   so the d-sub stays right under the headline. The padding below evens the space above and
	   below, as on names.html. */
	.rest {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 40px;
		padding-bottom: 160px;
	}
	.file {
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		overflow: hidden;
	}
	.fname {
		padding: 14px 26px;
		border-bottom: 2px solid var(--ep-line);
		font:
			700 34px 'Fira Code',
			monospace;
	}
	.fname span {
		color: var(--ep-dim);
		font-weight: 400;
	}
	pre {
		margin: 0;
		padding: 22px 26px;
		font-size: 33px;
		line-height: 1.45;
	}
	.env {
		color: #c792ea;
	}
	.legend {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 10px 24px;
		margin: 0;
		font-size: 38px;
	}
	.legend dd {
		margin: 0;
		color: var(--ep-dim);
	}
	/* The Terminal fills its box: a box just tall enough for its three lines. */
	.term {
		height: 360px;
	}
</style>
`,Sd=`<!--
  6 · exec — a folder's items as variables for one command; secrets only with --secrets (-s); the first read
  of a secret is where pinentry asks and gpg-agent starts remembering (EP002 shows how).

  Real \`folio ls gh\` and \`folio exec\` output from demos/ep003/capture.sh (a sandbox store, fake
  values); \`ls gh\` first shows what the folder holds. The capture has no screen that draws emoji,
  so it printed (S)/(T); a screen shows 🔑/📄, as on the ls slide. The command is the capture's
  stand-in \`release.sh\`, as on EP002's secure slide: it uses what it is given, prints the text,
  and only says the secret is there, so no secret value is on the screen.

  The whole session plays as the slide opens, both commands, with no stop between them
  (\`stopAt={[]}\`: no stop named, so the one step, which \`autoplay\` plays on arrival, runs to the
  end). The slide has no step to wait for.
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
	import type { TerminalInput } from '@geekpresent/core/utils/terminalCore';

	const lines: TerminalInput[] = [
		{ cmd: 'folio ls gh' },
		{ out: 'EnvFolio Store', tone: 'muted' },
		{ out: 'gh', tone: 'dir' },
		{ lead: '├── ', out: '🔑token', tone: 'warn' },
		{ lead: '└── ', out: '📄user', tone: 'ok' },
		{ cmd: 'folio exec --secrets gh -- release.sh' },
		'==| Releasing v1.2.0 |==',
		'GH_USER : demo@example.com',
		'GH_TOKEN: ✅ given',
		'Publishing ...',
		'...',
		'--| Done |--'
	];
<\/script>

<Shot kicker="step 4 · use them · exec" title="<code>folio exec</code>" size={120}>
	<Steps>
		<StepTerminal
			{...pace}
			autoplay
			stopAt={[]}
			title="Folio"
			style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.75em"
			{lines}
		/>
		<div class="rows">
			<div class="row"><span class="t">📄 texts</span> come by default</div>
			<div class="row">
				<span class="s">🔑 secrets</span> only with <code>--secrets</code> or <code>-s</code>
			</div>
		</div>
		<div class="ask">
			<div class="tag">the first secret read</div>
			<div>pinentry asks for your passphrase,</div>
			<div>then gpg-agent remembers it a while.</div>
		</div>
	</Steps>
</Shot>

<Note>
	<p>The items can be used by injected directly into a command using \`folio exec\`.</p>
	<p>
		In this example, the folder \`gh\` holds a GitHub secret token, and a GitHub plain-text user name.
	</p>
	<p>\`folio exec\` passed on the item values as GH_TOKEN and GH_USER environmental variables.</p>
	<p>Text values are passed on by default.</p>
	<p>But secret values requires \`--secrets\` or \`-s\` -- just to be sure that it was intentional.</p>
</Note>

<style>
	.rows {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		font-size: 48px;
	}
	.ask {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 26px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-accent);
		border-radius: 14px;
		font-size: 40px;
	}
	.tag {
		color: var(--ep-accent);
		font:
			700 36px 'Fira Code',
			monospace;
		text-transform: uppercase;
	}
</style>
`,Ed=`<!--
  10 · get-it — the call to action: the GitHub release, Homebrew or the install script (README
  _Install_); the article, which goes through every step; then all episodes and the README. Laid
  out as EP001's get-it.
-->
<script>
	import { base } from '$app/paths';
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import QRCode from '@geekpresent/core/components/QRCode.svelte';
<\/script>

<!-- The big mark takes the morph names, so the small one at the foot of more grows into it. -->
<Shot morph={false}>
	<div class="hero">
		<img
			class="logo"
			src="{base}/logo-dark.svg"
			alt="Folio logo"
			style="view-transition-name: ep-logo"
		/>
		<div class="name" style="view-transition-name: ep-name">Folio</div>
	</div>
	<div class="where">
		<div class="label">Get it on GitHub</div>
		<code class="url">github.com/NawaMan/EnvFolio</code>
	</div>
	<div class="qr">
		<QRCode value="https://github.com/NawaMan/EnvFolio/releases/latest" size={300} />
	</div>
	<div class="where">
		<div class="label">or with Homebrew, or the install script</div>
		<div class="install">
			<code class="brew"><span class="prompt">$</span> brew install nawaman/tap/folio</code>
			<a href="https://github.com/NawaMan/EnvFolio#install"
				><code class="brew"><span class="prompt">$</span> curl -fsSL …/install.sh | bash</code></a
			>
		</div>
	</div>
	<p class="read">
		Every step, in detail: <a href="{base}/ep003-get-started-article">read the article</a>.
	</p>
	<p class="punch">Keep your secrets<br />out of plain sight.</p>
	<p class="more">
		<a href="{base}/">All episodes</a> ·
		<a href="https://github.com/NawaMan/EnvFolio#readme">README</a>
	</p>
</Shot>

<Note>
	<p>Get Folio from GitHub, with Homebrew, or with the install script.</p>
	<p>The article goes through every step, in detail.</p>
	<p>And keep your secrets out of plain sight.</p>
</Note>

<style>
	.hero {
		text-align: center;
	}
	.logo {
		display: block;
		width: 220px;
		height: 220px;
		margin: 0 auto 30px;
	}
	.name {
		font-size: 170px;
		font-weight: 300;
		line-height: 1;
	}
	.where {
		text-align: center;
	}
	.label {
		color: var(--ep-dim);
		font-size: 40px;
	}
	.url {
		font-size: 50px;
	}
	/* The install line, as a one-line terminal: the deck's panel, a green prompt. */
	.brew {
		display: inline-block;
		margin-top: 10px;
		padding: 14px 28px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		font-size: 42px;
	}
	.prompt {
		color: #00b356;
	}
	.install {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
	}
	.install a {
		color: inherit;
		text-decoration: none;
	}
	.qr {
		display: flex;
		justify-content: center;
	}
	.read {
		margin: 0;
		color: var(--ep-dim);
		font-size: 40px;
		text-align: center;
	}
	.punch {
		margin: 0;
		font-size: 54px;
		font-weight: 700;
		text-align: center;
	}
	.more {
		margin: 0;
		color: var(--ep-dim);
		font-size: 36px;
		text-align: center;
	}
	.more a,
	.read a {
		color: var(--ep-accent);
	}
</style>
`,Td=`<!--
  4 · init — \`folio init\` asks for what a new key needs, then makes the key and the store.

  The session is \`folio init\` at a terminal with no key yet, put together from folio's own prompts
  (../EnvFolio/folio: init, ask-text, ask-choice, acknowledge) and the real run in
  demos/ep003/capture.sh (a sandbox, fake values). Trimmed: the Overview section, the long key-kind
  labels (…), the prompts' examples ([e.g. Jane Doe]), gpg's own lines and the summary box are
  left out.

  Each thing you give it has a number at the right of its line, and the legend below says what it
  is. Your answers are typed (\`cmd\` lines), each behind its question, which is that row's own
  \`prompt\`; the numbers are CSS made from \`session\`. A legend entry lights up as its line appears,
  from the Terminal's own schedule.

  One step per point: the console stops on each question with its answer not yet typed, as a
  terminal waits for input (StepTerminal's \`stopAt\`, \`{ before: n }\`); Space types the answer and runs
  on to the next question. It stops at gpg's passphrase prompt too (\`…\`, 4), and a last Space
  finishes. The first step plays when the slide opens (\`autoplay\`), with no wait before it.
  A stop does not wait for ever: the deck's \`stepTimeoutMs\` (../+layout.svelte) takes the next
  step 5 s after the console stops, as Space would. Paging to the next slide stays yours.
  The output lines are slowed (\`timing\`) to the pace of the Note.
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace, SPEED } from '$lib/pace';
	import { scheduleLines, type TerminalInput } from '@geekpresent/core/utils/terminalCore';

	// The deck's pace, with output lines slower (800 ms at normal speed). No lead of its own
	// (\`startMs\` is the Terminal's 300 ms): \`folio init\` is typed as the slide opens.
	const timing = { ...pace, outMs: Math.round(800 / SPEED) };

	// The session, one entry per Terminal line. An answer you type is a \`cmd\`, so it types itself
	// out, behind the question it answers: that row's own \`prompt\`, in place of the \`$\`.
	// \`point\` is the legend number the line carries, at its right; its CSS is made below from this
	// list.
	type Row = { line: TerminalInput; point?: number };
	const session: Row[] = [
		{ line: { cmd: 'folio init' } },
		{ line: { out: '✓ Store path: ~/.folio', tone: 'ok' } },
		{ line: { cmd: 'Demo User', prompt: 'Your name:' }, point: 1 },
		{ line: { out: '✓ Name: Demo User', tone: 'ok' } },
		{ line: { cmd: 'demo@example.com', prompt: 'Your email:' }, point: 2 },
		{ line: { out: '✓ Email: demo@example.com', tone: 'ok' } },
		{ line: { out: '✓ Passphrase: gpg asks for it when it makes the key', tone: 'ok' } },
		{ line: 'Which kind of key?' },
		{ line: '1) Post-quantum (recommended) — ML-KEM-768 + …' },
		{ line: '2) Classical — X25519, Ed25519' },
		{
			line: { cmd: '', prompt: 'Pick a number (Enter for 1, Ctrl-D cancels):' },
			point: 3
		},
		{ line: { out: '✓ Key type: Post-quantum — ML-KEM-768 + …', tone: 'ok' } },
		{
			line: { out: "Next, gpg asks you to choose the new key's passphrase (twice).", tone: 'warn' }
		},
		{ line: { out: '…', tone: 'muted' }, point: 4 },
		{ line: { out: 'Your pass store is ready.', tone: 'ok' } }
	];
	const lines = session.map((s) => s.line);
	const schedule = scheduleLines(lines, timing);

	// The legend, keyed by the line that carries each number.
	const legend: [line: number, what: string][] = [
		[session.findIndex((s) => s.point === 1), 'your <b>name</b>'],
		[session.findIndex((s) => s.point === 2), 'your <b>email</b>'],
		[session.findIndex((s) => s.point === 3), 'the <b>kind of key</b>: post-quantum or classical'],
		[session.findIndex((s) => s.point === 4), 'your <b>passphrase</b>: gpg asks it, twice']
	];

	// One step per point, and one more to finish. The console stops on each question, its
	// answer not yet typed; at gpg's passphrase prompt (a printed line, \`…\`) once it is shown.
	// The last step plays to the end. The first step plays on arrival (\`autoplay\`), so after
	// \`r\` Spaces points 1..r+1 are lit. Each lights as its line appears: its delay is counted
	// from the start of its step, where the step before it stopped.
	const isCmd = (l: TerminalInput) => typeof l !== 'string' && l.cmd !== undefined;
	const stopAt = legend.map(([line]) => (isCmd(session[line].line) ? { before: line } : line));
	const stopTime = (s: (typeof stopAt)[number]) =>
		typeof s === 'number'
			? schedule.lines[s].delayMs + schedule.lines[s].durationMs
			: schedule.lines[s.before].delayMs + 1;
	const stepStart = [0, ...stopAt.map(stopTime)];

	// One rule per numbered row, by its place in the Terminal (row n = entry n): the number is a
	// disc pinned to the right end of the row.
	const row = (i: number) => \`.session .line:nth-child(\${i + 1})\`;
	const css = session
		.map((s, i) =>
			s.point ? \`\${row(i)} { position: relative; } \${row(i)}::after { content: '\${s.point}'; }\` : ''
		)
		.join('\\n');
<\/script>

<Shot kicker="step 2" title="<code>folio init</code>" size={120}>
	<Steps let:revealed>
		<p class="sub">Your store, and a GPG key to protect it.</p>
		<div class="session">
			{@html \`<style>\${css}</style>\`}
			<StepTerminal
				autoplay
				{stopAt}
				title="Folio"
				{...timing}
				style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); --terminal-cmd-gap: 0; font-size: 0.6em"
				{lines}
			/>
		</div>
		<ol class="legend">
			{#each legend as [line, what], i}
				<li
					class:lit={revealed >= i}
					style="animation-delay: {schedule.lines[line].delayMs - stepStart[i]}ms"
				>
					<span class="num">{i + 1}</span><span>{@html what}</span>
				</li>
			{/each}
		</ol>
		<div class="keep">
			<div class="tag">remember it</div>
			<div style="font-size: 0.9em">🔒 your <b>passphrase</b> can't be reset. Never lose it.</div>
		</div>
	</Steps>
</Shot>

<Note>
	<p>After installing, you will need to create the folio store to keep the items.</p>
	<p>Run \`folio init\` and follow the instruction to either</p>
	<p>create a key or use an existing one to protect the store</p>
	<p>In the newly-setup case like this example here, \`folio\` will create a new key.</p>
	<p>So, you will be asked for your name, your email, and the type of key.</p>
	<p>Then, you will be asked for a passphrase needed to use the key.</p>
	<p>The passphrase cannot be reset or recover,</p>
	<p>so make sure to remember it AND never lose it.</p>
</Note>

<style>
	.sub {
		margin: 0;
		color: var(--ep-dim);
		font-size: 44px;
	}
	/* A question (a row's own prompt) reads as the program's output, not as the shell's \`$\`:
	   only the first row is the shell's. */
	.session :global(.line.cmd:not(:first-child) .prompt) {
		color: inherit;
		font-weight: inherit;
	}
	/* A number, pinned to the right end of its own line (a float would drop below a full line).
	   Only a row given a \`content\` (the rules made from \`session\`) draws one. */
	.session :global(.line::after) {
		position: absolute;
		top: 0;
		right: 0;
		width: 1.5em;
		height: 1.5em;
		margin-top: 0.075em;
		border-radius: 50%;
		background: var(--ep-accent);
		color: var(--ep-bg);
		font-style: normal;
		font-weight: 700;
		line-height: 1.5em;
		text-align: center;
	}
	.legend {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
		margin: 0;
		padding: 0;
		list-style: none;
		font-size: 38px;
	}
	.legend li {
		display: flex;
		align-items: center;
		gap: 18px;
		opacity: 0.25;
	}
	/* Its point reached: it lights as its line prints (the delay is set on the element). */
	.legend li.lit {
		opacity: 1;
		animation: lit 600ms both;
	}
	/* Name and email share a row; the longer two take a row each. */
	.legend li:nth-child(n + 3) {
		grid-column: 1 / -1;
	}
	@keyframes lit {
		from {
			opacity: 0.25;
		}
	}
	.num {
		flex: 0 0 auto;
		width: 1.4em;
		height: 1.4em;
		border-radius: 50%;
		background: var(--ep-accent);
		color: var(--ep-bg);
		font:
			700 0.8em 'Fira Code',
			monospace;
		line-height: 1.75em;
		text-align: center;
	}
	@media (prefers-reduced-motion: reduce), print {
		.legend li.lit {
			animation: none;
		}
	}
	.keep {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 26px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-secret);
		border-radius: 14px;
		font-size: 40px;
	}
	.tag {
		color: var(--ep-secret);
		font:
			700 36px 'Fira Code',
			monospace;
		text-transform: uppercase;
	}
</style>
`,Ad=`<!--
  5 · insert — a text on the command line (or at a prompt), a secret at a hidden prompt (asked
  twice); one terminal each, sized to its lines (\`height: auto\`: a Terminal fills its parent's
  height otherwise, and two in this column would come out the same height).

  Real \`folio\` output from demos/ep003/capture.sh (a sandbox store, fake values). There the
  secret is piped in; at a terminal pass asks for it with the two prompts shown (pass's own
  wording). Trimmed: the two lines git prints after its commit line. The files each one becomes
  are in the article.

  The secret's console stops at each password prompt, the cursor waiting after it with nothing
  typed, as a hidden prompt looks (StepTerminal's \`stopAt\`, \`{ before: n }\`): Space types the
  command and stops at "Enter password", Space again moves to "Retype password", a last Space
  finishes. A prompt is an empty \`cmd\` row whose own \`prompt\` is pass's question.

  Signing a text needs the key's passphrase (demos/ep003/capture.sh says so, and gives it on
  fd 3). At a terminal gpg asks for it itself, through pinentry, in a window or on the terminal.
  A slide cannot open one, so it draws one, as a step of its own: the text's command is typed
  and the slide stops; the next step (Space, or the timeout) brings a pinentry window up over the
  console, and the passphrase is typed into it as stars (a pinentry masks what you type: \`*\` or
  dots; only the plain tty one shows nothing); the step after that takes it away and starts the
  secret's command. The window is drawn, not captured: gpg's usual words, trimmed (no key ID
  line). An empty <Fragment> between the two consoles claims the step; the window is shown while
  the build is on it.

  No stop waits for ever: the deck's \`stepTimeoutMs\` (../+layout.svelte) takes the next step 5 s
  after each stop (the text's command typed; the pinentry up; the secret's console at each
  password prompt).
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
	import Fragment from '@geekpresent/core/components/Fragment.svelte';
	import type { TerminalInput } from '@geekpresent/core/utils/terminalCore';

	// The text's session: one command, typed as the slide opens.
	const text: TerminalInput[] = [{ cmd: 'folio insert text gh/user -t demo@example.com' }];

	// The build's steps, in order: the text's console takes none (it plays on arrival), the
	// pinentry takes one, the secret's console three.
	const PINENTRY = 1;

	// The secret's session, and where it stops: as each password prompt begins. Nothing is typed
	// at a hidden prompt, so each is an empty command behind pass's question.
	const secret: TerminalInput[] = [
		{ cmd: 'folio insert secret gh/token' },
		{ cmd: '', prompt: 'Enter password for gh/token:' },
		{ cmd: '', prompt: 'Retype password for gh/token:' },
		{ out: '[master f696965] Add given password for gh/token to store.', tone: 'muted' }
	];
	const stopAt = [{ before: 1 }, { before: 2 }];
<\/script>

<Shot kicker="step 3" title="<code>folio insert</code>" size={120}>
	<Steps let:revealed>
		<div class="kinds">
			<div class="kind t-kind">
				<div class="tag">📄 text</div>
				<div>plain, <b>signed</b></div>
				<div class="small">given on the command line</div>
			</div>
			<div class="kind s-kind">
				<div class="tag">🔑 secret</div>
				<div><b>encrypted</b></div>
				<div class="small">asked twice, never shown</div>
			</div>
		</div>
		<p style="padding-bottom: 0px; margin-bottom: 0px;">Insert plain text item.</p>
		<div class="text-session">
			<StepTerminal
				{...pace}
				autoplay
				title="Folio"
				style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.62em; height: auto"
				lines={text}
			/>
			<Fragment />
			{#if revealed === PINENTRY}
				<div class="pinentry" aria-hidden="true">
					<div class="bar">pinentry</div>
					<div class="ask">
						Please enter the passphrase to unlock the OpenPGP secret key:
						<span class="who">"Demo User &lt;demo@example.com&gt;"</span>
					</div>
					<div class="field">
						<span>Passphrase:</span><span class="box"
							><span class="stars">********</span><span class="caret"></span></span
						>
					</div>
					<div class="buttons"><span>Cancel</span><span class="ok">OK</span></div>
				</div>
			{/if}
		</div>
		<p style="padding-bottom: 0px; margin-bottom: 0px;">Insert secret item.</p>
		<div class="secret-session">
			<StepTerminal
				{...pace}
				{stopAt}
				title="Folio"
				style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); --terminal-cmd-gap: 0; font-size: 0.62em; height: auto"
				lines={secret}
			/>
		</div>
		<p style="padding-bottom: 0px; margin-bottom: 0px;"></p>
	</Steps>
</Shot>

<Note>
	<p>\`folio insert\` can be used to add/replace an item.</p>
	<p>\`folio insert text\`, for instance, will add text item.</p>
	<p>Inserting text will take from the command line or at a prompt</p>
	<p>Then it value will be signed, so it will ask or the passphrase.</p>
	<p></p>
	<p>Similar command to add a secret item.</p>
	<p>Then, the value will be prompt with a hidden prompt, twice.</p>
</Note>

<style>
	/* The drawn pinentry: a window over the text's console, hanging below it. It comes up with
	   its own step and goes with the next one. */
	.text-session {
		position: relative;
	}
	.pinentry {
		position: absolute;
		z-index: 2;
		top: 62%;
		left: 9%;
		right: 9%;
		background: #2b2f3a;
		border: 2px solid var(--ep-dim);
		border-radius: 14px;
		box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);
		font-size: 32px;
		line-height: 1.35;
		overflow: hidden;
		animation: pinentry-up 250ms ease-out both;
	}
	@keyframes pinentry-up {
		from {
			opacity: 0;
			transform: translateY(20px);
		}
	}
	.pinentry .bar {
		padding: 10px 24px;
		background: #1c1f27;
		color: var(--ep-dim);
		font:
			700 28px 'Fira Code',
			monospace;
	}
	.pinentry .ask {
		padding: 22px 24px 0;
	}
	.pinentry .who {
		display: block;
		color: var(--ep-dim);
	}
	.pinentry .field {
		display: flex;
		align-items: center;
		gap: 18px;
		padding: 20px 24px;
	}
	.pinentry .box {
		flex: 1;
		display: flex;
		align-items: center;
		height: 1.7em;
		padding: 0 14px;
		background: #11131a;
		border: 2px solid var(--ep-secret);
		border-radius: 8px;
	}
	/* The passphrase, masked: eight stars typed one by one, a second after the window is up. The caret follows the last one. */
	.pinentry .stars {
		overflow: hidden;
		width: 8ch;
		font-family: 'Fira Code', monospace;
		white-space: pre;
		animation: pinentry-type 1200ms steps(8) 1000ms both;
	}
	@keyframes pinentry-type {
		from {
			width: 0;
		}
	}
	.pinentry .caret {
		width: 3px;
		height: 1.1em;
		background: var(--ep-text);
		animation: pinentry-blink 1.06s steps(1, end) infinite;
	}
	@keyframes pinentry-blink {
		50% {
			opacity: 0;
		}
	}
	.pinentry .buttons {
		display: flex;
		justify-content: flex-end;
		gap: 18px;
		padding: 0 24px 22px;
	}
	.pinentry .buttons span {
		padding: 6px 30px;
		border: 2px solid var(--ep-line);
		border-radius: 8px;
		color: var(--ep-dim);
	}
	.pinentry .buttons .ok {
		border-color: var(--ep-accent);
		color: var(--ep-accent);
	}
	@media (prefers-reduced-motion: reduce), print {
		.pinentry,
		.pinentry .stars {
			animation: none;
		}
	}
	/* A password prompt (a row's own prompt) reads as pass's output, not as the shell's \`$\`:
	   only the first row is the shell's. */
	.secret-session :global(.line.cmd:not(:first-child) .prompt) {
		color: inherit;
		font-weight: inherit;
	}
	.kinds {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 24px;
		margin-top: 30px;
	}
	.kind {
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 18px;
		padding: 26px 28px;
		font-size: 40px;
	}
	.t-kind {
		border-top: 10px solid var(--ep-text);
	}
	.s-kind {
		border-top: 10px solid var(--ep-secret);
	}
	.tag {
		font:
			700 44px 'Fira Code',
			monospace;
		margin-bottom: 8px;
	}
	.t-kind .tag {
		color: var(--ep-text);
	}
	.s-kind .tag {
		color: var(--ep-secret);
	}
	.small {
		margin-top: 10px;
		color: var(--ep-dim);
		font-size: 32px;
	}
</style>
`,Nd=`<!--
  3 · install — Homebrew, or by hand with the install script: a QR code to the README's Install
  section, which has the steps; what it needs.

  From ../EnvFolio/README.md (Install, Dependencies).

  A line in the Note names the part it speaks of (\`data-highlight\`): in the presenter console
  (\`?present\`), the pointer over that line rings the part on the audience's screen, as on the
  start slide (GeekPresent's note-driven highlight, read here directly).

  The slide builds. It arrives from start with a morph: step 1's word grows into the headline and
  its box into the Homebrew line (the classes \`ep-step1-title\` and \`ep-step1\`, \`transition: 'step'\` in ../pages.ts,
  ../view-transitions.css). Then the command types itself, once the morph has landed (TYPE_AT).
  A Space brings "or by hand": the QR code pops up and its link follows. Another brings what it
  needs: the chips pop in one after the other. No stop waits for ever: the deck's \`stepTimeoutMs\`
  (../+layout.svelte) takes the next step after 5 s. Paging on, the slide goes up and init comes
  from below (\`transition: 'rise'\`).
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import QRCode from '@geekpresent/core/components/QRCode.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import Fragment from '@geekpresent/core/components/Fragment.svelte';
	import { highlightTarget } from '@geekpresent/core/stores/highlightTarget';

	// The part the Note points at: 'brew', 'script' (the "or by hand" line), 'link' or 'needs'
	// (or none).
	$: lit = $highlightTarget?.startsWith('install-') ? $highlightTarget.slice(8) : '';

	// The Homebrew command, typed a character at a time (CHAR_MS each), from TYPE_AT ms after the
	// slide opens: after the morph from start has landed.
	const brew = 'brew install nawaman/tap/folio';
	const TYPE_AT = 1000;
	const CHAR_MS = 45;

	const deps = ['bash 3.2+', 'pass', 'gpg', 'git', 'tree'];
<\/script>

<Shot kicker="step 1" title="Install" size={130} titleClass="ep-step1-title">
	<Steps transition="fly" duration={0.5}>
		<div class="way">
			<div class="label">with Homebrew · macOS or Linux</div>
			<code class="line ep-step1" class:lit={lit === 'brew'}
				><span class="prompt">$</span>
				<span
					class="typed"
					style="--chars: {brew.length}; --type-at: {TYPE_AT}ms; --type-ms: {brew.length *
						CHAR_MS}ms">{brew}</span
				><span class="caret"></span></code
			>
		</div>
		<Fragment>
			<div class="way">
				<div class="label by-script" class:lit={lit === 'script'}>
					or by hand · one bash script, from the latest release
				</div>
				<div class="by-hand" class:lit={lit === 'link'}>
					<div class="qr">
						<QRCode value="https://github.com/NawaMan/EnvFolio#install" size={300} />
					</div>
					<a class="link" href="https://github.com/NawaMan/EnvFolio#install"
						><code class="url">github.com/NawaMan/EnvFolio<b>#install</b></code></a
					>
				</div>
			</div>
		</Fragment>
		<Fragment>
			<div class="needs" class:lit={lit === 'needs'}>
				<div class="label">it needs</div>
				<div class="deps">
					{#each deps as dep, i}<code style="--i: {i}">{dep}</code>{/each}
				</div>
				<div class="label wsl">on Windows: in WSL</div>
			</div>
		</Fragment>
	</Steps>
</Shot>

<Note>
	<p>Step 1: install EnvFolio.</p>
	<p data-highlight="install-brew">The easiest way, on macOS or Linux, is to use Homebrew.</p>
	<p data-highlight="install-script">Or use the install script.</p>
	<p data-highlight="install-link">which you can see more detail on the GitHub.</p>
	<p data-highlight="install-needs">You will need these dependencies.</p>
</Note>

<style>
	/* The Note points at one part: a ring around it. An outline, so nothing moves. */
	.line,
	.by-script,
	.by-hand,
	.needs {
		outline: 4px solid transparent;
		outline-offset: 10px;
		border-radius: 14px;
		transition: outline-color 200ms;
	}
	.lit {
		outline-color: var(--ep-accent);
	}
	.way {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	.label {
		color: var(--ep-dim);
		font-size: 36px;
	}
	.line {
		display: block;
		margin: 0;
		padding: 20px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		font-size: 42px;
		line-height: 1.5;
	}
	.prompt {
		color: #00b356;
	}
	/* The command types itself: its box opens a character at a time (a monospace font, so \`ch\`
	   is one character), and the caret follows the last one. */
	.typed {
		display: inline-block;
		overflow: hidden;
		width: calc(var(--chars) * 1ch);
		vertical-align: bottom;
		white-space: pre;
		animation: type var(--type-ms) steps(var(--chars)) var(--type-at) both;
	}
	@keyframes type {
		from {
			width: 0;
		}
	}
	.caret {
		display: inline-block;
		width: 0.55em;
		height: 1.1em;
		margin-left: 4px;
		background: var(--ep-fg);
		vertical-align: text-bottom;
		animation: blink 1.06s steps(1, end) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
	/* "or by hand" is up: the QR code pops, then its link comes. */
	:global(.fragment:not(.hidden)) .qr {
		animation: pop 600ms cubic-bezier(0.34, 1.56, 0.64, 1) 150ms both;
	}
	:global(.fragment:not(.hidden)) .link {
		animation: come 400ms ease 600ms both;
	}
	/* "it needs" is up: the chips pop in, one after the other, then the last line. */
	:global(.fragment:not(.hidden)) .deps code {
		animation: pop 450ms cubic-bezier(0.34, 1.56, 0.64, 1) calc(250ms + var(--i) * 140ms) both;
	}
	:global(.fragment:not(.hidden)) .wsl {
		animation: come 400ms ease 1100ms both;
	}
	@keyframes pop {
		from {
			opacity: 0;
			transform: scale(0.4);
		}
	}
	@keyframes come {
		from {
			opacity: 0;
			transform: translateY(14px);
		}
	}
	@media (prefers-reduced-motion: reduce), print {
		.typed,
		.caret,
		.qr,
		.link,
		.deps code,
		.wsl {
			animation: none !important;
		}
	}
	.by-hand {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
	}
	.url {
		font-size: 40px;
	}
	.url b {
		color: var(--ep-accent);
	}
	.needs {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 18px;
	}
	.deps {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 18px;
	}
	.deps code {
		padding: 10px 24px;
		border: 2px solid var(--ep-accent);
		border-radius: 999px;
		font-size: 40px;
	}
</style>
`,Pd=`<!--
  8 · ls and show — the store as a tree, names only; then one value with \`show\`, which always
  says the kind, so a secret is never shown by accident; \`-c\` copies it to the clipboard instead.

  Real \`folio ls\` and \`folio show\` output from demos/ep003/capture.sh (a sandbox store, fake
  values). The \`-c\` line is what \`pass show -c\` (which folio runs) prints, from pass 1.7.4's
  source; it clears after 45 s by default (PASSWORD_STORE_CLIP_TIME). On a screen that draws
  emoji, folio marks a text 📄 and a secret 🔑; on a Terminal, tone \`ok\` is a TEXT (teal) and
  \`warn\` a SECRET (amber), as in EP001.

  Three consoles, each sized to its lines (\`height: auto\`): the names (\`folio ls\`), a value
  (\`show text\`, \`show secret\`), and the clipboard (\`show secret -c\`). They play as the slide
  opens, one after the other, with no stop: each rides the arrival (\`autoplay\`, and \`stopAt={[]}\`
  so its one step runs to the end), and starts when the one before it has finished (its
  \`startMs\`). The slide has no step to wait for.

  A line in the Note names the part it speaks of (\`data-highlight\`): in the presenter console
  (\`?present\`), the pointer over that line rings the part on the audience's screen, as on the
  start and install slides (GeekPresent's note-driven highlight, read here directly).
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
	import { highlightTarget } from '@geekpresent/core/stores/highlightTarget';
	import { scheduleLines, type TerminalInput } from '@geekpresent/core/utils/terminalCore';

	// The names.
	const lines: TerminalInput[] = [
		{ cmd: 'folio ls' },
		{ out: 'EnvFolio Store', tone: 'muted' },
		{ lead: '├── ', out: 'db', tone: 'dir' },
		{ lead: '│   ├── ', out: '🔑pass', tone: 'warn' },
		{ lead: '│   └── ', out: '📄user', tone: 'ok' },
		{ lead: '└── ', out: 'gh', tone: 'dir' },
		{ lead: '    └── ', out: '🔑token', tone: 'warn' }
	];

	// One value: a text, then a secret.
	const show: TerminalInput[] = [
		{ cmd: 'folio show text gh/user' },
		{ out: 'demo@example.com' },
		{ cmd: 'folio show secret gh/token' },
		{ out: 'ghp_DEMO0000fake0000token' }
	];

	// The clipboard command, in a console of its own.
	const clip: TerminalInput[] = [
		{ cmd: 'folio show secret -c gh/token' },
		{ out: 'Copied gh/token to clipboard. Will clear in 45 seconds.', tone: 'muted' }
	];

	// One console after the other: each starts a short pause after the one before it has
	// finished (the 300 ms is the Terminal's own lead, before the first).
	const GAP_MS = 600;
	const ends = (lines: TerminalInput[], startMs: number) =>
		scheduleLines(lines, { ...pace, startMs }).envelopeMs;
	const showAt = ends(lines, 300) + GAP_MS;
	const clipAt = ends(show, showAt) + GAP_MS;

	// The part the Note points at: 'names', 'value', 'kind' or 'clip' (or none).
	$: lit = $highlightTarget?.startsWith('ls-') ? $highlightTarget.slice(3) : '';
<\/script>

<Shot kicker="step 5" title="<code>ls</code> · <code>show</code>" size={120}>
	<Steps>
		<p class="sub">Every name, then one value.</p>
		<div class="consoles">
			<div class="part" class:lit={lit === 'names'}>
				<StepTerminal
					{...pace}
					autoplay
					stopAt={[]}
					title="Folio"
					style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.66em; height: auto"
					{lines}
				/>
			</div>
			<div class="part" class:lit={lit === 'value'}>
				<StepTerminal
					{...pace}
					autoplay
					stopAt={[]}
					startMs={showAt}
					title="Folio"
					style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.66em; height: auto"
					lines={show}
				/>
			</div>
			<div class="part" class:lit={lit === 'clip'}>
				<StepTerminal
					{...pace}
					autoplay
					stopAt={[]}
					startMs={clipAt}
					title="Folio"
					style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.66em; height: auto"
					lines={clip}
				/>
			</div>
		</div>
		<div class="more">
			<div>
				names: <code>folio ls</code> · <code>ls <span class="t">text</span></code> ·
				<code>ls <span class="s">secret</span></code>
			</div>
			<div class="part" class:lit={lit === 'kind'}>
				one value: <code>folio show <span class="t">text</span>|<span class="s">secret</span></code>
			</div>
		</div>
	</Steps>
</Shot>

<Note>
	<p data-highlight="ls-names">
		Folio \`ls\` or \`list\` displays items as a tree: just the item names only, no values.
	</p>
	<p data-highlight="ls-names">A key marks a secret, and a page marks a text.</p>
	<p data-highlight="ls-value">Folio show prints one item.</p>
	<p data-highlight="ls-value">
		You need to specify if you want text or secret, so a secret is never shown by accident.
	</p>
	<p data-highlight="ls-clip">
		Add -c, and it copies the secret to the clipboard instead and clears it after 45 seconds.
	</p>
</Note>

<style>
	/* The Note points at one part: a ring around it. An outline, so nothing moves. */
	.part {
		outline: 4px solid transparent;
		outline-offset: 6px;
		border-radius: 14px;
		transition: outline-color 200ms;
	}
	.part.lit {
		outline-color: var(--ep-accent);
	}
	/* The three consoles, closer together than the slide's other parts. */
	.consoles {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
	/* No fresh prompt left waiting at the end of a console: three of them is three too many. */
	.consoles :global(.line.rest) {
		display: none;
	}
	.sub {
		margin: 0;
		color: var(--ep-dim);
		font-size: 44px;
	}
	.more {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		font-size: 40px;
	}
</style>
`,Md=`<!--
  9 · more — the other everyday commands, each for a text or a secret, as in pass; backup; help.
  \`show\` has its own step, on ls.html.

  From \`folio help\` (../EnvFolio/folio, captured in demos/ep003/capture.sh) and the README's
  Commands table and design principles (a command always says which kind it means).
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';

	const actions = [
		['edit', 'in $EDITOR'],
		['generate', 'a random one'],
		['mv', 'rename, move'],
		['cp', 'copy'],
		['rm', 'remove'],
		['find', 'by name'],
		['grep', 'by value'],
		['help', 'any command']
	];

	// From \`folio help\`.
	const more = [
		['backup', 'the store and its key'],
		['restore', 'back, from a backup'],
		['export', 'some items to a file'],
		['import', 'items in a file into a store']
	];
<\/script>

<Shot kicker="and the rest" title="More commands ..." size={96}>
	<code class="form"
		><span class="prompt">$</span> folio <b>&lt;action&gt;</b> <span class="t">text</span>|<span
			class="s">secret</span
		> &lt;name&gt;</code
	>
	<div class="grid">
		{#each actions as [name, what]}
			<div class="cell"><code>{name}</code><span>{what}</span></div>
		{/each}
	</div>
	<p class="space"></p>

	<code class="form"><span class="prompt">$</span> folio <b>&lt;store-action&gt;</b></code>
	<div class="grid">
		{#each more as [name, what]}
			<div class="cell"><code>{name}</code><span>{what}</span></div>
		{/each}
	</div>
</Shot>

<Note>
	<p>The rest works like pass: edit, generate, move, the whole thing.</p>
	<p>There are \`folio\` specific commands as well.</p>
	<p>Such as backup/restore/import/export.</p>
	<p>We will discuss this later.</p>
</Note>

<style>
	.form {
		display: block;
		padding: 18px 26px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		font-size: 40px;
		text-align: center;
	}
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 18px;
	}
	.cell {
		display: flex;
		flex-direction: column;
		padding: 18px 26px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
	}
	.cell code {
		color: var(--ep-accent);
		font-size: 44px;
		font-weight: 700;
	}
	.cell span {
		color: var(--ep-dim);
		font-size: 34px;
	}
	.prompt {
		color: #00b356;
	}
	.space {
		font-size: 8px;
	}
</style>
`,Cd=`<!--
  7 · shell — the same items, for a whole session: names printed, never values; \`exit\` leaves.

  Real \`folio shell\` output from demos/ep003/capture.sh (a sandbox store, fake values). There the
  commands are piped into the shell; here they are typed at its prompt. \`gh repo list\` is not
  from the capture: it stands for a real command that uses an item (gh reads GH_TOKEN by itself),
  so its reply is left out (\`…\`); the sandbox token is fake.

  Inside folio's shell the prompt reads \`%\`, on a band: that stands for your own prompt. Each
  line's background and prompt are set in \`session\` below.
  Folio does not change the prompt; it sets FOLIO_SHELL=1 so yours can show it (MANUAL
  \`folio shell\`).

  One step per command: the first plays as the slide opens, then a Space each. No stop waits for
  ever: the deck's \`stepTimeoutMs\` (../+layout.svelte) takes the next step 5 s after a command's
  output has landed.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';

	// The inner shell's look. Any CSS colour works as a \`bg\`.
	const inner = 'color-mix(in srgb, var(--ep-accent) 14%, transparent)';

	// The session, one entry per Terminal line. \`bg\` colours that row; \`prompt\` replaces the \`$\`
	// on a command (a continued row has none). Terminal takes neither yet, so the CSS for them is
	// made below from this list — change a line here, and its look comes with it.
	/** @type {{ line: import('@geekpresent/core/utils/terminalCore').TerminalInput, bg?: string, prompt?: string }[]} */
	const session = [
		{ line: { cmd: 'folio shell -s gh' } },
		{
			line: {
				out: "folio shell: loaded GH_TOKEN, GH_USER (texts: 1, secrets: 1). Type 'exit' to leave.",
				tone: 'muted'
			}
		},
		{ line: { cmd: 'echo $GH_USER' }, bg: inner, prompt: '%' },
		{ line: 'demo@example.com', bg: inner },
		{ line: { cmd: 'gh repo list' }, bg: inner, prompt: '%' },
		{ line: { out: '…', tone: 'muted' }, bg: inner },
		{ line: { cmd: 'exit' }, bg: inner, prompt: '%' }
	];

	const lines = session.map((s) => s.line);

	// One rule per styled row, by its place in the Terminal (row n = entry n). The \`$\` stays,
	// hidden, so the text does not move; the new prompt is drawn over it in the accent colour.
	const row = (/** @type {number} */ i) => \`.inner-shell .line:nth-child(\${i + 1})\`;
	const css = session
		.flatMap((s, i) => [
			s.bg ? \`\${row(i)} { background: \${s.bg}; }\` : '',
			s.prompt
				? \`\${row(i)} .prompt:not(.cont) { position: relative; visibility: hidden; }
				   \${row(i)} .prompt:not(.cont)::after { content: '\${s.prompt}'; position: absolute;
				     left: 0; visibility: visible; color: var(--ep-accent); }\`
				: ''
		])
		.join('\\n');
<\/script>

<Shot kicker="step 4 · use them · shell" title="<code>folio shell</code>" size={120}>
	<Steps>
		<p class="sub">The same, for a whole session.</p>
		<div class="inner-shell">
			{@html \`<style>\${css}</style>\`}
			<StepTerminal
				{...pace}
				autoplay
				title="Folio"
				style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.85em"
				{lines}
			/>
		</div>
		<div class="rows">
			<div class="row">names printed, <b>never values</b></div>
			<div class="row"><code>exit</code> to leave</div>
		</div>
	</Steps>
</Shot>

<Note>
	<p>For a whole shell session, \`folio shell\` starts your one with the selected items.</p>
	<p>It prints the loaded item names -- only the names never the values.</p>
	<p>Inside the shell session, those appear exported environmental variables.</p>
	<p>So every commands can use them.</p>
	<p>\`gh\` -- the GitHub CLI command, for example, picks up the token by itself.</p>
	<p>Once you are done, type exit to leave.</p>
</Note>

<style>
	.sub {
		margin: 0;
		color: var(--ep-dim);
		font-size: 44px;
	}
	.rows {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		font-size: 48px;
	}
</style>
`,Dd=`<!--
  2 · start — the episode in one list: install, init, insert, exec / shell, ls. Using them comes
  before viewing them: handing an item to a command is the safer habit, so it is shown first.

  Each step's line in the Note names its box (\`data-highlight="step-n"\`): in the presenter console
  (\`?present\`), the pointer over that line lights the box on the audience's screen. The others
  stay as they are: dimming them made the whole list blink as the pointer went from line to line.
  That is GeekPresent's note-driven highlight (stores/highlightTarget), read here directly: the
  boxes are a plain list, not named Blocks, so its Spotlight has nothing to ring and draws
  nothing.

  Step 1's box and its word carry the classes \`ep-step1\` and \`ep-step1-title\`: paging on
  to install (\`transition: 'step'\` in pages.ts), the word grows into install's headline and the
  box glides into its Homebrew line (../view-transitions.css).

  The boxes are revealed from left to right as the slide opens, each a little before the one
  below it (WIPE_AT, WIPE_GAP, WIPE_MS). When the slide is reached by paging back, step 1's box
  is there at once, so it can take the morph from install; the other four are revealed as ever.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import { browser } from '$app/environment';
	import { highlightTarget } from '@geekpresent/core/stores/highlightTarget';

	// The reveal: the first box starts WIPE_AT ms after the slide opens (the morph from the title
	// is then well on its way), each next one WIPE_GAP ms later, and each takes WIPE_MS.
	const WIPE_AT = 900;
	const WIPE_GAP = 180;
	const WIPE_MS = 550;
	// Reached by paging back (the deck sets data-vt on <html> for the page turn): step 1's box is
	// there at once, to take the morph from install; the other four are revealed as ever.
	const back = browser && document.documentElement.dataset.vt === 'back';

	// The step the Note points at, 1-5, or 0 for none.
	$: lit = /^step-[1-5]$/.test($highlightTarget ?? '') ? Number($highlightTarget?.slice(5)) : 0;
<\/script>

<Shot kicker="EP003 · get started" title="Getting started with Folio" size={110}>
	<ol
		class="steps"
		class:back
		style="--wipe-at: {WIPE_AT}ms; --wipe-gap: {WIPE_GAP}ms; --wipe-ms: {WIPE_MS}ms"
	>
		<li class="ep-step1" class:lit={lit === 1} style="--i: 0">
			<span class="n">1</span><b class="ep-step1-title">install</b><code>brew install …</code>
		</li>
		<li class:lit={lit === 2} style="--i: 1">
			<span class="n">2</span><b>initialize your store</b><code>folio init</code>
		</li>
		<li class:lit={lit === 3} style="--i: 2">
			<span class="n">3</span><b
				>add <span class="t">texts</span> and <span class="s">secrets</span></b
			><code>folio insert</code>
		</li>
		<li class:lit={lit === 4} style="--i: 3">
			<span class="n">4</span><b>use them</b><code>folio exec · folio shell</code>
		</li>
		<li class:lit={lit === 5} style="--i: 4">
			<span class="n">5</span><b>view them</b><code>folio ls · folio show</code>
		</li>
	</ol>
</Shot>

<Note>
	<p>Let's get you started with \`Folio\`.</p>
	<p>Following these five quick steps:</p>
	<p data-highlight="step-1">install the program</p>
	<p data-highlight="step-2">initialize the store</p>
	<p data-highlight="step-3">add texts and secrets</p>
	<p data-highlight="step-4">use them</p>
	<p data-highlight="step-5">and view them.</p>
</Note>

<style>
	.steps {
		display: flex;
		flex-direction: column;
		gap: 30px;
		margin: 0;
		padding: 0;
		list-style: none;
	}
	.steps li {
		display: grid;
		grid-template-columns: 100px 1fr;
		grid-template-rows: auto auto;
		column-gap: 30px;
		align-items: center;
		padding: 26px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 18px;
	}
	/* Revealed from left to right, one after the other. The clip is wider than the box by 12px
	   all round, so the ring of a lit box (below) is not cut once the reveal is over. */
	.steps li {
		animation: wipe var(--wipe-ms) cubic-bezier(0.65, 0, 0.35, 1)
			calc(var(--wipe-at) + var(--i) * var(--wipe-gap)) both;
	}
	.steps.back li:first-child {
		animation: none;
	}
	@keyframes wipe {
		from {
			clip-path: inset(-12px calc(100% + 12px) -12px -12px);
		}
		to {
			clip-path: inset(-12px);
		}
	}
	@media (prefers-reduced-motion: reduce), print {
		.steps li {
			animation: none;
		}
	}
	/* The Note points at one step: that box lights. */
	.steps li {
		transition:
			border-color 200ms,
			box-shadow 200ms;
	}
	.steps li.lit {
		border-color: var(--ep-accent);
		box-shadow: 0 0 0 4px var(--ep-accent);
	}
	.n {
		grid-row: 1 / 3;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 90px;
		height: 90px;
		border-radius: 50%;
		background: var(--ep-accent);
		color: var(--ep-bg);
		font-size: 52px;
		font-weight: 800;
	}
	.steps b {
		/* Only as wide as its word, so step 1's can grow into install's headline at one scale. */
		justify-self: start;
		font-size: 50px;
	}
	.steps code {
		color: #00b356;
		font-size: 38px;
	}
</style>
`,Rd=`<!--
  title — the Folio mark, big, alone on the slide, as EP002 opens. One line of narration: the
  bridge from EP002.

  The icon and the word carry the same view-transition names as the small mark at the foot of
  every Shot (../Shot.svelte), so paging on (\`transition: 'morph'\` in pages.ts) glides them down
  into it (../view-transitions.css).
-->
<script>
	import { base } from '$app/paths';
	import EmptyPage from '@geekpresent/core/templates/EmptyPage.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<EmptyPage style="background: var(--ep-bg)">
	<div class="title">
		<img src="{base}/logo-dark.svg" alt="" style="view-transition-name: ep-logo" />
		<div class="name" style="view-transition-name: ep-name">Folio</div>
	</div>
</EmptyPage>
<Note>
	<p>Previously, we talk about what and why.</p>
	<p>Let's see how in this VDO.</p>
</Note>

<style>
	.title {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 40px;
		height: 100%;
		font-family: system-ui, sans-serif;
	}
	img {
		width: 400px;
		height: 400px;
	}
	.name {
		color: var(--ep-dim);
		font-size: 150px;
	}
</style>
`,zd=`<!--
  5 · check — before the app runs: \`folio check vars\` checks how the file is written, with no
  store (in CI, say); \`folio exec --names --vars\` shows where each variable would come from, and
  reads no value. A mistake stops everything before anything is read, saying the file and line
  (MANUAL _From a vars file_, _Check a vars file against the store first_, \`folio check vars\`).

  Real output from demos/ep004/capture.sh (a sandbox store, fake values, ServerExample's
  server.vars the long way). The capture has no screen that draws emoji, so it printed
  \`[db/user(T)]\`; a screen shows \`[📄db/user]\`, coloured (folio's entry-mark), as
  here. The mistake is the capture's: \`auth/pepper\` typed \`auth/peper\`.

  The console plays its first command as the slide opens (\`autoplay\`); a Space plays the second;
  another brings the mistake. The deck's \`stepTimeoutMs\` takes the next after 5 s.
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import Fragment from '@geekpresent/core/components/Fragment.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
	import type { TerminalInput } from '@geekpresent/core/utils/terminalCore';

	const lines: TerminalInput[] = [
		{ cmd: 'folio check vars server.vars' },
		'server.vars: fine (9 line(s) to load).',
		{ cmd: 'folio exec -s --names --vars server.vars' },
		'LOG_LEVEL       <- info',
		'PORT            <- 8080',
		{ out: ['DB_HOST         <- [', { text: '📄db/host', tone: 'ok' }, ']'] },
		{ out: ['DB_NAME         <- [', { text: '📄db/name', tone: 'ok' }, ']'] },
		{ out: ['DB_USER         <- [', { text: '📄db/user', tone: 'ok' }, ']'] },
		{ out: ['DB_PASSWORD     <- [', { text: '🔑db/password', tone: 'warn' }, ']'] },
		{ out: ['PASSWORD_PEPPER <- [', { text: '🔑auth/pepper', tone: 'warn' }, ']'] },
		{ out: ['TOKEN_KEY       <- [', { text: '🔑auth/token-key', tone: 'warn' }, ']'] },
		{ out: ['SUPPORT_EMAIL   <- [', { text: '📄company/support-email', tone: 'ok' }, ']'] }
	];
<\/script>

<Shot kicker="check it" title="Before it runs" size={120}>
	<Steps>
		<StepTerminal
			{...pace}
			autoplay
			title="myapp"
			style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.64em"
			{lines}
		/>
		<div class="rows">
			<div class="row"><code>check vars</code> how it is written · no store needed</div>
			<div class="row"><code>--names</code> where each comes from · no value read</div>
		</div>
		<Fragment>
			<div class="oops">
				<div class="tag">a typo stops it, before anything is read</div>
				<code class="err"
					>folio: exec: server.vars:7: 'auth/peper' is not a text or secret in the store, and there
					is no fallback.</code
				>
			</div>
		</Fragment>
	</Steps>
</Shot>

<Note>
	<p>\`check vars\` is a command to ensure that the file is well-formed.</p>
	<p>It needs no store, so you can run it in CI.</p>
	<p><b>section 2</b></p>
	<p>Using \`--names\` with \`folio exec\` shows you in more detail where the value will be from, for each variable.</p>
	<p>This one will need a store, as it checks the existing items.</p>
	<p><b>section 3</b></p>
	<p>Typos in the item names, or missing items, will stop everything.</p>
</Note>

<style>
	.rows {
		display: flex;
		flex-direction: column;
		gap: 14px;
		font-size: 40px;
	}
	.row code {
		margin-right: 10px;
		color: var(--ep-accent);
	}
	.oops {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 24px 28px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-bad);
		border-radius: 14px;
	}
	.tag {
		color: var(--ep-bad);
		font:
			700 32px 'Fira Code',
			monospace;
		text-transform: uppercase;
	}
	.err {
		padding: 0;
		background: none;
		font-size: 32px;
		line-height: 1.4;
		white-space: normal;
	}
</style>
`,Fd=`<!--
  4 · contract — the vars file in the .env's place: the same names, and where each value comes
  from — a constant, your environment (\${NAME}, with a fallback :-), or an item of the store
  (@{name}). It holds where the values are, not the values, so it is committed with the project
  and used as it is — nothing to copy to a .env or fill in; nothing in it ever runs (MANUAL _From a vars file_; README _Vars files_).

  The file is ServerExample's server.vars, the long way (as demos/ep004/capture.sh first writes
  it); the examples slide folds its four DB_ lines into @{=db/*}, the file as it is committed. No
  namespace in it: ServerExample keeps its items under @myapp and picks it at run time with
  --use @myapp, which the episode leaves out (experimental). Colours: purple for the environment, as on EP002's vars slide; teal for a text, amber
  for a secret (the deck's two accents).

  The slide builds: the file is there as it opens; a Space brings the legend, another the
  "No value inside" box. The deck's \`stepTimeoutMs\` takes the next after 5 s.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import Fragment from '@geekpresent/core/components/Fragment.svelte';
<\/script>

<Shot kicker="the contract" title="<code>server.vars</code>" size={110}>
	<Steps transition="fly" duration={0.5}>
		<div class="file">
			<div class="fname">server.vars <span>· names, and where from</span></div>
			<pre><code
					>LOG_LEVEL=<span class="env">$&#123;LOG_LEVEL:-</span>info<span class="env">&#125;</span>
PORT=8080
DB_HOST=<span class="env">$&#123;DB_HOST:-</span><span class="t">@&#123;db/host&#125;</span><span
						class="env">&#125;</span
					>
DB_NAME=<span class="t">@&#123;db/name&#125;</span>
DB_USER=<span class="t">@&#123;db/user&#125;</span>
DB_PASSWORD=<span class="s">@&#123;db/password&#125;</span>
PASSWORD_PEPPER=<span class="s">@&#123;auth/pepper&#125;</span>
TOKEN_KEY=<span class="s">@&#123;auth/token-key&#125;</span>
SUPPORT_EMAIL=<span class="t">@&#123;company/support-email&#125;</span></code
				></pre>
		</div>
		<Fragment>
			<dl class="legend">
				<dt><code>8080</code></dt>                         <dd>a constant, as written</dd>
				<dt><code class="env">$&#123;NAME&#125;</code></dt><dd>from your environment</dd>
				<dt><code>:-</code></dt>                           <dd>fallback</dd>
				<dt><code class="t">@&#123;name&#125;</code></dt>  <dd>an item from the store</dd>
			</dl>
		</Fragment>
		<Fragment>
			<div class="commit">
				<div class="big">No value inside:</div>
				<div>commit it: the list of what the app needs.</div>
				<div class="dim">Use it as it is: nothing to copy or fill in.</div>
				<div class="dim">Nothing in it ever runs.</div>
			</div>
		</Fragment>
	</Steps>
</Shot>

<Note>
	<p>Folio hands the values to the app as environment variables, when run with the \`exec\` command, which you will see a little later.</p>
	<p>But instead of typing each one individually, you can put what you need in a vars file -- see here.</p>
	<p><b>section 2</b></p>
	<p>The values can be from constants, variables from your environment, or items from the store.</p>
	<p><b>section 3</b></p>
	<p>The values, like secrets, are not in the vars file directly, so the file can be committed with the application, unlike the \`.env\` file.</p>
	<p>Thus, there is nothing to leak.</p>
</Note>

<style>
	.file {
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		overflow: hidden;
	}
	.fname {
		padding: 14px 26px;
		border-bottom: 2px solid var(--ep-line);
		font:
			700 36px 'Fira Code',
			monospace;
	}
	.fname span {
		color: var(--ep-dim);
		font-weight: 400;
		font-size: 30px;
	}
	pre {
		margin: 0;
		padding: 20px 28px;
		font-size: 33px;
		line-height: 1.45;
	}
	pre code {
		padding: 0;
		background: none;
	}
	.env {
		color: #c792ea;
	}
	.legend {
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 12px 26px;
		margin: 0;
		font-size: 40px;
	}
	.legend dd {
		margin: 0;
		color: var(--ep-dim);
	}
	.commit {
		padding: 26px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-text);
		border-radius: 14px;
		font-size: 48px;
		line-height: 1.35;
	}
	.commit .big {
		font-weight: 800;
	}
	.commit .dim {
		color: var(--ep-dim);
		font-size: 40px;
	}
</style>
`,Ld=`<!--
  2 · env — the problem: an app takes its configuration from environment variables, often from a
  \`.env\` file. The project commits a template of it (\`.env.template\` here; \`.env.example\` and the
  like elsewhere), and each of you copies it to \`.env\` and types the values in by hand. Then the
  secrets are in plain text, on your disk (the biggest problem), and a copy of the file can go
  where you never meant it to (EnvFolio's message: README, AGENTS.md _Message_).

  The app is ServerExample's back end, and these are the files of demos/ep004/capture.sh: the
  server's nine variables, its secrets fake (DEMO-…, as ServerExample's demo store). The template
  is that file with the values a person types in left blank (the support address, the same for everyone, is filled in). The three secret lines are amber, the
  deck's colour for a secret.

  The slide builds: the template is there as it opens; a Space brings the copy and the filled-in
  \`.env\`; the next Space brings the three problems together, as one list (the deck's \`stepTimeoutMs\`
  takes the next after 5 s).
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import Fragment from '@geekpresent/core/components/Fragment.svelte';
<\/script>

<Shot kicker="the problem" title="The <code>.env</code> file" size={120}>
	<Steps transition="fly" duration={0.5}>
		<div class="files">
			<div class="file">
				<div class="fname">.env.template <span class="ok">✓ in git</span></div>
				<pre><code
						>LOG_LEVEL=info
PORT=8080
DB_HOST=localhost
DB_NAME=myapp_dev
DB_USER=
DB_PASSWORD=
PASSWORD_PEPPER=
TOKEN_KEY=
SUPPORT_EMAIL=support@example.com</code
					></pre>
			</div>
			<Fragment style="display: flex; flex-direction: column; gap: 16px">
				<div></div>
				<div class="copy"><code>cp .env.template .env</code> · then fill it in, by hand</div>
				<div></div>
				<div class="file filled">
					<div class="fname">.env</div>
					<pre><code
							>LOG_LEVEL=info
PORT=8080
DB_HOST=localhost
DB_NAME=myapp_dev
DB_USER=app
<span class="s">DB_PASSWORD=DEMO-db-password-0000</span>
<span class="s">PASSWORD_PEPPER=DEMO-pepper-0000</span>
<span class="s">TOKEN_KEY=DEMO-token-key-0000</span>
SUPPORT_EMAIL=support@example.com</code
						></pre>
				</div>
			</Fragment>
		</div>
		<Fragment style="display: flex; flex-direction: column; gap: 16px">
			<div class="why">
				<span class="mark">✗</span>
				filled in by hand, by each of you <br />
				&nbsp;&nbsp;&nbsp;&nbsp; (mistake prone)
			</div>
			<div class="why">
				<span class="mark">✗</span>
				need to sync when the template changed <br />
				&nbsp;&nbsp;&nbsp;&nbsp; (also mistake prone)
			</div>
			<div class="why">
				<span class="mark">✗</span>
				the secrets, in plain text, on your disk <br />
				&nbsp;&nbsp;&nbsp;&nbsp; (ready to leak)
			</div>
		</Fragment>
	</Steps>
</Shot>

<Note>
	<p>Most apps read their configuration from environment variables, often from a \`.env\` file.</p>
	<p><b>section 2</b></p>
	<p>A project keeps a template of it. Then you -- a developer -- copy it to \`.env\`, and type the values in by hand.</p>
	<p>Everybody on the team has to do the same thing, by hand.</p>
	<p><b>section 3</b></p>
	<p>And when the template changes, each of you brings your own \`.env\` up to date, by hand.</p>
	<p>Worst, the secrets are now in plain text, on your disk -- ready to be leaked.</p>
</Note>

<style>
	.files {
		display: flex;
		flex-direction: column;
		gap: 16px;
	}
	.file {
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		overflow: hidden;
	}
	.file.filled {
		border-color: var(--ep-bad);
	}
	.fname {
		display: flex;
		justify-content: space-between;
		padding: 12px 26px;
		border-bottom: 2px solid var(--ep-line);
		font:
			700 34px 'Fira Code',
			monospace;
	}
	.fname .ok {
		color: var(--ep-text);
		font-weight: 400;
		font-size: 30px;
	}
	pre {
		margin: 0;
		padding: 14px 28px;
		font-size: 30px;
		line-height: 1.38;
	}
	pre code {
		padding: 0;
		background: none;
	}
	.copy {
		color: var(--ep-dim);
		font-size: 34px;
		text-align: center;
	}
	.copy code {
		color: var(--ep-accent);
	}
	.why {
		font-size: 38px;
		line-height: 1.3;
	}
	.mark {
		margin-right: 14px;
		color: var(--ep-bad);
		font-weight: 800;
	}
</style>
`,Od=`<!--
  7 · examples — the lines of a vars file, from the simplest to many at once:
    1 a constant                \`PORT=8080\`
    2 env → constant            \`LOG_LEVEL=\${LOG_LEVEL:-info}\`
    3 env → item                \`PASSWORD_PEPPER=\${PASS_PEPPER:-@{auth/pepper}}\`: the
                                variable it looks at is not the one it sets, nor the item's
                                default name (AUTH_PEPPER), so @{=…} could not say it
    4 default name from item    \`@{auth/token-key}\` sets AUTH_TOKEN_KEY (its path, namespace left
                                off, / - . as _, upper case)
    5 env → item → constant     \`@{=db/host:-localhost}\` is \`DB_HOST=\${DB_HOST:-@{db/host:-localhost}}\`
    6 many at once              \`@{=db/*}\`: DB_HOST, DB_NAME, DB_PASSWORD, DB_USER, each its
                                variable when set, else the store
  1 and 2 are lines of ServerExample's server.vars; 6 is how its DB_ lines are committed.
  ServerExample's server.vars says TOKEN_KEY=@{auth/token-key}, since the server reads TOKEN_KEY:
  4 is the form, not a line of that file. A secret still needs -s, even when its variable is set
  (MANUAL _From a vars file_, _The environment first, then the store_; CHANGELOG, 2.3.0:
  \`@{=…}\` is new in Folio 2.3.0).

  The slide builds: the first example is there as it opens; each Space brings the next. The deck's
  \`stepTimeoutMs\` takes the next after 5 s. The newest example (the one the narration is on) has
  an accent border; \`revealed\` counts the Fragments shown, so example n is current at revealed + 1.
-->
<script>
	import Shot from '../Shot.svelte';
	import Example from '../Example.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import Fragment from '@geekpresent/core/components/Fragment.svelte';
<\/script>

<Shot kicker="the lines of a vars file" title="Examples" size={104}>
	<div class="list">
		<Steps transition="fly" duration={0.5} let:revealed>
			<Example n={1} current={revealed + 1 === 1} label="a constant">
				PORT=8080
				<svelte:fragment slot="means"
					><code>PORT</code> is <code>8080</code>, every run.</svelte:fragment
				>
			</Example>
			<Fragment>
				<Example n={2} current={revealed + 1 === 2} label="env → constant">
					LOG_LEVEL=<span class="env">$&#123;LOG_LEVEL:-</span>info<span class="env">&#125;</span>
					<svelte:fragment slot="means"
						><code>LOG_LEVEL</code> as your environment sets it, else
						<code>info</code>.</svelte:fragment
					>
				</Example>
			</Fragment>
			<Fragment>
				<Example n={3} current={revealed + 1 === 3} label="env → item" long>
					PASSWORD_PEPPER=<span class="env">$&#123;PASS_PEPPER:-</span><span class="s"
						>@&#123;auth/pepper&#125;</span
					><span class="env">&#125;</span>
					<svelte:fragment slot="means"
						><code>PASS_PEPPER</code> from your environment, else the item
						<span class="s">auth/pepper</span>.</svelte:fragment
					>
				</Example>
			</Fragment>
			<Fragment>
				<Example n={4} current={revealed + 1 === 4} label="default name from item">
					<span class="s">@&#123;auth/token-key&#125;</span>
					<svelte:fragment slot="means"
						>sets <code>AUTH_TOKEN_KEY</code>, the name from its path.</svelte:fragment
					>
				</Example>
			</Fragment>
			<Fragment>
				<Example n={5} current={revealed + 1 === 5} label="env → item → constant">
					<span class="t">@&#123;=db/host:-</span>localhost<span class="t">&#125;</span>
					<svelte:fragment slot="means"
						>is <code class="whole"
							>DB_HOST=<span class="env">$&#123;DB_HOST:-</span><span class="t"
								>@&#123;db/host:-</span
							>localhost<span class="t">&#125;</span><span class="env">&#125;</span></code
						></svelte:fragment
					>
				</Example>
			</Fragment>
			<Fragment>
				<Example n={6} current={revealed + 1 === 6} label="many at once">
					<span class="s">@&#123;=db/*&#125;</span>
					<svelte:fragment slot="means"
						><code>DB_HOST</code> · <code>DB_NAME</code> · <code>DB_PASSWORD</code> ·
						<code>DB_USER</code>: each its variable when set, else the store.</svelte:fragment
					>
				</Example>
			</Fragment>
		</Steps>
	</div>
</Shot>

<Note>
	<p>
		This page will show you some examples, to give you an idea of what you can do with the vars
		file.
	</p>
	<p>The first example is a constant. In this case, the port is set to 8080, for every run.</p>
	<p><b>section 2</b></p>
	<p>
		Next, get the value from the environment variable at the time of the run, and fall back to a
		constant.
	</p>
	<p>
		For example, the log level: you can override it with \`LOG_LEVEL\`, or otherwise it is set to the
		default, \`info\`.
	</p>
	<p><b>section 3</b></p>
	<p>
		Third example: you can try to get it from an environment variable, and then, if it is not set,
		from the items in the store.
	</p>
	<p><b>section 4</b></p>
	<p>
		Fourth example: a Folio item, with the default variable name. In this case, \`auth/token-key\`
		will be \`AUTH_TOKEN_KEY\`.
	</p>
	<p><b>section 5</b></p>
	<p>
		Next is a more complex but very useful example. Using the at sign, bracket and equals, you can
		ask for the value from:
	</p>
	<ul>
		<li>first, the environment variable of the matching name -- in this case \`DB_HOST\`,</li>
		<li>and then the item from the store -- in this case \`db/host\`,</li>
		<li>and then the default value, which is the constant \`localhost\`.</li>
	</ul>
	<p><b>section 6</b></p>
	<p>Lastly, you can use a star as a wildcard, to select everything under that folder.</p>
	<p>
		In this particular case, it includes \`DB_HOST\`, \`DB_NAME\`, \`DB_PASSWORD\` and \`DB_USER\`, each of
		which is set separately from the items inside that \`db\` folder.
	</p>
</Note>

<style>
	/* Six cards: closer together than the body's usual gap. The list fills the body, so the
	   cards start at the top instead of the body centring them, a line below the title. */
	.list {
		flex: 1;
		margin-top: 44px;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}
	/* The long form, kept on one line. */
	.whole {
		white-space: nowrap;
		font-size: 27px;
	}
	.env {
		color: #c792ea;
	}
</style>
`,$d=`<!--
  8 · get-it — the call to action: the GitHub release, Homebrew or the install script (README
  _Install_); the article, which goes through every piece; then all episodes and the README. Laid
  out as EP003's get-it, with a second QR code beside the release one that opens the article on the
  published site (nawaman.github.io/EnvFolio). The last line links ServerExample, the app of the episode.
-->
<script>
	import { base } from '$app/paths';
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import QRCode from '@geekpresent/core/components/QRCode.svelte';
<\/script>

<!-- The big mark takes the morph names, so the small one at the foot of examples grows into it. -->
<Shot morph={false}>
	<div class="hero">
		<img
			class="logo"
			src="{base}/logo-dark.svg"
			alt="Folio logo"
			style="view-transition-name: ep-logo"
		/>
		<div class="name" style="view-transition-name: ep-name">Folio</div>
	</div>
	<div class="where">
		<div class="label">Get it on GitHub</div>
		<code class="url">github.com/NawaMan/EnvFolio</code>
	</div>
	<!-- Two codes side by side, so the slide still fits: the release (as EP003) and the article. -->
	<div class="qr">
		<figure>
			<QRCode value="https://github.com/NawaMan/EnvFolio/releases/latest" size={300} />
			<figcaption>the release</figcaption>
		</figure>
		<figure>
			<QRCode value="https://nawaman.github.io/EnvFolio/ep004-app-config-article" size={300} />
			<figcaption>the article</figcaption>
		</figure>
	</div>
	<div class="where">
		<div class="label">or with Homebrew, or the install script</div>
		<div class="install">
			<code class="brew"><span class="prompt">$</span> brew install nawaman/tap/folio</code>
		</div>
	</div>
	<p class="punch">Keep your secrets out of sight.</p>
	<p class="more">
		<a href="{base}/">All episodes</a> ·
		<a href="https://github.com/NawaMan/EnvFolio#readme">README</a> ·
		<a href="https://github.com/NawaMan/ServerExample">ServerExample</a>
	</p>
</Shot>

<Note>
	<p>Get Folio today: from GitHub or Homebrew, or use the install script.</p>
	<p>The article, with more details on how to use vars files, can be found here.</p>
	<p>Remember: keep your secrets out of sight.</p>
</Note>

<style>
	.hero {
		text-align: center;
	}
	.logo {
		display: block;
		width: 220px;
		height: 220px;
		margin: 0 auto 30px;
	}
	.name {
		font-size: 170px;
		font-weight: 300;
		line-height: 1;
	}
	.where {
		text-align: center;
	}
	.label {
		color: var(--ep-dim);
		font-size: 40px;
	}
	.url {
		font-size: 50px;
	}
	/* The install line, as a one-line terminal: the deck's panel, a green prompt. */
	.brew {
		display: inline-block;
		margin-top: 10px;
		padding: 14px 28px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		font-size: 42px;
	}
	.prompt {
		color: #00b356;
	}
	.install {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
	}
	.install a {
		color: inherit;
		text-decoration: none;
	}
	.qr {
		display: flex;
		justify-content: center;
		gap: 80px;
	}
	figure {
		margin: 0;
		text-align: center;
	}
	figcaption {
		margin-top: 10px;
		color: var(--ep-dim);
		font-size: 34px;
	}
	.read {
		margin: 0;
		color: var(--ep-dim);
		font-size: 40px;
		text-align: center;
	}
	.punch {
		margin: 0;
		font-size: 54px;
		font-weight: 700;
		text-align: center;
	}
	.more {
		margin: 0;
		color: var(--ep-dim);
		font-size: 36px;
		text-align: center;
	}
	.more a,
	.read a {
		color: var(--ep-accent);
	}
</style>
`,Id=`<!--
  6 · run — \`folio exec --vars\`: the app gets the variables the file sets, by the app's own names;
  of the store, only what the file names. Secrets only with --secrets (-s). The values go only to
  the command: never on a command line, into a file, or on the screen (MANUAL _folio exec_, _From
  a vars file_: "the command gets only the variables the vars files set" — of what the entries,
  --all and --use load; the caller's own environment still reaches it, as with any exec).

  Real output from demos/ep004/capture.sh (a sandbox store, fake values): ServerExample's
  server.py, started for a moment. It reads only its environment and knows nothing of Folio; its
  startup log names the database, the user and the host, and of the secrets only that they are
  given, so no secret value is on the screen. (Its last line, "server: stopped", is the capture
  stopping it, and is left out.)

  The command is coloured (deck.css), so it stands out from what it prints; output is plain, as
  on every slide.

  The session plays as the slide opens (\`autoplay\`, \`stopAt={[]}\`), with
  \`--vars server.vars\` underlined in the command once the command is all typed out (it fades in
  when the last command line's typing ends, and goes again when the session replays). No steps.
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
	import { onMount } from 'svelte';
	import type { TerminalInput } from '@geekpresent/core/utils/terminalCore';

	/** What is underlined, in the command. */
	const mark = '--vars server.vars';
	let term: HTMLElement;
	let bar = 'display: none';
	/** The command is all typed out: the bar shows only then. */
	let typed = false;

	const cmds = () => [...term.querySelectorAll('.line.cmd:not(.rest) .typed')];
	// The console types each command line with a CSS animation: the last one ending means the
	// whole command is on the screen; the first one starting (a replay) means it is not yet.
	function onEnd(e: AnimationEvent) {
		if (e.target === cmds().at(-1)) typed = true;
	}
	function onStart(e: AnimationEvent) {
		if (e.target === cmds()[0]) typed = false;
	}

	// Lay the bar under \`mark\` where the console draws it: found in the text, measured, and placed
	// again when the slide resizes, so an edit to the slide never leaves it behind. Measured in the
	// slide's own pixels (the deck is scaled to the window).
	function place() {
		const walk = document.createTreeWalker(term, NodeFilter.SHOW_TEXT);
		for (let node = walk.nextNode(); node; node = walk.nextNode()) {
			const at = node.textContent?.indexOf(mark) ?? -1;
			if (at < 0) continue;
			const range = document.createRange();
			range.setStart(node, at);
			range.setEnd(node, at + mark.length);
			const r = range.getBoundingClientRect();
			const t = term.getBoundingClientRect();
			const scale = t.width / term.offsetWidth || 1;
			const left = (r.left - t.left) / scale;
			const top = (r.bottom - t.top) / scale + 1;
			const width = r.width / scale;
			bar = \`left: \${left}px; top: \${top}px; width: \${width}px\`;
			return;
		}
	}

	onMount(() => {
		place();
		// Nothing to wait for when the console is not animating (overview, print): show it now.
		if (!term.querySelector('.terminal.anim')) typed = true;
		document.fonts.ready.then(place); // the console's font can come in after the first measure
		const watch = new ResizeObserver(place);
		watch.observe(term);
		return () => watch.disconnect();
	});

	const lines: TerminalInput[] = [
		{ cmd: 'folio exec --secrets --vars server.vars \\\\' },
		{ cmd: '    -- python3 server.py', cont: true },
		'server: database myapp_dev as app at localhost',
		'server: secrets: DB_PASSWORD, PASSWORD_PEPPER, TOKEN_KEY — given (not shown)',
		'server: log level info; listening on :8080 — Ctrl-C stops it'
	];
<\/script>

<Shot kicker="run it" title="<code>folio exec --vars</code>" size={84}>
	<div class="term" bind:this={term} on:animationend={onEnd} on:animationstart={onStart}>
		<StepTerminal
			{...pace}
			autoplay
			stopAt={[]}
			title="myapp"
			style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.66em"
			{lines}
		/>
		<!-- \`--vars server.vars\` underlined in the command: a bar laid over the console, where
		     place() finds the text drawn; orange, the headings' colour. -->
		<div class="bar" class:typed style={bar}></div>
	</div>
	<div class="rows">
		<ul class="points">
			<li>refer to the vars file and not items</li>
			<li>resolve all items referred to using values in the Folio store</li>
		</ul>
	</div>
	<div class="safe">
		<div><b>Reminder:</b> The values go to the app only:</div>
		<div class="dim">never on a command line, in a file, or on the screen.</div>
	</div>
</Shot>

<Note>
	<p>With the vars file prepared, we can run the server using \`folio exec\` with \`--vars\`.</p>
	<p>
		Folio will process the contents of the vars file, prepare the variables, and then inject them
		into the server.
	</p>
	<p>The values go directly to the server, and nowhere else.</p>
</Note>

<style>
	/* The wrapper takes the place the console had in the body (it grows), and the console fills it. */
	.term {
		position: relative;
		flex: 1;
		display: flex;
		flex-direction: column;
	}
	.term > :global(.terminal) {
		flex: 1;
	}
	.bar {
		position: absolute;
		height: 5px;
		border-radius: 3px;
		background: #fc962f;
		opacity: 0;
		transition: opacity 0.3s ease;
	}
	.bar.typed {
		opacity: 1;
	}
	.rows {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		font-size: 46px;
	}
	.points {
		margin: 0;
		padding-left: 1.1em;
		line-height: 1.35;
	}
	.safe {
		padding: 26px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-accent);
		border-radius: 14px;
		font-size: 42px;
		line-height: 1.35;
	}
	.safe .dim {
		color: var(--ep-dim);
		font-size: 38px;
	}
</style>
`,Hd=`<!--
  1 · title — the Folio mark, big, alone on the slide, as EP002 and EP003 open. The narration is
  the bridge from EP003.

  The icon and the word carry the same view-transition names as the small mark at the foot of
  every Shot (../Shot.svelte), so paging on (\`transition: 'morph'\` in pages.ts) glides them down
  into it (../view-transitions.css).
-->
<script>
	import { base } from '$app/paths';
	import EmptyPage from '@geekpresent/core/templates/EmptyPage.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<EmptyPage style="background: var(--ep-bg)">
	<div class="title">
		<img src="{base}/logo-dark.svg" alt="" style="view-transition-name: ep-logo" />
		<div class="name" style="view-transition-name: ep-name">Folio</div>
		<div class="sub">configure your app</div>
	</div>
</EmptyPage>
<Note>
	<p>We have discussed EnvFolio as a text and secrets manager.</p>
	<p>Now, let's use Folio to start an application.</p>
</Note>

<style>
	.title {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 40px;
		height: 100%;
		font-family: system-ui, sans-serif;
	}
	img {
		width: 400px;
		height: 400px;
	}
	.name {
		color: var(--ep-dim);
		font-size: 150px;
	}
	.sub {
		color: var(--ep-accent);
		font:
			600 48px 'Fira Code',
			monospace;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
</style>
`,Bd=`<!--
  3 · where — where the secrets are, before and after (../Where.svelte, which the article shows
  too): before, a .env.template in git, copied to .env and filled in by hand, the secrets in plain
  text, out of git, and a copy can go anywhere; after, the code and server.vars (names only) in git,
  used as they are — nothing copied, filled in or made — the values from the Folio store or one
  locked .folio file, and \`folio exec\` handing them to the app only. The rest of the episode is
  how.

  The slide builds: Before is there as it opens; a Space brings After. The deck's
  \`stepTimeoutMs\` takes the next after 5 s.
-->
<script>
	import Shot from '../Shot.svelte';
	import Where from '../Where.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import Fragment from '@geekpresent/core/components/Fragment.svelte';
<\/script>

<Shot kicker="where the secrets are" title="Before · after" size={100}>
	<Steps transition="fly" duration={0.5}>
		<Where which="before" />
		<Fragment>
			<Where which="after" />
		</Fragment>
	</Steps>
</Shot>

<Note>
	<p>This can be visualized in this diagram.</p>
	<p><b>section 2</b></p>
	<p>But with Folio, we instead have a vars file.</p>
	<p>The vars file contains a list of what the app needs: names only, and the way each value will be filled in -- not the value itself.</p>
	<p>The value itself will be from the Folio store, or from one locked file,</p>
	<p>populated and injected into the application directly, at the start time.</p>
</Note>
`,Kd=`<!-- 2 · the Folio way: EP004's where slide, "after" (../ep004-app-config/Where.svelte). -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import Where from '../../ep004-app-config/Where.svelte';
<\/script>

<SlideCard
	n={2}
	title="The Folio way"
	kind="where the secrets are, after"
	captionSize={36}
	caption="The names in git, the values in the store.<br />Nothing to copy, nothing to fill in."
>
	<div class="pic"><Where which="after" /></div>
</SlideCard>

<style>
	.pic {
		width: 660px;
		margin: 0 auto;
	}
</style>
`,qd=`<!-- 1 · the .env way: EP004's where slide, "before" (../ep004-app-config/Where.svelte), and the
     env slide's three ✗. -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import Where from '../../ep004-app-config/Where.svelte';
<\/script>

<SlideCard
	n={1}
	title="The <code>.env</code> way"
	kind="where the secrets are, before"
	captionSize={36}
	caption="Filled in by hand, kept up to date by hand,<br />and the secrets in plain text on your disk."
>
	<div class="pic"><Where which="before" /></div>
</SlideCard>

<style>
	.pic {
		width: 790px;
		margin: 0 auto;
	}
</style>
`,Ud=`<!-- 4 · check it: the two commands and the error of EP004's check slide (its terminal, still). -->
<script>
	import SlideCard from '../SlideCard.svelte';
<\/script>

<SlideCard
	n={4}
	title="Check it"
	kind="before it runs"
	caption="A typo stops it,<br />before anything is read."
>
	<div class="cmd">
		<code><span class="p">$</span> folio check vars server.vars</code>
		<div class="what">how it is written · no store needed, so it runs in CI</div>
	</div>
	<div class="cmd">
		<code><span class="p">$</span> folio exec -s --names --vars server.vars</code>
		<div class="what">where each value comes from · no value read</div>
	</div>
	<code class="err"
		>folio: exec: server.vars:7: 'auth/peper' is not a text or secret in the store, and there is no
		fallback.</code
	>
</SlideCard>

<style>
	.cmd code,
	.err {
		display: block;
		padding: 16px 24px;
		border-radius: 14px;
		background: var(--ep-panel);
		font-size: 30px;
		white-space: nowrap;
	}
	.cmd code {
		color: var(--ep-accent);
		font-weight: 700;
	}
	.p {
		color: var(--ep-dim);
	}
	.what {
		margin: 8px 0 0 8px;
		color: var(--ep-dim);
		font-size: 26px;
	}
	.err {
		border-left: 6px solid var(--ep-bad);
		color: var(--ep-bad);
		font-size: 24px;
		line-height: 1.4;
		white-space: normal;
	}
</style>
`,Gd=`<!-- 3 · the contract: ServerExample's server.vars, the long way, as on EP004's contract slide. -->
<script>
	import SlideCard from '../SlideCard.svelte';
<\/script>

<SlideCard
	n={3}
	title="<code>server.vars</code>"
	kind="names, and where each comes from"
	caption="No value inside: commit it.<br />Nothing in it ever runs."
>
	<pre class="file"><code
			>LOG_LEVEL=<span class="env">$&#123;LOG_LEVEL:-</span>info<span class="env">&#125;</span>
PORT=8080
DB_HOST=<span class="env">$&#123;DB_HOST:-</span><span class="t">@&#123;db/host&#125;</span><span
				class="env">&#125;</span
			>
DB_NAME=<span class="t">@&#123;db/name&#125;</span>
DB_USER=<span class="t">@&#123;db/user&#125;</span>
DB_PASSWORD=<span class="s">@&#123;db/password&#125;</span>
PASSWORD_PEPPER=<span class="s">@&#123;auth/pepper&#125;</span>
TOKEN_KEY=<span class="s">@&#123;auth/token-key&#125;</span>
SUPPORT_EMAIL=<span class="t">@&#123;company/support-email&#125;</span></code
		></pre>
	<div class="legend">
		<span><span class="env">$&#123;NAME&#125;</span> your environment</span>
		<span><span class="t">@&#123;name&#125;</span> a text</span>
		<span><span class="s">@&#123;name&#125;</span> a secret</span>
	</div>
</SlideCard>

<style>
	.file {
		margin: 0;
		padding: 20px 28px;
		border-radius: 16px;
		background: var(--ep-panel);
		font-size: 29px;
		line-height: 1.4;
	}
	.file code {
		padding: 0;
		background: none;
	}
	.legend {
		display: flex;
		justify-content: center;
		gap: 32px;
		white-space: nowrap;
		color: var(--ep-dim);
		font:
			500 22px 'Fira Code',
			monospace;
	}
</style>
`,Wd=`<!-- 6 · get it: EP004's get-it slide, the release QR code and Homebrew. -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import QRCode from '@geekpresent/core/components/QRCode.svelte';
<\/script>

<SlideCard n={6} title="Get Folio" kind="free and open source" caption="Keep your secrets out of sight.">
	<div class="row">
		<QRCode value="https://github.com/NawaMan/EnvFolio/releases/latest" size={240} />
		<div class="ways">
			<div class="label">on GitHub</div>
			<code>github.com/NawaMan/EnvFolio</code>
			<div class="label">or with Homebrew</div>
			<code><span class="p">$</span> brew install nawaman/tap/folio</code>
		</div>
	</div>
</SlideCard>

<style>
	.row {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 40px;
	}
	.ways {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.label {
		color: var(--ep-dim);
		font-size: 26px;
	}
	.label + code {
		margin-bottom: 18px;
	}
	code {
		font-size: 26px;
		white-space: nowrap;
	}
	.p {
		color: var(--ep-dim);
	}
</style>
`,jd=`<!-- 5 · run it: the command of EP004's run slide, and its reminder. -->
<script>
	import SlideCard from '../SlideCard.svelte';
<\/script>

<SlideCard
	n={5}
	title="Run it"
	kind="folio exec --vars"
	caption="The values go to the app,<br />and nowhere else."
>
	<code class="cmd"
		><span class="p">$</span> folio exec --secrets <u>--vars server.vars</u> \\<br
		/>&nbsp;&nbsp;&nbsp;&nbsp;-- python3 server.py</code
	>
	<ul class="points">
		<li>the app's names, from the vars file</li>
		<li>each value from the store, as the app starts</li>
		<li>secrets only with <code>--secrets</code></li>
	</ul>
</SlideCard>

<style>
	.cmd {
		display: block;
		padding: 20px 28px;
		border-radius: 14px;
		background: var(--ep-panel);
		color: var(--ep-accent);
		font-size: 29px;
		font-weight: 700;
		white-space: nowrap;
		line-height: 1.5;
	}
	.cmd u {
		text-decoration-color: var(--ep-secret);
		text-decoration-thickness: 4px;
		text-underline-offset: 8px;
	}
	.p {
		color: var(--ep-dim);
	}
	.points {
		margin: 0 auto;
		padding-left: 1.1em;
		font-size: 32px;
		line-height: 1.5;
	}
	.points code {
		font-size: 30px;
	}
</style>
`,Vd=`<!-- 1 · a constant: PORT=8080, the same every run (EP004 examples, 1). -->
<script>
	import Card from '../Card.svelte';
<\/script>

<Card
	n={1}
	syntax="NAME=value"
	kind="a constant"
	caption="Same value, every run.<br />Nothing to look up. Nothing to leak."
>
	<svelte:fragment slot="line">PORT=8080</svelte:fragment>
	<div class="flow">
		<span class="chip">8080</span><span class="to">→</span><span class="var">PORT</span>
	</div>
</Card>
`,Yd=`<!-- 2 · your environment, else a fallback: LOG_LEVEL=\${LOG_LEVEL:-info} (EP004 examples, 2). -->
<script>
	import Card from '../Card.svelte';
<\/script>

<Card
	n={2}
	syntax={'<span class="env">\${NAME:-</span>default<span class="env">}</span>'}
	kind="your environment, else a fallback"
	caption="Set it, and it's yours.<br />Leave it, and it's <code>info</code>."
>
	<svelte:fragment slot="line"
		>LOG_LEVEL=<span class="env">$&#123;LOG_LEVEL:-</span>info<span class="env">&#125;</span
		></svelte:fragment
	>
	<div class="flow">
		<span class="chip env"><small>if set</small>$LOG_LEVEL</span><span class="or">else</span><span
			class="chip">info</span
		><span class="to">→</span><span class="var">LOG_LEVEL</span>
	</div>
</Card>
`,Qd=`<!-- 5 · environment, then store, then a constant: @{=db/host:-localhost} is
     DB_HOST=\${DB_HOST:-@{db/host:-localhost}} (EP004 examples, 5; Folio 2.3.0). -->
<script>
	import Card from '../Card.svelte';
<\/script>

<Card
	n={5}
	syntax={'<span class="t">@{=name:-</span>default<span class="t">}</span>'}
	kind="environment, store, then a default"
	caption="Your machine first, then the store,<br />then <code>localhost</code>. One line."
>
	<svelte:fragment slot="line"
		><span class="t">@&#123;=db/host:-</span>localhost<span class="t">&#125;</span></svelte:fragment
	>
	<div class="flow tight">
		<span class="chip env"><small>if set</small>$DB_HOST</span><span class="or">else</span><span
			class="chip t"><small>store</small>db/host</span
		><span class="or">else</span><span class="chip">localhost</span>
	</div>
	<div class="flow"><span class="to">→</span><span class="var">DB_HOST</span></div>
</Card>

<style>
	.tight {
		font-size: 32px;
		gap: 14px 12px;
	}
</style>
`,Xd=`<!-- 6 · a whole folder: @{=db/*} sets DB_HOST, DB_NAME, DB_PASSWORD and DB_USER, each its variable
     when set, else the store (EP004 examples, 6; ServerExample's server.vars as committed). -->
<script>
	import Card from '../Card.svelte';
<\/script>

<Card
	n={6}
	syntax={'<span class="t">@{=folder/*}</span>'}
	kind="a whole folder at once"
	caption="One line, the whole folder.<br />Your variable still comes first."
>
	<svelte:fragment slot="line"><span class="t">@&#123;=db/*&#125;</span></svelte:fragment>
	<div class="rows">
		<div><span class="chip t">db/host</span><span class="to">→</span><span class="var">DB_HOST</span></div>
		<div><span class="chip t">db/name</span><span class="to">→</span><span class="var">DB_NAME</span></div>
		<div>
			<span class="chip s">db/password</span><span class="to">→</span><span class="var">DB_PASSWORD</span>
		</div>
		<div><span class="chip t">db/user</span><span class="to">→</span><span class="var">DB_USER</span></div>
	</div>
</Card>

<style>
	.rows {
		display: grid;
		grid-template-columns: repeat(2, auto);
		justify-content: center;
		gap: 16px 40px;
		font:
			500 32px 'Fira Code',
			monospace;
	}
	.rows div {
		display: flex;
		align-items: center;
		gap: 12px;
	}
	.rows .chip {
		padding: 6px 14px;
	}
	.to {
		color: var(--ep-dim);
	}
	.var {
		font-weight: 700;
	}
</style>
`,Jd=`<!-- 3 · an item from the store: DB_PASSWORD=@{db/password}, a line of ServerExample's
     server.vars (EP004 contract). A secret is handed over only with --secrets (-s). -->
<script>
	import Card from '../Card.svelte';
<\/script>

<Card
	n={3}
	syntax={'<span class="s">@{name}</span>'}
	kind="an item from your store"
	caption="The file names the secret.<br />Only the store holds it."
>
	<svelte:fragment slot="line"
		>DB_PASSWORD=<span class="s">@&#123;db/password&#125;</span></svelte:fragment
	>
	<div class="flow">
		<span class="chip s"><small>store · secret</small>db/password</span><span class="to">→</span
		><span class="var">DB_PASSWORD</span>
	</div>
	<p class="note">Encrypted in the store.<br />Handed over only with <code>--secrets</code>.</p>
</Card>

<style>
	.note {
		margin: 0;
		color: var(--ep-dim);
		font-size: 30px;
		text-align: center;
	}
	.note code {
		padding: 0 0.22em;
		border-radius: 0.2em;
		background: rgba(124, 156, 255, 0.16);
		color: var(--ep-fg);
		font-size: 30px;
		white-space: nowrap;
	}
</style>
`,Zd=`<!-- 4 · the name from the path: @{auth/token-key} on a line of its own sets AUTH_TOKEN_KEY
     (namespace left off, / - . as _, upper case; EP004 examples, 4). -->
<script>
	import Card from '../Card.svelte';
<\/script>

<Card
	n={4}
	syntax={'<span class="s">@{folder/name}</span>'}
	kind="on its own: the name from the path"
	caption="No name to think up.<br />The path is the name."
>
	<svelte:fragment slot="line"><span class="s">@&#123;auth/token-key&#125;</span></svelte:fragment>
	<div class="flow">
		<span class="chip s">auth/token-key</span><span class="to">→</span><span class="var"
			>AUTH_TOKEN_KEY</span
		>
	</div>
	<p class="note"><code>/</code> <code>-</code> <code>.</code> become <code>_</code>, all upper case.</p>
</Card>

<style>
	.note {
		margin: 0;
		color: var(--ep-dim);
		font-size: 30px;
		text-align: center;
	}
	.note code {
		padding: 0 0.22em;
		border-radius: 0.2em;
		background: rgba(124, 156, 255, 0.16);
		color: var(--ep-fg);
		font-size: 30px;
		white-space: nowrap;
	}
</style>
`,tu=`<!--
  2 · elsewhere — the problem: the app runs where there is no Folio store (a server, a cloud booth,
  a CI runner, a job started at boot: MANUAL _One contract, two environments, two places_ "a
  booth, a CI runner"; _Started at boot, with no one there_; README "a cloud CodingBooth"). What
  do you take there? A .env puts the secrets back in plain text (EP004's problem); the whole store
  with its key gives the machine everything (a backup holds the store's secret key: README
  _Security model_). Folio's answer: one .folio file, only what the app needs, always locked
  (MANUAL \`folio export\`).

  The slide builds: the places are there as it opens; a Space brings the two ✗ ways; the next
  Space brings the ✓ answer (the deck's \`stepTimeoutMs\` takes the next after 5 s). The two ways
  and the answer are the Drake meme (no, no, yes): drake-no.png and drake-yes.png, the meme's two
  frames, the author's choice to use them.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import Fragment from '@geekpresent/core/components/Fragment.svelte';
	import drakeNo from './drake-no.png';
	import drakeYes from './drake-yes.png';
<\/script>

<Shot kicker="the problem" title="Needed secrets somewhere else" size={116}>
	<Steps transition="fly" duration={0.5}>
		<div class="places">
			<div class="place">🖥️ a server</div>
			<div class="place">☁️ a cloud booth</div>
			<div class="place">🧪 a CI runner</div>
			<div class="place">⏰ a job at boot</div>
		</div>
		<div class="none">no Folio store there</div>
		<Fragment style="display: flex; flex-direction: column; gap: 18px">
			<div class="ask">What do you take there?</div>
			<div class="meme no">
				<img class="face" src={drakeNo} alt="Drake, turning it down" />
				<div class="pick">
					a <code>.env</code> file <br />
					<span class="sub">the secrets in plain text, again</span>
				</div>
			</div>
			<div class="meme no">
				<img class="face" src={drakeNo} alt="Drake, turning it down" />
				<div class="pick">
					your whole store, and its key <br />
					<span class="sub">everything you have, for one app</span>
				</div>
			</div>
		</Fragment>
		<Fragment>
			<div class="meme yes">
				<img class="face" src={drakeYes} alt="Drake, pointing at it, pleased" />
				<div class="pick">
					one <code>.folio</code> file <br />
					<span class="sub">only what the app needs, always locked</span>
				</div>
			</div>
		</Fragment>
	</Steps>
</Shot>

<Note>
	<p>
		Your app does not always run where your store is: a server, a booth, a CI runner. There's no
		Folio store there.
	</p>
	<p><b>section 2</b></p>
	<p>So what do you take there?</p>
	<p>Not an \`.env\` file, because the secrets would be in plain text again. We talked about that.</p>
	<p>Not your whole store and its key. Only bring what the app needs.</p>
	<p><b>section 3</b></p>
	<p>
		You bring one \`.folio\` file: it contains only the items your app needs, and it is always locked.
	</p>
</Note>

<style>
	.places {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 18px;
	}
	.place {
		padding: 22px 26px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		font-size: 42px;
	}
	.none {
		color: var(--ep-dim);
		font-size: 40px;
		text-align: center;
	}
	.ask {
		margin-top: 10px;
		font-size: 50px;
		font-weight: 700;
	}
	/* The "no, no, yes" meme's format: a reaction on the left, the choice on the right. */
	.meme {
		display: grid;
		grid-template-columns: 170px 1fr;
		overflow: hidden;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
	}
	.face {
		width: 170px;
		height: 100%;
		min-height: 150px;
		object-fit: cover;
	}
	.yes {
		border-color: #00b356;
	}
	.pick {
		padding: 20px 26px;
		font-size: 42px;
		line-height: 1.3;
	}
	.no .pick {
		color: var(--ep-dim);
	}
	.no .pick code {
		color: var(--ep-dim);
	}
	.sub {
		color: var(--ep-dim);
		font-size: 36px;
	}
</style>
`,eu=`<!--
  4 · export — make one: \`folio export --secrets --vars server.vars -o server.folio\` takes the items the
  vars file names and nothing else, and locks the file (MANUAL \`folio export\`, _The items a vars
  file names_). The vars file is EP004's: ServerExample's server.vars, as committed.

  Real output from demos/ep005/capture.sh (a sandbox store, fake values), "the laptop" session.
  The store there also holds gh/token and aws/region, which the app does not need: the file has 7
  items, not 9. The capture gives the passphrase on fd 3 (--file-passphrase-fd), which the slide
  leaves out, and its -s is spelled --secrets; it printed (T)/(S), a screen shows 📄/🔑 (as
  EP003's ls slide). Without the passphrase on fd 3 Folio asks how to lock the file, and gpg asks for the passphrase. Of
  Folio's report, the slide keeps the ✓ lines of the parameters and the file; the overview, the
  key and the copy steps and the closing box are left out (the article shows the closing box).

  The session plays as the slide opens (\`autoplay\`, \`stopAt={[]}\`). No steps.
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
	import type { TerminalInput } from '@geekpresent/core/utils/terminalCore';

	const T = (name: string): TerminalInput => ({ lead: '    ', out: \`📄\${name}\`, tone: 'ok' });
	const S = (name: string): TerminalInput => ({ lead: '    ', out: \`🔑\${name}\`, tone: 'warn' });

	const lines: TerminalInput[] = [
		{ cmd: 'folio export --secrets \\\\' },
		{ cmd: '    --vars server.vars \\\\', cont: true },
		{ cmd: '    -o server.folio', cont: true },
		'✓ Vars files: server.vars',
		'✓ Items: 7 (texts: 4, secrets: 3)',
		T('db/host'),
		T('db/name'),
		S('db/password'),
		T('db/user'),
		S('auth/pepper'),
		S('auth/token-key'),
		T('company/support-email'),
		'✓ File: server.folio',
		'✓ Lock: a passphrase: ************'
	];
<\/script>

<Shot kicker="make one" title="<code>folio export</code>" size={96}>
	<div class="term">
		<StepTerminal
			{...pace}
			autoplay
			stopAt={[]}
			controls={false}
			title="💻 your laptop"
			style="--terminal-ok: var(--ep-text); --terminal-warn: var(--ep-secret); font-size: 0.62em"
			{lines}
		/>
	</div>
	<ul class="points">
		<li>
			export all items needed by <code>server.vars</code> into <code>server.folio</code> (including secrets)
		</li>
		<li>
			only what <code>server.vars</code> names <br /><span class="dim"
				>not the rest of your store</span
			>
		</li>
		<li>
			locked: a passphrase, <i>or</i> a public key <br /><span class="dim"
				><code>--to</code> a key: no passphrase travels</span
			>
		</li>
	</ul>
</Shot>

<Note>
	<p>To make a \`.folio\` file, use \`folio export\`.</p>
	<p>
		Give it the app's vars file -- the same \`server.vars\` from the last episode -- and it takes
		exactly the items the app needs: seven here, you can see. Nothing else from the store goes in.
	</p>
	<p>Then it locks the file: in this case, with a passphrase.</p>
	<p>
		You can also choose to lock the file with a public key, using \`--to\` followed by the public key.
	</p>
</Note>

<style>
	/* Tall enough for every line once the session has played (they need 763px of screen; measured). */
	.term {
		height: 830px;
	}
	.term > :global(.terminal) {
		height: 100%;
	}
	.points {
		margin: 0;
		padding-left: 1.1em;
		font-size: 44px;
		line-height: 1.35;
	}
	.points li + li {
		margin-top: 12px;
	}
	.dim {
		color: var(--ep-dim);
		font-size: 38px;
	}
</style>
`,nu=`<!--
  6 · from — use it there: on a machine with no store, \`folio exec --from\` uses the file itself as
  the store, with the same vars file. It is opened in a private temporary folder (700), its key in
  a GnuPG home of its own; once every value is read, the folder is removed, before the command
  starts; the file itself is left as it is (MANUAL _From an export file_).

  Real output from demos/ep005/capture.sh, "the server" session: a HOME and a keyring of its own,
  no store, the app's code and server.vars, and the file. \`folio ls\` printed the sandbox's full
  path to the store folder; the slide says ~/.folio, which it is there (HOME is the server's). The
  capture gives the passphrase on fd 3, which the slide leaves out: gpg asks for it. The server's
  last line, "server: stopped", is the capture stopping it, and is left out.

  The second point: the file opens with its passphrase, or, locked --to the server's public key,
  with the server's private key (MANUAL \`--from\`: "gpg asks for the file's passphrase, or uses
  your key the file is locked to"). Starting at boot and --restart are left out: the episode is
  about using the items elsewhere, not about running unattended.

  The session plays as the slide opens. No steps.
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
	import type { TerminalInput } from '@geekpresent/core/utils/terminalCore';

	const lines: TerminalInput[] = [
		{ cmd: 'folio ls' },
		{ out: 'folio: No ready Folio store at ~/.folio.', tone: 'error' },
		{ out: '  Create one with: folio init', tone: 'error' },
		{ cmd: 'folio exec -s --from server.folio \\\\' },
		{ cmd: '    --vars server.vars -- python3 server.py', cont: true },
		'server: database myapp_dev as app at localhost',
		'server: secrets: DB_PASSWORD, PASSWORD_PEPPER,',
		'  TOKEN_KEY — given (not shown)',
		'server: log level info; listening on :8080'
	];
<\/script>

<Shot kicker="use it there" title="<code>folio exec --from</code>" size={80}>
	<div class="term">
		<StepTerminal
			{...pace}
			autoplay
			stopAt={[]}
			controls={false}
			title="☁️ the server · no store"
			style="font-size: 0.62em"
			{lines}
		/>
	</div>
	<ul class="points">
		<li>the file is the store; nothing to import</li>
		<li>
			opened with its passphrase, <i>or</i> <br /><span class="dim"
				>the server's private key, if locked <code>--to</code> it</span
			>
		</li>
	</ul>
	<div class="safe">
		<div><b>Nothing is kept.</b></div>
		<div class="dim">
			The file is opened in a private folder, read, and removed before the app starts.
		</div>
	</div>
</Shot>

<Note>
	<p>
		On the server, where there is no Folio store, we can run \`folio exec\` with \`--from\`, to use the
		\`.folio\` file as the store.
	</p>
	<p>The file is opened in a private folder, read, and removed before the app starts.</p>
	<p>Nothing is kept, nothing is leaked.</p>
	<p>
		Depending on how the file was created and exported, this step needs either the passphrase or the
		private key.
	</p>
</Note>

<style>
	/* Tall enough for every line once the session has played (they need 545px of screen; measured). */
	.term {
		height: 610px;
	}
	.term > :global(.terminal) {
		height: 100%;
	}
	.points {
		margin: 0;
		padding-left: 1.1em;
		font-size: 44px;
		line-height: 1.35;
	}
	.points li + li {
		margin-top: 12px;
	}
	.safe {
		padding: 26px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-accent);
		border-radius: 14px;
		font-size: 42px;
		line-height: 1.35;
	}
	.points .dim {
		color: var(--ep-dim);
		font-size: 38px;
	}
	.safe .dim {
		color: var(--ep-dim);
		font-size: 38px;
	}
</style>
`,su=`<!--
  8 · get-it — the call to action (as EP004's): the GitHub release, Homebrew or the install script (README
  _Install_); the article, which goes through every piece; then all episodes and the README. Laid
  out as EP003's get-it, with a second QR code beside the release one that opens the article on the
  published site (nawaman.github.io/EnvFolio). The last line links ServerExample, the app of the episode (EP004's).
-->
<script>
	import { base } from '$app/paths';
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import QRCode from '@geekpresent/core/components/QRCode.svelte';
<\/script>

<!-- The big mark takes the morph names, so the small one at the foot of from grows into it. -->
<Shot morph={false}>
	<div class="hero">
		<img
			class="logo"
			src="{base}/logo-dark.svg"
			alt="Folio logo"
			style="view-transition-name: ep-logo"
		/>
		<div class="name" style="view-transition-name: ep-name">Folio</div>
	</div>
	<div class="where">
		<div class="label">Get it on GitHub</div>
		<code class="url">github.com/NawaMan/EnvFolio</code>
	</div>
	<!-- Two codes side by side, so the slide still fits: the release (as EP003) and the article. -->
	<div class="qr">
		<figure>
			<QRCode value="https://github.com/NawaMan/EnvFolio/releases/latest" size={300} />
			<figcaption>the release</figcaption>
		</figure>
		<figure>
			<QRCode value="https://nawaman.github.io/EnvFolio/ep005-portable-store-article" size={300} />
			<figcaption>the article</figcaption>
		</figure>
	</div>
	<div class="where">
		<div class="label">or with Homebrew, or the install script</div>
		<div class="install">
			<code class="brew"><span class="prompt">$</span> brew install nawaman/tap/folio</code>
		</div>
	</div>
	<p class="punch">Keep your secrets<br />out of plain sight.</p>
	<p class="more">
		<a href="{base}/">All episodes</a> ·
		<a href="https://github.com/NawaMan/EnvFolio#readme">README</a> ·
		<a href="https://github.com/NawaMan/ServerExample">ServerExample</a>
	</p>
</Shot>

<Note>
	<p>Get Folio today: from GitHub, Homebrew, or the install script.</p>
	<p>You can find the article, with more information, here.</p>
	<p>Keep your secrets out of plain sight.</p>
</Note>

<style>
	.hero {
		text-align: center;
	}
	.logo {
		display: block;
		width: 220px;
		height: 220px;
		margin: 0 auto 30px;
	}
	.name {
		font-size: 170px;
		font-weight: 300;
		line-height: 1;
	}
	.where {
		text-align: center;
	}
	.label {
		color: var(--ep-dim);
		font-size: 40px;
	}
	.url {
		font-size: 50px;
	}
	/* The install line, as a one-line terminal: the deck's panel, a green prompt. */
	.brew {
		display: inline-block;
		margin-top: 10px;
		padding: 14px 28px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		font-size: 42px;
	}
	.prompt {
		color: #00b356;
	}
	.install {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 14px;
	}
	.qr {
		display: flex;
		justify-content: center;
		gap: 80px;
	}
	figure {
		margin: 0;
		text-align: center;
	}
	figcaption {
		margin-top: 10px;
		color: var(--ep-dim);
		font-size: 34px;
	}
	.punch {
		margin: 0;
		font-size: 54px;
		font-weight: 700;
		text-align: center;
	}
	.more {
		margin: 0;
		color: var(--ep-dim);
		font-size: 36px;
		text-align: center;
	}
	.more a {
		color: var(--ep-accent);
	}
</style>
`,ou=`<!--
  2b · idea — the whole idea in one picture (../Flow.svelte; the article has it too): make the file
  where your store is, copy it to where the app runs, and run the app with it there, with no store.
  The next slides take each step in turn.

  The slide builds with the Note's sections: the laptop, \`folio export\` and the file as it opens;
  a Space brings the copy and the server; the next brings \`folio exec --from\` and the app (the
  Fragments are in ../Flow.svelte; the deck's \`stepTimeoutMs\` takes the next after 5 s).
-->
<script>
	import Shot from '../Shot.svelte';
	import Flow from '../Flow.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
<\/script>

<Shot kicker="the whole idea" title="Make it. Carry it. Use it." size={104}>
	<Steps transition="fly" duration={0.5}>
		<div class="pic"><Flow /></div>
	</Steps>
</Shot>

<Note>
	<p>Here is the mental model.</p>
	<p>On your laptop, where your store is, you run \`folio export\` to make the file.</p>
	<p><b>section 2</b></p>
	<p>Copy it to where the app runs, wherever that is.</p>
	<p><b>section 3</b></p>
	<p>And over there, you run \`folio exec --from\` to run the app with it.</p>
	<p>No store needed, and nothing left behind to leak.</p>
</Note>

<style>
	.pic {
		font-size: 50px;
	}
</style>
`,au=`<!--
  3 · inside — what a .folio file is: a small Folio store packed into one file, always locked
  (../Locks.svelte, the picture Folio draws itself; the article has it too). Lock 1 is the file's:
  a passphrase, or a public key (--to). Inside, a key made for this export only (Lock 2, a
  passphrase on it, only if you set one: no by default), and a pass store of only the chosen items,
  the secrets encrypted to that key, the texts signed with it. The store's own key never leaves
  (MANUAL \`folio export\`, _How it works_).

  No steps.
-->
<script>
	import Shot from '../Shot.svelte';
	import Locks from '../Locks.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<Shot kicker="what is in it" title="One locked file" size={116}>
	<div class="pic"><Locks /></div>
	<div class="safe">
		<div><b>Your store's key</b> never leaves your machine.</div>
		<div class="dim">The file has a key of its own.</div>
	</div>
</Shot>

<Note>
	<p>A \`.folio\` file is a small Folio store, in one file.</p>
	<p>There can be one or two locks: the file lock and the item lock.</p>
	<p>
		On the outer layer, \`Lock 1\` locks the whole file, with either a passphrase or a public key.
	</p>
	<p>On the inside, \`Lock 2\`, together with the key, protects the items.</p>
	<p>
		That is, \`Lock 2\` is a passphrase for the key, and it is optional: \`Lock 1\` already protects the
		whole thing, so \`Lock 2\` is not always needed.
	</p>
</Note>

<style>
	.pic {
		font-size: 42px;
	}
	.safe {
		padding: 26px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-accent);
		border-radius: 14px;
		font-size: 44px;
		line-height: 1.35;
	}
	.safe .dim {
		color: var(--ep-dim);
		font-size: 38px;
	}
</style>
`,ru=`<!--
  5 · leaked — a copy of the file leaks: it is still locked. Whoever finds it has encrypted data;
  no value in it can be read, the texts included (the whole file is locked: MANUAL \`folio export\`,
  "it is never written unlocked"). To open it takes the passphrase, or the secret key it is locked
  to. Send the passphrase another way than the file (MANUAL _From an export file_: "Anyone who has
  both the file and its passphrase has its items: bring them to the machine by different routes").
  The file is as safe as its passphrase (README _Security model_: "The secrets are as safe as your
  GPG key and its passphrase").

  Real output from demos/ep005/capture.sh, "a stranger" session: a copy of the file, in a HOME and
  a keyring of their own, no store. \`grep -a -c DEMO\` counts the lines with DEMO in them: every
  fake secret begins with DEMO-, and none shows (grep exits 1 on no match; the slide leaves that
  out). The capture tries a wrong passphrase on fd 3; the slide leaves that option out, as gpg's
  prompt would ask for it, and says so in a muted line, "(a wrong passphrase)", so gpg's "Bad
  session key" reads as what it is. Between gpg's line and Folio's, gzip and tar say they got nothing
  (three lines), left out here. \`file\`'s line is cut after "AES with 256-bit key".

  The session plays as the slide opens. No steps.
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
	import type { TerminalInput } from '@geekpresent/core/utils/terminalCore';

	const lines: TerminalInput[] = [
		{ cmd: 'file server.folio' },
		'server.folio: PGP symmetric key encrypted',
		'  data - AES with 256-bit key …',
		{ cmd: 'grep -a -c DEMO server.folio' },
		'0',
		{ cmd: 'folio ls --from server.folio' },
		{ out: '(a wrong passphrase)', tone: 'muted' },
		{ out: 'gpg: decryption failed: Bad session key', tone: 'error' },
		{ out: 'folio: Opening server.folio failed.', tone: 'error' }
	];
<\/script>

<Shot kicker="a copy leaks" title="Still locked" size={124}>
	<div class="term">
		<StepTerminal
			{...pace}
			autoplay
			stopAt={[]}
			controls={false}
			title="🕵️ someone with a copy"
			style="font-size: 0.62em"
			{lines}
		/>
	</div>
	<ul class="points">
		<li>a copy alone opens nothing <br /><span class="dim">not a secret, not even a text</span></li>
		<li>it takes the passphrase, <i>or</i> the matching secret key</li>
	</ul>
	<div class="safe">
		<div><b>Send the passphrase another way</b> than the file.</div>
		<div class="dim">The file is as safe as its passphrase.</div>
	</div>
</Shot>

<Note>
	<p>
		Now, say a copy of this \`.folio\` file leaks: it is left on a shared drive, or sent in an email.
	</p>
	<p>Whoever has the file would need to decrypt it.</p>
	<p>To open it, they need the passphrase, or the matching secret key.</p>
	<p>For security, send the passphrase separately from the file itself.</p>
</Note>

<style>
	/* Tall enough for every line once the session has played (they need 562px of screen; measured). */
	.term {
		height: 630px;
	}
	.term > :global(.terminal) {
		height: 100%;
	}
	.points {
		margin: 0;
		padding-left: 1.1em;
		font-size: 44px;
		line-height: 1.35;
	}
	.points li + li {
		margin-top: 12px;
	}
	.dim {
		color: var(--ep-dim);
		font-size: 38px;
	}
	.safe {
		padding: 26px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-accent);
		border-radius: 14px;
		font-size: 42px;
		line-height: 1.35;
	}
</style>
`,iu=`<!--
  1 · title — the Folio mark, big, alone on the slide, as EP002, EP003 and EP004 open. The
  narration is the bridge from EP004: the app got its values from your store; now it runs where
  your store is not.

  The icon and the word carry the same view-transition names as the small mark at the foot of
  every Shot (../Shot.svelte), so paging on (\`transition: 'morph'\` in pages.ts) glides them down
  into it (../view-transitions.css).
-->
<script>
	import { base } from '$app/paths';
	import EmptyPage from '@geekpresent/core/templates/EmptyPage.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<EmptyPage style="background: var(--ep-bg)">
	<div class="title">
		<img src="{base}/logo-dark.svg" alt="" style="view-transition-name: ep-logo" />
		<div class="name" style="view-transition-name: ep-name">Folio</div>
		<div class="sub">a store in one file</div>
	</div>
</EmptyPage>
<Note>
	<p>
		In the last episode, Folio gave an application its configuration values, straight from the
		store.
	</p>
	<p>
		But your app does not always run where your store is. So let's take the store with it, in one
		file.
	</p>
</Note>

<style>
	.title {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 40px;
		height: 100%;
		font-family: system-ui, sans-serif;
	}
	img {
		width: 400px;
		height: 400px;
	}
	.name {
		color: var(--ep-dim);
		font-size: 150px;
	}
	.sub {
		color: var(--ep-accent);
		font:
			600 48px 'Fira Code',
			monospace;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
</style>
`,lu=`<!-- 1 · elsewhere: the problem slide's question, as its Drake meme (../../ep005-portable-store/
     elsewhere.html: the author's choice of the meme's two frames). -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import drakeNo from '../../ep005-portable-store/elsewhere.html/drake-no.png';
	import drakeYes from '../../ep005-portable-store/elsewhere.html/drake-yes.png';
<\/script>

<SlideCard
	n={1}
	title="Needed elsewhere"
	kind="a server, a booth, CI: no store there"
	caption="What do you take there?"
>
	<div class="meme no">
		<img class="face" src={drakeNo} alt="Drake, turning it down" />
		<div class="pick">
			a <code>.env</code> file<br /><span class="sub">the secrets in plain text, again</span>
		</div>
	</div>
	<div class="meme no">
		<img class="face" src={drakeNo} alt="Drake, turning it down" />
		<div class="pick">
			your whole store, and its key<br /><span class="sub">everything you have, for one app</span>
		</div>
	</div>
	<div class="meme yes">
		<img class="face" src={drakeYes} alt="Drake, pointing at it, pleased" />
		<div class="pick">
			one <code>.folio</code> file<br /><span class="sub"
				>only what the app needs, always locked</span
			>
		</div>
	</div>
</SlideCard>

<style>
	.meme {
		display: grid;
		grid-template-columns: 150px 1fr;
		align-items: center;
		gap: 28px;
		padding: 12px 20px 12px 12px;
		border: 2px solid var(--ep-line);
		border-radius: 16px;
		background: var(--ep-panel);
	}
	.no {
		opacity: 0.72;
	}
	.yes {
		border: 3px solid #00b356;
	}
	.face {
		width: 150px;
		height: 150px;
		object-fit: cover;
		border-radius: 10px;
	}
	.pick {
		font-size: 36px;
		font-weight: 700;
		line-height: 1.3;
	}
	.sub {
		color: var(--ep-dim);
		font-size: 28px;
		font-weight: 400;
	}
</style>
`,cu=`<!-- 4 · export: the export slide's session, still (../../ep005-portable-store/export.html). -->
<script lang="ts">
	import SlideCard from '../SlideCard.svelte';
	import Session from '../Session.svelte';

	const T = (name: string) => ({ lead: '    ', out: \`📄\${name}\`, tone: 'ok' });
	const S = (name: string) => ({ lead: '    ', out: \`🔑\${name}\`, tone: 'warn' });
	const lines = [
		{ cmd: 'folio export --secrets \\\\' },
		{ cmd: '    --vars server.vars \\\\', cont: true },
		{ cmd: '    -o server.folio', cont: true },
		'✓ Vars files: server.vars',
		'✓ Items: 7 (texts: 4, secrets: 3)',
		T('db/host'),
		T('db/name'),
		S('db/password'),
		T('db/user'),
		S('auth/pepper'),
		S('auth/token-key'),
		T('company/support-email'),
		'✓ File: server.folio',
		'✓ Lock: a passphrase: ************'
	];
<\/script>

<SlideCard
	n={4}
	title="<code>folio export</code>"
	size={64}
	kind="make one, where your store is"
	caption="Only what <code>server.vars</code> names. Locked:<br />a passphrase, or <code>--to</code> a public key."
	captionSize={32}
>
	<Session title="💻 your laptop" size={23} {lines} />
</SlideCard>
`,pu=`<!-- 6 · from: the from slide's session, still (../../ep005-portable-store/from.html). -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import Session from '../Session.svelte';

	const lines = [
		{ cmd: 'folio ls' },
		{ out: 'folio: No ready Folio store at ~/.folio.', tone: 'error' },
		{ out: '  Create one with: folio init', tone: 'error' },
		{ cmd: 'folio exec --secrets --from server.folio \\\\' },
		{ cmd: '    --vars server.vars -- python3 server.py', cont: true },
		'server: database myapp_dev as app at localhost',
		'server: secrets: DB_PASSWORD, PASSWORD_PEPPER,',
		'  TOKEN_KEY — given (not shown)',
		'server: log level info; listening on :8080'
	];
<\/script>

<SlideCard
	n={6}
	title="<code>folio exec --from</code>"
	size={60}
	kind="use it there, with no store"
	caption="Opened in a private folder, read, and removed<br />before the app starts. Nothing is kept."
	captionSize={32}
>
	<Session title="☁️ the server · no store" size={28} {lines} />
</SlideCard>
`,du=`<!-- 7 · get it: EP005's get-it slide, the release QR code and Homebrew. -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import QRCode from '@geekpresent/core/components/QRCode.svelte';
<\/script>

<SlideCard
	n={7}
	title="Get Folio"
	kind="free and open source"
	caption="Keep your secrets out of plain sight."
>
	<div class="row">
		<QRCode value="https://github.com/NawaMan/EnvFolio/releases/latest" size={240} />
		<div class="ways">
			<div class="label">on GitHub</div>
			<code>github.com/NawaMan/EnvFolio</code>
			<div class="label">or with Homebrew</div>
			<code><span class="p">$</span> brew install nawaman/tap/folio</code>
		</div>
	</div>
</SlideCard>

<style>
	.row {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 40px;
	}
	.ways {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}
	.label {
		color: var(--ep-dim);
		font-size: 26px;
	}
	.label + code {
		margin-bottom: 18px;
	}
	code {
		font-size: 26px;
		white-space: nowrap;
	}
	.p {
		color: var(--ep-dim);
	}
</style>
`,uu=`<!-- 2 · idea: the whole idea, the deck's own picture (../../ep005-portable-store/Flow.svelte),
     all of it at once (its Fragments show outside a <Steps>). -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import Flow from '../../ep005-portable-store/Flow.svelte';
<\/script>

<SlideCard
	n={2}
	title="Make it. Carry it. Use it."
	size={54}
	kind="the whole idea"
	caption="No store needed there,<br />and nothing left behind."
	captionSize={36}
>
	<div class="pic"><Flow /></div>
</SlideCard>

<style>
	.pic {
		width: 760px;
		margin: 0 auto;
		font-size: 25px;
	}
</style>
`,hu=`<!-- 3 · inside: what is in a .folio file, the deck's own picture
     (../../ep005-portable-store/Locks.svelte). -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import Locks from '../../ep005-portable-store/Locks.svelte';
<\/script>

<SlideCard
	n={3}
	title="One locked file"
	kind="what is in a .folio file"
	caption="Your store's key never leaves your machine."
	captionSize={34}
>
	<div class="pic"><Locks /></div>
</SlideCard>

<style>
	.pic {
		width: 860px;
		margin: 0 auto;
		font-size: 34px;
	}
</style>
`,fu=`<!-- 5 · leaked: the leaked slide's session, still (../../ep005-portable-store/leaked.html). -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import Session from '../Session.svelte';

	const lines = [
		{ cmd: 'file server.folio' },
		'server.folio: PGP symmetric key encrypted',
		'  data - AES with 256-bit key …',
		{ cmd: 'grep -a -c DEMO server.folio' },
		'0',
		{ cmd: 'folio ls --from server.folio' },
		{ out: '(a wrong passphrase)', tone: 'muted' },
		{ out: 'gpg: decryption failed: Bad session key', tone: 'error' },
		{ out: 'folio: Opening server.folio failed.', tone: 'error' }
	];
<\/script>

<SlideCard
	n={5}
	title="A copy leaks: still locked"
	size={60}
	kind="not a secret, not even a text"
	caption="It takes the passphrase, or the matching<br />secret key. Send the passphrase another way."
	captionSize={32}
>
	<Session title="🕵️ someone with a copy" size={30} {lines} />
</SlideCard>
`,vu=Object.assign({"/src/routes/_handout/[deck].html/+page.svelte":td,"/src/routes/ep001-envfolio-intro/anywhere.html/+page.svelte":ed,"/src/routes/ep001-envfolio-intro/exec-multiple.html/+page.svelte":nd,"/src/routes/ep001-envfolio-intro/exec.html/+page.svelte":sd,"/src/routes/ep001-envfolio-intro/get-it.html/+page.svelte":od,"/src/routes/ep001-envfolio-intro/meet.html/+page.svelte":ad,"/src/routes/ep001-envfolio-intro/problem.html/+page.svelte":rd,"/src/routes/ep001-envfolio-intro/spread.html/+page.svelte":id,"/src/routes/ep001-envfolio-intro/texts-and-secrets.html/+page.svelte":ld,"/src/routes/ep001-envfolio-intro/trust.html/+page.svelte":cd,"/src/routes/ep001-envfolio-intro/vars.html/+page.svelte":pd,"/src/routes/ep002-by-design/clipboard.html/+page.svelte":dd,"/src/routes/ep002-by-design/get-it.html/+page.svelte":ud,"/src/routes/ep002-by-design/key.html/+page.svelte":hd,"/src/routes/ep002-by-design/names.html/+page.svelte":fd,"/src/routes/ep002-by-design/portable.html/+page.svelte":vd,"/src/routes/ep002-by-design/readable.html/+page.svelte":md,"/src/routes/ep002-by-design/script.html/+page.svelte":gd,"/src/routes/ep002-by-design/secure.html/+page.svelte":bd,"/src/routes/ep002-by-design/start.html/+page.svelte":yd,"/src/routes/ep002-by-design/store.html/+page.svelte":wd,"/src/routes/ep002-by-design/three-ways.html/+page.svelte":kd,"/src/routes/ep002-by-design/title.html/+page.svelte":xd,"/src/routes/ep002-by-design/vars.html/+page.svelte":_d,"/src/routes/ep003-get-started/exec.html/+page.svelte":Sd,"/src/routes/ep003-get-started/get-it.html/+page.svelte":Ed,"/src/routes/ep003-get-started/init.html/+page.svelte":Td,"/src/routes/ep003-get-started/insert.html/+page.svelte":Ad,"/src/routes/ep003-get-started/install.html/+page.svelte":Nd,"/src/routes/ep003-get-started/ls.html/+page.svelte":Pd,"/src/routes/ep003-get-started/more.html/+page.svelte":Md,"/src/routes/ep003-get-started/shell.html/+page.svelte":Cd,"/src/routes/ep003-get-started/start.html/+page.svelte":Dd,"/src/routes/ep003-get-started/title.html/+page.svelte":Rd,"/src/routes/ep004-app-config/check.html/+page.svelte":zd,"/src/routes/ep004-app-config/contract.html/+page.svelte":Fd,"/src/routes/ep004-app-config/env.html/+page.svelte":Ld,"/src/routes/ep004-app-config/examples.html/+page.svelte":Od,"/src/routes/ep004-app-config/get-it.html/+page.svelte":$d,"/src/routes/ep004-app-config/run.html/+page.svelte":Id,"/src/routes/ep004-app-config/title.html/+page.svelte":Hd,"/src/routes/ep004-app-config/where.html/+page.svelte":Bd,"/src/routes/ep004-slide-cards/after.html/+page.svelte":Kd,"/src/routes/ep004-slide-cards/before.html/+page.svelte":qd,"/src/routes/ep004-slide-cards/check.html/+page.svelte":Ud,"/src/routes/ep004-slide-cards/contract.html/+page.svelte":Gd,"/src/routes/ep004-slide-cards/get-it.html/+page.svelte":Wd,"/src/routes/ep004-slide-cards/run.html/+page.svelte":jd,"/src/routes/ep004-vars-cards/constant.html/+page.svelte":Vd,"/src/routes/ep004-vars-cards/env.html/+page.svelte":Yd,"/src/routes/ep004-vars-cards/first.html/+page.svelte":Qd,"/src/routes/ep004-vars-cards/folder.html/+page.svelte":Xd,"/src/routes/ep004-vars-cards/item.html/+page.svelte":Jd,"/src/routes/ep004-vars-cards/name.html/+page.svelte":Zd,"/src/routes/ep005-portable-store/elsewhere.html/+page.svelte":tu,"/src/routes/ep005-portable-store/export.html/+page.svelte":eu,"/src/routes/ep005-portable-store/from.html/+page.svelte":nu,"/src/routes/ep005-portable-store/get-it.html/+page.svelte":su,"/src/routes/ep005-portable-store/idea.html/+page.svelte":ou,"/src/routes/ep005-portable-store/inside.html/+page.svelte":au,"/src/routes/ep005-portable-store/leaked.html/+page.svelte":ru,"/src/routes/ep005-portable-store/title.html/+page.svelte":iu,"/src/routes/ep005-slide-cards/elsewhere.html/+page.svelte":lu,"/src/routes/ep005-slide-cards/export.html/+page.svelte":cu,"/src/routes/ep005-slide-cards/from.html/+page.svelte":pu,"/src/routes/ep005-slide-cards/get-it.html/+page.svelte":du,"/src/routes/ep005-slide-cards/idea.html/+page.svelte":uu,"/src/routes/ep005-slide-cards/inside.html/+page.svelte":hu,"/src/routes/ep005-slide-cards/leaked.html/+page.svelte":fu}),mu=Xp(vu);function gu(n,e){var o;return((o=mu[n])==null?void 0:o[e])??""}function Li(n,e){return(e??[]).map((o,r)=>({path:o.path,title:o.title,text:gu(n,o.path),number:r+1}))}const js=$e(!1),Vs=$e(!1),Oi=$e(0),$i=$e(0);let oo;const Ii=5e3;function wa(n=Ii){js.set(!0),oo&&clearTimeout(oo),oo=setTimeout(()=>{js.set(!1),oo=void 0},n)}function Hi(){js.set(!1),Vs.set(!1),oo&&(clearTimeout(oo),oo=void 0)}function Wr(){Vs.set(!0)}function os(){Vs.set(!1)}function Bi(){const n=!ve(Vs);return Vs.set(n),n}function $n(n=Ii){ve(js)&&wa(n)}function bu(){Oi.update(n=>n+1),wa()}function yu(){$i.update(n=>n+1),wa()}const Xa="return",Ki=",",wu=/^[A-Za-z0-9][A-Za-z0-9._-]*$/;function To(n){return typeof n!="string"||n.length===0||n.length>128||n.includes("..")?!1:wu.test(n)}function pr(n){if(typeof n!="string"||!n.trim())return[];let e=n.trim();try{e.includes("%")&&(e=decodeURIComponent(e))}catch{}return e.split(Ki).map(o=>o.trim()).filter(To)}function qi(n){return!Array.isArray(n)||!n.length?"":n.filter(To).join(Ki)}function Ui(n){return n?pr(n.get(Xa)):[]}function Gi(n){const e=typeof n=="string"?n.trim():"";return e?`gp-catalog-return:${e}`:"gp-catalog-return"}function jr(n,e){return!n||!To(n)?!1:!(Array.isArray(e)?e:[]).some(r=>r&&r.path===n)}function ku(n,e,o,r=null){const a=Ui(n);if(!o)return a;try{const i=pr(o.getItem(Gi(e)));return a.length?i.length?Wi(i,a,r):a:i}catch{return a}}function Wi(n,e,o=null){const r=Array.isArray(n)?n.filter(To):[],a=Array.isArray(e)?e.filter(To):[];if(!a.length)return r;if(!r.length||a.length>=r.length&&r.every((i,l)=>a[l]===i))return a;if(r.length>a.length){const i=r.length-a.length;if(a.every((l,g)=>r[i+g]===l))return r}if(o){const i=[];for(const l of r)if(jr(l,o))i.push(l);else break;if(i.length&&a.every(l=>!jr(l,o))&&!i.every((l,g)=>a[g]===l))return[...i,...a]}return a}function xu(n,e,o,r=null){var i;if(!o)return;const a=Ui(n);if(a.length)try{const l=Gi(e);let g=[];try{g=pr(((i=o.getItem)==null?void 0:i.call(o,l))??null)}catch{g=[]}const f=Wi(g,a,r);o.setItem(l,qi(f))}catch{}}function ji(n,e){if(!n||n.includes(`${Xa}=`))return n;const o=Array.isArray(e)?qi(e):e&&To(e)?e:"";if(!o)return n;const r=n.includes("?")?"&":"?";return`${n}${r}${Xa}=${encodeURIComponent(o)}`}function _u(n,e){const o=r=>r?ji(r,e):void 0;return{first:o(n.first),last:o(n.last),prev:o(n.prev),next:o(n.next)}}var Su=S('<div id="article" class="svelte-1y00a4v"><a class="svelte-1y00a4v"> </a></div>'),Eu=S('<span class="snippet svelte-1y00a4v"> </span>'),Tu=S('<li><a class="svelte-1y00a4v"><span class="hit-title svelte-1y00a4v"> </span> <!></a></li>'),Au=S('<ol class="results svelte-1y00a4v" aria-label="Search results"></ol>'),Nu=S('<p class="no-matches svelte-1y00a4v" role="status"> </p>'),Pu=S('<li><a class="svelte-1y00a4v"> </a></li>'),Mu=S('<ol class="svelte-1y00a4v"></ol>'),Cu=S('<div class="content svelte-1y00a4v"><div class="head svelte-1y00a4v"><!> <input class="search svelte-1y00a4v" type="search" placeholder="Search slides…" aria-label="Search slides"/></div> <div class="scroll svelte-1y00a4v"><!></div></div>'),Du=S("<div><!> <!></div>");function Ru(n,e){Ge(e,!1);const o=()=>ft(rr,"$page",a),r=()=>ft(q,"$isContentVisible",a),[a,i]=Hn(),l=c(),g=c(),f=c(),N=c(),y=c(),j=c(),L=c();let z=v(e,"pages",24,()=>[]),E=v(e,"deck",8,""),C=v(e,"docs",8,null),B=v(e,"returnTo",8,null);function I($){return ji(`./${$}`,B())}let D=c(""),R=c(-1),nt=c("");function X($){s(R,Fi(t(R)<0?t(L):t(R),$,t(j).length))}function at(){var ot;const $=t(R)<0&&t(y)?0:t(R),O=(ot=t(U))==null?void 0:ot.querySelectorAll(".scroll ol li a"),Y=O==null?void 0:O[$];return Y?(Y.click(),_(),!0):!1}function st($){return $.key==="ArrowDown"?(X(1),!0):$.key==="ArrowUp"?(X(-1),!0):$.key==="Enter"?at():!1}let kt=v(e,"article",8,!1),tt=v(e,"bar",8,!1),M=v(e,"articleText",8,"View as article"),G=v(e,"articleHref",8,"../text.html"),U=c(),q=$e(!1);const w=Oi.subscribe($=>{$>0&&q.set(!0)});function k(){q.update($=>!$)}function _(){q.update($=>!1)}function T(){t(y)?s(D,""):_()}function mt($){if(r()){if($.key==="Escape"){$.preventDefault(),T();return}st($)&&$.preventDefault()}}function _t($){if($.stopPropagation(),$.key==="Escape"){$.preventDefault(),T();return}st($)&&$.preventDefault()}function et($){$.focus()}function gt($,O){const Y=ot=>{ot&&typeof $.scrollIntoView=="function"&&$.scrollIntoView({block:"nearest"})};return Y(O),{update:Y}}function F($){t(U)&&!t(U).contains($.target)&&_()}Jn(()=>{window.addEventListener("keydown",mt),document.addEventListener("click",F)}),is(()=>{w(),window.removeEventListener("keydown",mt),document.removeEventListener("click",F)}),x(()=>Z(z()),()=>{s(l,Ao(z()))}),x(()=>o(),()=>{s(g,Ip(o().url.pathname))}),x(()=>(Z(C()),Z(E()),t(l)),()=>{s(f,C()??Li(E(),t(l)))}),x(()=>(t(f),t(D)),()=>{s(N,zi(t(f),t(D)))}),x(()=>t(D),()=>{s(y,t(D).trim().length>0)}),x(()=>(t(y),t(N),t(l)),()=>{s(j,t(y)?t(N):t(l))}),x(()=>(t(D),t(nt)),()=>{t(D)!==t(nt)&&(s(nt,t(D)),s(R,-1))}),x(()=>(t(y),t(l),t(g)),()=>{s(L,t(y)?-1:t(l).findIndex($=>$.path===t(g)))}),Rn(),_n();var pt=Du();let vt;var ut=u(pt);Un(ut,{chrome:!0,text:"Table of Contents",hoverText:"Table of Contents",mnemonic:"T",get isSelected(){return r()},$$events:{click:k}});var lt=d(ut,2);{var dt=$=>{var O=Cu(),Y=u(O),ot=u(Y);{var Nt=bt=>{var yt=Su(),$t=u(yt),Qt=u($t,!0);p($t),p(yt),W(()=>{H($t,"href",G()),xt(Qt,M())}),m(bt,yt)};K(ot,bt=>{kt()&&bt(Nt)})}var Dt=d(ot,2);rs(Dt),ao(()=>As(Dt,()=>t(D),bt=>s(D,bt))),ao(()=>Q("keydown",Dt,_t)),wo(Dt,bt=>et==null?void 0:et(bt)),p(Y);var se=d(Y,2),Ht=u(se);{var St=bt=>{var yt=fn(),$t=Gt(yt);{var Qt=Ft=>{var pe=Au();In(pe,5,()=>t(N),ys,(de,re,me)=>{let ke=()=>t(re).path,en=()=>t(re).title,vn=()=>t(re).snippet;var Rt=Tu();let Ye;var Ie=u(Rt),Sn=u(Ie),cs=u(Sn,!0);p(Sn);var ge=d(Sn,2);{var xe=En=>{var Pn=Eu(),mn=u(Pn,!0);p(Pn),W(()=>xt(mn,vn())),m(En,Pn)};K(ge,En=>{vn()&&En(xe)})}p(Ie),wo(Ie,(En,Pn)=>gt==null?void 0:gt(En,Pn),()=>me===t(R)),p(Rt),W(En=>{Ye=Pt(Rt,1,"svelte-1y00a4v",null,Ye,{current:ke()===t(g),selected:me===t(R)}),H(Ie,"href",En),H(Ie,"aria-current",ke()===t(g)?"page":void 0),xt(cs,en())},[()=>(ke(),rt(()=>I(ke())))]),m(de,Rt)}),p(pe),m(Ft,pe)},Vt=Ft=>{var pe=Nu(),de=u(pe);p(pe),W(re=>xt(de,`No slides match “${re??""}”.`),[()=>(t(D),rt(()=>t(D).trim()))]),m(Ft,pe)};K($t,Ft=>{t(N),rt(()=>t(N).length)?Ft(Qt):Ft(Vt,-1)})}m(bt,yt)},Et=bt=>{var yt=Mu();In(yt,5,()=>t(l),ys,($t,Qt,Vt)=>{let Ft=()=>t(Qt).path,pe=()=>t(Qt).title;var de=Pu();let re;var me=u(de),ke=u(me,!0);p(me),wo(me,(en,vn)=>gt==null?void 0:gt(en,vn),()=>t(R)<0?Ft()===t(g):Vt===t(R)),p(de),W(en=>{re=Pt(de,1,"svelte-1y00a4v",null,re,{current:Ft()===t(g),selected:Vt===t(R)}),H(me,"href",en),H(me,"aria-current",Ft()===t(g)?"page":void 0),xt(ke,pe())},[()=>(Ft(),rt(()=>I(Ft())))]),m($t,de)}),p(yt),m(bt,yt)};K(Ht,bt=>{t(y)?bt(St):bt(Et,-1)})}p(se),p(O),m($,O)};K(lt,$=>{r()&&$(dt)})}p(pt),Ae(pt,$=>s(U,$),()=>t(U)),W(()=>vt=Pt(pt,1,"toc gp-chrome no-print svelte-1y00a4v",null,vt,{expanded:r(),bar:tt()})),m(n,pt),We(),i()}const Ts=$e(!1),zu=$e(!1),Is=$e(!1),Fu="/__geekpresent/page-add",Lu="/__geekpresent/page-remove",Ou="/__geekpresent/page-duplicate",$u="/__geekpresent/page-rename",Iu="/__geekpresent/page-refs";async function ka(n,e){let o;try{o=await fetch(n,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)})}catch{return{error:"network error — is the dev server running?"}}let r={};try{r=await o.json()}catch{r={error:o.ok?"empty response":`HTTP ${o.status}`}}return o.ok?{ok:!0,...r}:{error:r.error||`HTTP ${o.status}`}}async function Hu(n){return ka(Fu,{deck:n.deck,path:n.path,title:n.title,template:n.template,after:n.after??null})}async function Bu(n){return ka(Lu,{deck:n.deck,path:n.path,deleteFiles:!!n.deleteFiles})}async function Ku(n){return ka(Ou,n)}async function qu(n){return ka($u,n)}async function Uu(n,e){try{const o=await fetch(`${Iu}?deck=${encodeURIComponent(n)}&path=${encodeURIComponent(e)}`);if(!o.ok)return[];const r=await o.json();return Array.isArray(r.refs)?r.refs:[]}catch{return[]}}const Vi=/^[a-z0-9][a-z0-9-]*$/;function Fa(n){const e=String(n??"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").replace(/-+/g,"-");return!e||!Vi.test(e)?"slide":e.length>48?e.slice(0,48).replace(/-+$/,"")||"slide":e}function Gu(n){let e=String(n??"").trim().toLowerCase();if(!e||e.includes("/")||e.includes("\\")||e.includes(".."))return null;e=e.replace(/^\.+/,""),e.endsWith(".html")||(e=e.replace(/\.html?$/i,""),e=`${e}.html`);const o=e.replace(/\.html$/i,"");return Vi.test(o)?`${o}.html`:null}function Jo(n,e=0){return Number.isFinite(n)?n:e}function Vr(n,e,o,r){const a=Jo(n),i=Jo(e),l=Jo(o),g=Jo(r);return a<=0||i<=0||l<=0||g<=0?0:Math.min(a/l,i/g)}function Wu(n,e){return Ao(Array.isArray(n)?n:[]).map((r,a)=>({number:a+1,path:r.path,title:r.title,src:`./${r.path}?clean`,isCurrent:r.path===e}))}function ju(n,e){const o=Array.isArray(n)?n:[],r=(typeof e=="string"?e:"").trim().toLowerCase();return r?o.filter(a=>{if(!a)return!1;const i=typeof a.title=="string"?a.title:"",l=typeof a.path=="string"?a.path:"",g=l.replace(/\.html$/i,""),f=String(a.number??"");return i.toLowerCase().includes(r)||l.toLowerCase().includes(r)||g.toLowerCase().includes(r)||f.includes(r)}):o}function dr(n){const e=n;return e?e.isContentEditable?!0:/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName??""):!1}function Vu(n,e){return n.ctrlKey||n.metaKey||n.altKey||dr(n.target)?"ignore":n.key==="Escape"?e?"close":"ignore":n.defaultPrevented?"ignore":n.key==="o"||n.key==="O"?e?"close":"open":"ignore"}function Yu(n,e){const o=new Set;for(const r of n)Number.isFinite(r)&&o.add(r);return Number.isFinite(e)&&e>0&&o.add(e),o}function Qu(n,e){return e?e.bottom<n.top?"above":e.top>n.bottom?"below":"visible":"unknown"}function Xu(n,e=1){if(n.length===0)return 1;const o=n[0];let r=0;for(const a of n){if(Math.abs(a-o)>e)break;r++}return Math.max(1,r)}function Ju(n,e){return!Number.isFinite(n)||!Number.isFinite(e)||e<=0?1:Math.max(1,Math.floor(n/e))}function Zu(n,e,o,r,a){if(e<=0)return 0;const i=Math.max(1,o),l=Math.max(1,r);switch(a){case"left":return Math.min(e,Math.max(1,n-1));case"right":return Math.min(e,Math.max(1,n+1));case"up":return Math.min(e,Math.max(1,n-i));case"down":return Math.min(e,Math.max(1,n+i));case"pageUp":return Math.min(e,Math.max(1,n-i*l));case"pageDown":return Math.min(e,Math.max(1,n+i*l));case"first":return 1;case"last":return e}}function th(n){if(n.ctrlKey||n.metaKey||n.altKey||dr(n.target))return"ignore";switch(n.key){case"ArrowLeft":return"left";case"ArrowRight":return"right";case"ArrowUp":return"up";case"ArrowDown":return"down";case"Home":return"first";case"End":return"last";case"PageUp":return"pageUp";case"PageDown":return"pageDown";case"Enter":return"commit";case" ":case"Spacebar":return"toCurrent";default:return"ignore"}}var eh=S('<button type="button" class="status-open svelte-1le0vsx">Open</button>'),nh=S("<span> <!></span>"),sh=S('<span class="current-arrow svelte-1le0vsx" aria-hidden="true">▲</span>'),oh=S('<span class="current-arrow svelte-1le0vsx" aria-hidden="true">▼</span>'),ah=S(`<button type="button" title="Scroll to the slide you're on"><!>CURRENT</button>`),rh=S('<button type="button" class="edit-btn add-head-btn svelte-1le0vsx" title="Add a slide at the end of the deck">ADD</button>'),ih=S('<kbd class="edit-kbd svelte-1le0vsx">E</kbd>'),lh=S('ADD · + between · ✎ rename · ⧉ duplicate · × remove · <kbd class="svelte-1le0vsx">E</kbd> done · <kbd class="svelte-1le0vsx">Esc</kbd>',1),ch=S('arrows move · <kbd class="svelte-1le0vsx">Tab</kbd> filter · <kbd class="svelte-1le0vsx">↵</kbd> select · <kbd class="svelte-1le0vsx">Space</kbd> current · <kbd class="svelte-1le0vsx">Esc</kbd>',1),ph=S('<option class="svelte-1le0vsx"> </option>'),dh=S('<label class="svelte-1le0vsx"><span class="svelte-1le0vsx">Template</span> <select class="svelte-1le0vsx"><option class="svelte-1le0vsx">ContentPage</option><option class="svelte-1le0vsx">TitlePage</option></select></label> <label class="svelte-1le0vsx"><span class="svelte-1le0vsx">After</span> <select class="svelte-1le0vsx"><option class="svelte-1le0vsx">(end of deck)</option><!></select></label>',1),uh=S('<p class="add-form-note svelte-1le0vsx">A new path moves the folder and rewrites links to it under <code class="svelte-1le0vsx">src/routes</code>.</p>'),hh=S('<label class="add-form-check svelte-1le0vsx"><input type="checkbox" class="svelte-1le0vsx"/> <span class="svelte-1le0vsx"> </span></label>'),fh=S('<div class="add-form-wrap svelte-1le0vsx"><form class="add-form svelte-1le0vsx"><div class="add-form-title svelte-1le0vsx"><!></div> <label class="svelte-1le0vsx"><span class="svelte-1le0vsx">Title</span> <input type="text" placeholder="My new slide" class="svelte-1le0vsx"/></label> <label class="svelte-1le0vsx"><span class="svelte-1le0vsx">Path</span> <input type="text" placeholder="my-new-slide.html" spellcheck="false" class="svelte-1le0vsx"/></label> <!> <!> <div class="add-form-actions svelte-1le0vsx"><button type="button" class="form-btn ghost svelte-1le0vsx">Cancel</button> <button type="submit" class="form-btn svelte-1le0vsx"> </button></div></form></div>'),vh=S(' <code class="svelte-1le0vsx"> </code>',1),mh=S("Still linked from: <!> — those links will break.",1),gh=S(`<div class="add-form-wrap svelte-1le0vsx"><div class="add-form remove-dialog svelte-1le0vsx" role="alertdialog"><div class="add-form-title svelte-1le0vsx"> </div> <p class="add-form-note svelte-1le0vsx"><b class="svelte-1le0vsx">Unlist</b> drops it from <code class="svelte-1le0vsx">pages.ts</code> and keeps the folder. <b class="svelte-1le0vsx">Delete files</b> also removes the folder and everything in it — files git
					does not track cannot be recovered.</p> <p class="add-form-note refs svelte-1le0vsx"><!></p> <div class="add-form-actions svelte-1le0vsx"><button type="button" class="form-btn ghost svelte-1le0vsx">Cancel</button> <button type="button" class="form-btn svelte-1le0vsx">Unlist</button> <button type="button" class="form-btn danger svelte-1le0vsx">Delete files</button></div></div></div>`),bh=S('<p class="no-matches svelte-1le0vsx" role="status"> </p>'),yh=S('<iframe class="frame svelte-1le0vsx" tabindex="-1" loading="lazy"></iframe>'),wh=S('<span class="card svelte-1le0vsx"> </span>'),kh=S('<span class="path-line svelte-1le0vsx"> </span>'),xh=S('<span class="tile-tools svelte-1le0vsx"><button type="button" class="tile-tool tile-rename svelte-1le0vsx" title="Rename (title and/or path)">✎</button> <button type="button" class="tile-tool tile-duplicate svelte-1le0vsx" title="Duplicate">⧉</button> <button type="button" class="tile-tool tile-remove svelte-1le0vsx" title="Remove (unlist or delete)">×</button></span> <button type="button" class="gutter-add svelte-1le0vsx" title="Add slide after this one">+</button>',1),_h=S('<div class="tile-wrap svelte-1le0vsx"><button type="button"><span class="shot svelte-1le0vsx"><!></span> <span class="label svelte-1le0vsx"><span class="num svelte-1le0vsx"> </span> <span class="name svelte-1le0vsx"> </span></span> <!></button> <!></div>'),Sh=S("<div></div>"),Eh=S('<div role="presentation"><div class="head svelte-1le0vsx"><span class="head-title svelte-1le0vsx"> </span> <span class="head-count svelte-1le0vsx"><!></span> <input class="search svelte-1le0vsx" type="search" placeholder="Filter title, file, #…" aria-label="Filter overview by title, file name, or page number"/> <!> <span class="head-actions svelte-1le0vsx"><!> <!> <button type="button" aria-keyshortcuts="e"> <!></button> <span class="head-hint svelte-1le0vsx"><!></span></span></div> <!> <!> <!></div>');function Yr(n,e){Ge(e,!1);const o=()=>ft(Is,"$overviewEditMode",i),r=()=>ft(zu,"$canEditDeck",i),a=()=>ft(Ts,"$overviewOpen",i),[i,l]=Hn(),g=c(),f=c(),N=c(),y=c(),j=c();let L=v(e,"pages",24,()=>[]),z=v(e,"width",8,1920),E=v(e,"height",8,1080),C=v(e,"currentPath",8,""),B=v(e,"deck",8,""),I=v(e,"present",8,!1);const D=ga();let R=c(""),nt=c(),X=c(new Set),at=c(!1),st=c([]),kt=c([]),tt=c(),M=c();const G=new Map;let U=c("unknown");function q(){if(!t(tt)){s(U,"unknown");return}const A=G.get(t(y));s(U,Qu(t(tt).getBoundingClientRect(),A?A.getBoundingClientRect():null))}let w;function k(){w==null&&(w=requestAnimationFrame(()=>{w=void 0,q()}))}function _(){var A;(A=G.get(t(y)))==null||A.scrollIntoView({block:"center",behavior:"smooth"})}let T=c(0);function mt(A){var it;(it=G.get(A))==null||it.focus()}function _t(A=t(T)){var it;return A>0&&t(f).some(zt=>zt.number===A)?A:t(y)>0&&t(f).some(zt=>zt.number===t(y))?t(y):((it=t(f)[0])==null?void 0:it.number)??0}function et(){var A,it,zt;(A=t(nt))==null||A.focus(),(zt=(it=t(nt))==null?void 0:it.select)==null||zt.call(it)}function gt(A){if(A.stopPropagation(),A.key==="Tab"){A.preventDefault();const it=_t();it>0&&(s(T,it),So().then(()=>mt(it)));return}if(A.key==="Escape"){if(A.preventDefault(),t(N)){s(R,"");return}if(t(ut)){xe();return}if(o()){me();return}re()}}function F(){return Xu(t(f).map(A=>{var it;return((it=G.get(A.number))==null?void 0:it.getBoundingClientRect().top)??0}))}function pt(A){var Xe,Je;if(!t(tt)||t(f).length===0)return 1;const it=(Xe=G.get(t(f)[0].number))==null?void 0:Xe.getBoundingClientRect().top,zt=t(f)[A],jt=zt?(Je=G.get(zt.number))==null?void 0:Je.getBoundingClientRect().top:void 0,ue=it!=null&&jt!=null?jt-it:0;return Ju(t(tt).getBoundingClientRect().height,ue)}function vt(A){var Je;if(A.key==="Tab"){A.preventDefault(),A.stopPropagation(),et();return}const it=th(A);if(it==="ignore"||t(f).length===0)return;if(A.preventDefault(),A.stopPropagation(),it==="commit"){const ln=t(f).find(ts=>ts.number===t(T))??t(f)[0];ln&&Gn(ln.path,ln.number);return}if(it==="toCurrent"){t(y)>0&&t(f).some(ln=>ln.number===t(y))&&(s(T,t(y)),mt(t(T)));return}const zt=t(f).findIndex(ln=>ln.number===t(T)),jt=zt>=0?zt+1:1,ue=F(),Xe=Zu(jt,t(f).length,ue,pt(ue),it);s(T,((Je=t(f)[Xe-1])==null?void 0:Je.number)??0),mt(t(T))}let ut=c(!1),lt=c("add"),dt=c(""),$=c(null),O=c([]),Y=c(!1),ot=c(""),Nt=c(""),Dt=c("content"),se=c(""),Ht=c(!1),St=c(!1),Et=c(""),bt=c("info"),yt=c(""),$t=c(!0),Qt=c(""),Vt=c(""),Ft;function pe(A,it){var zt;return A.dataset.tile=String(it),G.set(it,A),(zt=t(M))==null||zt.observe(A),{destroy(){var jt;G.delete(it),(jt=t(M))==null||jt.unobserve(A)}}}function de(){if(!(typeof IntersectionObserver>"u"||t(M))){s(M,new IntersectionObserver(A=>{var zt;let it=!1;for(const jt of A){if(!jt.isIntersecting)continue;const ue=Number(jt.target.dataset.tile);Number.isFinite(ue)&&!t(X).has(ue)&&(t(X).add(ue),it=!0),(zt=t(M))==null||zt.unobserve(jt.target)}it&&s(X,new Set(t(X)))},{root:t(tt)??null,rootMargin:"400px 0px"}));for(const A of G.values())t(M).observe(A)}}function re(){s(ut,!1),s($,null),Is.set(!1),s(Et,""),s(yt,""),s(R,""),Ts.set(!1)}function me(){s(ut,!1),s($,null),s(Et,""),s(yt,""),Is.set(!1)}function ke(){s(Qt,"NOT ALLOWED"),s(Vt,"Edit deck only works in vite dev — a static host has no source tree."),Ft&&clearTimeout(Ft),Ft=setTimeout(()=>{s(Qt,""),s(Vt,"")},2600)}function en(){if(!r()){ke();return}o()?me():(Is.set(!0),s(Et,""))}function vn(A=""){if(!r()){ke();return}o()||Is.set(!0),s(lt,"add"),s(dt,""),s($,null),s(ot,""),s(Nt,"slide.html"),s(Dt,"content"),s(se,A),s(Ht,!1),s($t,!0),s(yt,""),s(ut,!0),s(Et,"")}function Rt(A,it){if(!r()){ke();return}s(lt,"rename"),s(dt,A),s($,null),s(ot,it),s(Nt,A),s(Ht,!0),s(yt,""),s(ut,!0),s(Et,"")}function Ye(A,it){if(!r()){ke();return}s(lt,"duplicate"),s(dt,A),s($,null),s(ot,`${it} (copy)`),s(Nt,`${Fa(t(ot))}.html`),s(Ht,!1),s($t,!0),s(yt,""),s(ut,!0),s(Et,"")}function Ie(){t(lt)==="rename"?cs():t(lt)==="duplicate"?ge():En()}function Sn(){if(!r())return ke(),null;if(!B())return s(bt,"error"),s(Et,"No deck name — cannot write pages.ts."),null;const A=Gu(t(Nt));if(!A)return s(bt,"error"),s(Et,"Path must look like my-slide.html (lowercase, hyphens)."),null;const it=t(ot).trim();return it?{path:A,title:it}:(s(bt,"error"),s(Et,"Title is required."),null)}async function cs(){var ue;const A=Sn();if(!A)return;const it=t(dt);s(St,!0),s(bt,"info"),s(Et,"Renaming…");const zt=await qu({deck:B(),path:it,newPath:A.path,title:A.title});if(s(St,!1),zt.error){s(bt,"error"),s(Et,zt.error);return}if(s(ut,!1),A.path!==it&&it===C()){Gn(A.path,t(y));return}const jt=((ue=zt.updated)==null?void 0:ue.length)??0;s(bt,"ok"),s(Et,A.path===it?`Renamed ${it}`:`Renamed ${it} → ${A.path}${jt?` · links updated in ${jt} file${jt===1?"":"s"}`:""}`)}async function ge(){var Xe;const A=Sn();if(!A)return;const it=t($t),zt=t(dt);s(St,!0),s(bt,"info"),s(Et,"Duplicating…");const jt=await Ku({deck:B(),path:zt,newPath:A.path,title:A.title});if(s(St,!1),jt.error){s(bt,"error"),s(Et,jt.error);return}s(ut,!1);const ue=(((Xe=t(g).find(Je=>Je.path===zt))==null?void 0:Xe.number)??t(y))+1;if(it){Gn(A.path,ue);return}s(bt,"ok"),s(Et,`Duplicated ${zt} → ${A.path}`),s(yt,A.path)}function xe(){s(ut,!1),s(Et,"")}async function En(){const A=Sn();if(!A)return;const{path:it,title:zt}=A,jt=t($t);s(St,!0),s(bt,"info"),s(Et,"Adding…");const ue=await Hu({deck:B(),path:it,title:zt,template:t(Dt),after:t(se)||null});if(s(St,!1),ue.error){s(bt,"error"),s(Et,ue.error);return}if(s(ut,!1),jt){Gn(it,t(y)+1);return}s(bt,"ok"),s(Et,`Added ${it}`),s(yt,it)}function Pn(){if(!t(yt))return;const A=t(yt);s(yt,""),Gn(A,t(y)+1)}async function mn(A,it){var jt;if(!r()){ke();return}if(!B()){s(bt,"error"),s(Et,"No deck name — cannot write pages.ts.");return}s(ut,!1),s(Et,""),s($,{path:A,title:it}),s(O,[]),s(Y,!0);const zt=await Uu(B(),A);((jt=t($))==null?void 0:jt.path)===A&&(s(O,zt),s(Y,!1))}function Qe(){s($,null)}async function ps(A){if(!t($))return;const{path:it}=t($);s(St,!0),s(bt,"info"),s(Et,A?"Deleting…":"Removing…");const zt=await Bu({deck:B(),path:it,deleteFiles:A});if(s(St,!1),zt.error){s(bt,"error"),s(Et,zt.error);return}if(s($,null),A&&it===C()){const jt=t(g).findIndex(Xe=>Xe.path===it),ue=t(g)[jt+1]??t(g)[jt-1];if(ue){Gn(ue.path,ue.number);return}}s(bt,"ok"),s(Et,A?`Deleted ${it} — waiting for reload…`:`Removed ${it} from the deck — waiting for reload…`)}function Gn(A,it){Ts.set(!1),Is.set(!1),s(ut,!1),s($,null);const zt=t(y)>0&&it<t(y)?"back":"forward";Eo(`./${A}${I()?"?present":""}`,{viewTransitions:D,kind:"slide",direction:zt})}function Ns(A){if(A.key==="Escape"&&a()&&!A.ctrlKey&&!A.metaKey&&!A.altKey){if(t(ut)){A.preventDefault(),xe();return}if(t($)){A.preventDefault(),Qe();return}if(o()){A.preventDefault(),me();return}if(t(N)){A.preventDefault(),s(R,"");return}}if(a()&&!A.ctrlKey&&!A.metaKey&&!A.altKey&&!A.defaultPrevented&&(A.key==="e"||A.key==="E")){const zt=A.target,jt=(zt==null?void 0:zt.tagName)??"";if(zt!=null&&zt.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(jt))return;A.preventDefault(),en();return}const it=Vu(A,a());it!=="ignore"&&(A.preventDefault(),it==="close"?re():Ts.set(!0))}Jn(()=>{window.addEventListener("keydown",Ns),window.addEventListener("resize",q),typeof IntersectionObserver>"u"&&s(at,!0)}),is(()=>{var A;window.removeEventListener("keydown",Ns),window.removeEventListener("resize",q),w!=null&&cancelAnimationFrame(w),(A=t(M))==null||A.disconnect(),s(M,void 0),Ft&&clearTimeout(Ft)});function Zn(){var it;const A=document.activeElement;return A?!(dr(A)||t(nt)&&(A===t(nt)||t(nt).contains(A))||(it=A.closest)!=null&&it.call(A,".add-form-wrap")):!0}x(()=>(Z(L()),Z(C())),()=>{s(g,Wu(L(),C()))}),x(()=>(a(),Is),()=>{a()||(Is.set(!1),s(ut,!1),s($,null),s(T,0),s(R,""))}),x(()=>(t(g),t(R)),()=>{s(f,ju(t(g),t(R)))}),x(()=>t(R),()=>{s(N,t(R).trim().length>0)}),x(()=>t(g),()=>{var A;s(y,((A=t(g).find(it=>it.isCurrent))==null?void 0:A.number)??0)}),x(()=>(t(at),t(f),t(X),t(y)),()=>{s(j,t(at)?new Set(t(f).map(A=>A.number)):Yu(t(X),t(y)))}),x(()=>(t(Ht),t(ot),Fa),()=>{!t(Ht)&&t(ot)&&s(Nt,`${Fa(t(ot))}.html`)}),x(()=>(a(),t(f),t(T)),()=>{a()&&t(f).length>0&&(!t(T)||!t(f).some(A=>A.number===t(T)))&&s(T,_t(0))}),x(()=>(a(),t(tt),t(M)),()=>{a()&&t(tt)&&de(),!a()&&t(M)&&(t(M).disconnect(),s(M,void 0))}),x(()=>(a(),t(tt),t(y),t(T),t(f)),()=>{a()&&t(tt)&&(t(y),So().then(()=>{q(),(!t(T)||!t(f).some(A=>A.number===t(T)))&&s(T,_t(t(y))),t(T)&&Zn()&&mt(t(T))}))}),Rn(),_n();var Ps=fn(),Wn=Gt(Ps);{var gn=A=>{var it=Eh();let zt;var jt=u(it),ue=u(jt),Xe=u(ue,!0);p(ue);var Je=d(ue,2),ln=u(Je);{var ts=Tt=>{var At=as();W(()=>xt(At,`${t(f),rt(()=>t(f).length)??""} of ${t(g),rt(()=>t(g).length)??""}`)),m(Tt,At)},Ls=Tt=>{var At=as();W(()=>xt(At,`${t(g),rt(()=>t(g).length)??""} slides`)),m(Tt,At)};K(ln,Tt=>{t(N)?Tt(ts):Tt(Ls,-1)})}p(Je);var zn=d(Je,2);rs(zn),Ae(zn,Tt=>s(nt,Tt),()=>t(nt));var P=d(zn,2);{var J=Tt=>{var At=nh();let Fe;var ye=u(At),Mt=d(ye);{var nn=ie=>{var Tn=eh();Q("click",Tn,hn(Pn)),m(ie,Tn)};K(Mt,ie=>{t(yt)&&ie(nn)})}p(At),W(()=>{Fe=Pt(At,1,"head-status svelte-1le0vsx",null,Fe,{err:t(bt)==="error",ok:t(bt)==="ok"}),xt(ye,`${t(Et)??""} `)}),m(Tt,At)};K(P,Tt=>{(t(Et)||t(yt))&&Tt(J)})}var ct=d(P,2),qt=u(ct);{var Zt=Tt=>{var At=ah();let Fe;var ye=u(At);{var Mt=ie=>{var Tn=sh();m(ie,Tn)},nn=ie=>{var Tn=oh();m(ie,Tn)};K(ye,ie=>{t(U)==="above"?ie(Mt):t(U)==="below"&&ie(nn,1)})}Oe(),p(At),W(()=>Fe=Pt(At,1,"current-btn svelte-1le0vsx",null,Fe,{pending:t(U)==="above"||t(U)==="below"})),Q("click",At,hn(_)),m(Tt,At)};K(qt,Tt=>{t(y)>0&&Tt(Zt)})}var he=d(qt,2);{var He=Tt=>{var At=rh();W(()=>At.disabled=t(St)),Q("click",At,hn(()=>vn(""))),m(Tt,At)};K(he,Tt=>{o()&&Tt(He)})}var Me=d(he,2);let je;var te=u(Me),Bt=d(te);{var Xt=Tt=>{var At=ih();m(Tt,At)};K(Bt,Tt=>{t(Qt)||Tt(Xt)})}p(Me);var oe=d(Me,2),Ce=u(oe);{var Be=Tt=>{var At=lh();Oe(3),m(Tt,At)},Ut=Tt=>{var At=ch();Oe(7),m(Tt,At)};K(Ce,Tt=>{o()?Tt(Be):Tt(Ut,-1)})}p(oe),p(ct),p(jt);var Ct=d(jt,2);{var Jt=Tt=>{var At=fh(),Fe=u(At),ye=u(Fe),Mt=u(ye);{var nn=Lt=>{var Kt=as();W(()=>xt(Kt,`Rename ${t(dt)??""}`)),m(Lt,Kt)},ie=Lt=>{var Kt=as();W(()=>xt(Kt,`Duplicate ${t(dt)??""}`)),m(Lt,Kt)},Tn=Lt=>{var Kt=as("Add slide");m(Lt,Kt)};K(Mt,Lt=>{t(lt)==="rename"?Lt(nn):t(lt)==="duplicate"?Lt(ie,1):Lt(Tn,-1)})}p(ye);var Ze=d(ye,2),cn=d(u(Ze),2);rs(cn),p(Ze);var sn=d(Ze,2),An=d(u(sn),2);rs(An),p(sn);var jn=d(sn,2);{var we=Lt=>{var Kt=dh(),le=Gt(Kt),De=d(u(le),2),on=u(De);on.value=on.__value="content";var yn=d(on);yn.value=yn.__value="title",p(De),p(le);var Bn=d(le,2),Kn=d(u(Bn),2),Ms=u(Kn);Ms.value=Ms.__value="";var ks=d(Ms);In(ks,1,()=>t(g),ys,(us,Yn)=>{var xs=ph(),Ys=u(xs);p(xs);var Qs={};W(()=>{xt(Ys,`${t(Yn),rt(()=>t(Yn).number)??""}. ${t(Yn),rt(()=>t(Yn).title)??""}`),Qs!==(Qs=(t(Yn),rt(()=>t(Yn).path)))&&(xs.value=(xs.__value=(t(Yn),rt(()=>t(Yn).path)))??"")}),m(us,xs)}),p(Kn),p(Bn),W(()=>{De.disabled=t(St),Kn.disabled=t(St)}),Tr(De,()=>t(Dt),us=>s(Dt,us)),Tr(Kn,()=>t(se),us=>s(se,us)),m(Lt,Kt)};K(jn,Lt=>{t(lt)==="add"&&Lt(we)})}var Pe=d(jn,2);{var Ke=Lt=>{var Kt=uh();m(Lt,Kt)},ws=Lt=>{var Kt=hh(),le=u(Kt);rs(le);var De=d(le,2),on=u(De);p(De),p(Kt),W(()=>{le.disabled=t(St),xt(on,`Open after ${t(lt)==="duplicate"?"duplicating":"adding"}`)}),bi(le,()=>t($t),yn=>s($t,yn)),m(Lt,Kt)};K(Pe,Lt=>{t(lt)==="rename"?Lt(Ke):Lt(ws,-1)})}var qe=d(Pe,2),Vn=u(qe),es=d(Vn,2),ds=u(es,!0);p(es),p(qe),p(Fe),p(At),W(()=>{cn.disabled=t(St),zl(An,t(Nt)),An.disabled=t(St),Vn.disabled=t(St),es.disabled=t(St),xt(ds,t(lt)==="rename"?"Rename":t(lt)==="duplicate"?"Duplicate":"Add")}),As(cn,()=>t(ot),Lt=>s(ot,Lt)),Q("input",An,Lt=>{s(Ht,!0),s(Nt,Lt.currentTarget.value)}),Q("click",Vn,xe),Q("submit",Fe,cr(Ie)),Q("click",At,hn(function(Lt){go.call(this,e,Lt)})),Q("keydown",At,hn(function(Lt){go.call(this,e,Lt)})),m(Tt,At)};K(Ct,Tt=>{t(ut)&&Tt(Jt)})}var Ne=d(Ct,2);{var be=Tt=>{var At=gh(),Fe=u(At),ye=u(Fe),Mt=u(ye);p(ye);var nn=d(ye,4),ie=u(nn);{var Tn=Pe=>{var Ke=as("Checking for links to it…");m(Pe,Ke)},Ze=Pe=>{var Ke=mh(),ws=d(Gt(Ke));In(ws,1,()=>t(O),ys,(qe,Vn,es)=>{Oe();var ds=vh(),Lt=Gt(ds,!0);Lt.nodeValue=es?", ":" ";var Kt=d(Lt),le=u(Kt,!0);p(Kt),W(()=>xt(le,(t(Vn),rt(()=>t(Vn).file)))),m(qe,ds)}),Oe(),m(Pe,Ke)},cn=Pe=>{var Ke=as("No other slide links to it.");m(Pe,Ke)};K(ie,Pe=>{t(Y)?Pe(Tn):(t(O),rt(()=>t(O).length)?Pe(Ze,1):Pe(cn,-1))})}p(nn);var sn=d(nn,2),An=u(sn),jn=d(An,2),we=d(jn,2);p(sn),p(Fe),p(At),W(()=>{H(Fe,"aria-label",`Remove ${t($),rt(()=>t($).title)??""}`),xt(Mt,`Remove “${t($),rt(()=>t($).title)??""}” (${t($),rt(()=>t($).path)??""})?`),An.disabled=t(St),jn.disabled=t(St),we.disabled=t(St)}),Q("click",An,Qe),Q("click",jn,()=>ps(!1)),Q("click",we,()=>ps(!0)),Q("click",At,hn(function(Pe){go.call(this,e,Pe)})),Q("keydown",At,hn(function(Pe){go.call(this,e,Pe)})),m(Tt,At)};K(Ne,Tt=>{t($)&&Tt(be)})}var ee=d(Ne,2);{var ae=Tt=>{var At=bh(),Fe=u(At);p(At),W(ye=>xt(Fe,`No slides match “${ye??""}”.`),[()=>(t(R),rt(()=>t(R).trim()))]),m(Tt,At)},bn=Tt=>{var At=Sh();let Fe;In(At,5,()=>t(f),ye=>ye.path,(ye,Mt)=>{var nn=_h(),ie=u(nn);let Tn;var Ze=u(ie),cn=u(Ze);{var sn=Kt=>{var le=yh();W(De=>{H(le,"title",(t(Mt),rt(()=>t(Mt).title))),H(le,"src",(t(Mt),rt(()=>t(Mt).src))),ne(le,`width:${z()??""}px; height:${E()??""}px; transform: translate(-50%, -50%) scale(${De??""});`)},[()=>(Z(Vr),t(st),t(Mt),t(kt),Z(z()),Z(E()),rt(()=>Vr(t(st)[t(Mt).number]??0,t(kt)[t(Mt).number]??0,z(),E())))]),m(Kt,le)},An=Le(()=>(t(j),t(Mt),rt(()=>t(j).has(t(Mt).number)))),jn=Kt=>{var le=wh(),De=u(le,!0);p(le),W(()=>xt(De,(t(Mt),rt(()=>t(Mt).title)))),m(Kt,le)};K(cn,Kt=>{t(An)?Kt(sn):Kt(jn,-1)})}p(Ze);var we=d(Ze,2),Pe=u(we),Ke=u(Pe,!0);p(Pe);var ws=d(Pe,2),qe=u(ws,!0);p(ws),p(we);var Vn=d(we,2);{var es=Kt=>{var le=kh(),De=u(le,!0);p(le),W(()=>xt(De,(t(Mt),rt(()=>t(Mt).path)))),m(Kt,le)};K(Vn,Kt=>{o()&&Kt(es)})}p(ie),wo(ie,(Kt,le)=>pe==null?void 0:pe(Kt,le),()=>t(Mt).number),ao(()=>Q("click",ie,()=>Gn(t(Mt).path,t(Mt).number)));var ds=d(ie,2);{var Lt=Kt=>{var le=xh(),De=Gt(le),on=u(De),yn=d(on,2),Bn=d(yn,2);p(De);var Kn=d(De,2);W(()=>{H(on,"aria-label",`Rename ${t(Mt),rt(()=>t(Mt).title)??""}`),on.disabled=t(St),H(yn,"aria-label",`Duplicate ${t(Mt),rt(()=>t(Mt).title)??""}`),yn.disabled=t(St),H(Bn,"aria-label",`Remove ${t(Mt),rt(()=>t(Mt).title)??""} from deck`),Bn.disabled=t(St),H(Kn,"aria-label",`Add slide after ${t(Mt),rt(()=>t(Mt).title)??""}`),Kn.disabled=t(St)}),Q("click",on,hn(()=>Rt(t(Mt).path,t(Mt).title))),Q("click",yn,hn(()=>Ye(t(Mt).path,t(Mt).title))),Q("click",Bn,hn(()=>mn(t(Mt).path,t(Mt).title))),Q("click",Kn,hn(()=>vn(t(Mt).path))),m(Kt,le)};K(ds,Kt=>{o()&&Kt(Lt)})}p(nn),W(()=>{Tn=Pt(ie,1,"tile svelte-1le0vsx",null,Tn,{current:t(Mt).isCurrent}),H(ie,"aria-current",(t(Mt),rt(()=>t(Mt).isCurrent?"page":void 0))),ne(Ze,`aspect-ratio: ${z()??""} / ${E()??""};`),xt(Ke,(t(Mt),rt(()=>t(Mt).number))),xt(qe,(t(Mt),rt(()=>t(Mt).title)))}),yo(Ze,"clientWidth",Kt=>Ve(st,t(st)[t(Mt).number]=Kt)),yo(Ze,"clientHeight",Kt=>Ve(kt,t(kt)[t(Mt).number]=Kt)),m(ye,nn)}),p(At),Ae(At,ye=>s(tt,ye),()=>t(tt)),W(()=>Fe=Pt(At,1,"grid svelte-1le0vsx",null,Fe,{editing:o()})),Q("scroll",At,k),Q("keydown",At,vt),m(Tt,At)};K(ee,Tt=>{t(N),t(f),rt(()=>t(N)&&t(f).length===0)?Tt(ae):Tt(bn,-1)})}p(it),W(()=>{zt=Pt(it,1,"scrim no-print svelte-1le0vsx",null,zt,{editing:o(),present:I()}),ne(it,`--canvas-w:${z()??""}px; --canvas-h:${E()??""}px;`),xt(Xe,o()?"EDIT DECK":"OVERVIEW PAGE"),je=Pt(Me,1,"edit-btn svelte-1le0vsx",null,je,{on:o(),flash:!!t(Qt)}),H(Me,"title",t(Vt)||(r()?o()?"Leave edit mode (E)":"Add, rename, duplicate or remove slides (E)":"Edit deck only works in vite dev")),H(Me,"aria-pressed",o()),xt(te,`${(t(Qt)||(o()?"DONE":"EDIT"))??""} `)}),As(zn,()=>t(R),Tt=>s(R,Tt)),Q("keydown",zn,gt),Q("click",zn,hn(function(Tt){go.call(this,e,Tt)})),Q("click",Me,hn(en)),Q("click",it,Di(re)),m(A,it)};K(Wn,A=>{a()&&A(gn)})}m(n,Ps),We(),l()}const Th="toolBarPinned",Ah="controlBarPinned",Nh="chromePinned";function Yi(){try{return localStorage.getItem(Nh)==="true"}catch{return!1}}const Qr=Ko(Th,Yi(),{codec:qo(),sync:!1}),Xr=Ko(Ah,Yi(),{codec:qo(),sync:!1}),ur="chromeBare";function Ph(n){if(!n||!n.has("bare"))return null;const e=(n.get("bare")??"").trim().toLowerCase();return e!=="off"&&e!=="false"&&e!=="0"}function Qi(n,e,o){return n===!0||n===!1?n:e===!0||o===!0}function Xi(){try{return ya(localStorage.getItem(ur))}catch{return null}}const xa=$e(Xi()),hr=$e(!1),_a=ro([xa,sa,hr,wi],([n,e,o,r])=>r||Qi(n,e,o)),Mh=ro([xa,hr],([n,e])=>Qi(n,!0,e));function da(n){try{localStorage.setItem(ur,String(n))}catch{}xa.set(n)}window.addEventListener("storage",n=>{(n.key===ur||n.key===null)&&xa.set(Xi())});const Ho=$e(!1);js.subscribe(n=>{n&&Ho.set(!1)});function Zo(){if(ve(_a)){da(!1),Ho.set(!1);return}da(!0),Hi(),Ho.set(!0),document.activeElement instanceof HTMLElement&&document.activeElement.closest(".annot-tools, .ctrl-bar")&&document.activeElement.blur()}function Ch(n){hr.set(n===!0)}function Dh(n){const e=Ph(n.searchParams);e!==null&&da(e)}function io(n){const e=n;return e?e.isContentEditable?!0:/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName??""):!1}function Rh(n,e){return!e||n.altKey||n.shiftKey||!(n.ctrlKey||n.metaKey)?!1:n.key==="s"||n.key==="S"||n.code==="KeyS"}function Ji(n){const e=(n.key??"").toLowerCase();if(/^[a-z]$/.test(e))return e;const o=n.code??"";return/^Key[A-Z]$/.test(o)?o.slice(3).toLowerCase():""}function zh(n,e,o){if(!e&&!o||io(n.target)||n.ctrlKey||n.metaKey||n.altKey||n.defaultPrevented)return"ignore";switch(Ji(n)){case"o":return"overview";case"k":return"kiosk";case"b":return"bars";case"i":return"pointer";case"c":return"capture";case"r":return"print";case"s":return"source";case"e":return"edit";default:return"ignore"}}function Fh(n,e){if(io(n.target))return"ignore";if(n.altKey&&!n.ctrlKey&&!n.metaKey&&(n.code==="Period"||n.key==="."))return"arm";if(n.key==="Escape"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.defaultPrevented)return"disarm";if(!e||n.ctrlKey||n.metaKey||n.altKey||n.defaultPrevented)return"ignore";switch(Ji(n)){case"a":return"annotate";case"j":return"adjust";case"z":return"display";case"p":return"present";case"m":return"more";case"t":return"toc";case"u":return"kiosk-pause";case"h":return"step-hold";default:return"ignore"}}const Zi=[2,1.5,1.25,1,.75,.5,.25],tl=[{factor:1600/1920,name:"HD+"},{factor:1280/1920,name:"720p"},{factor:960/1920,name:"qHD"},{factor:854/1920,name:"480p"},{factor:640/1920,name:"nHD"}],Lh=.005;function Oo(n,e){return Math.abs(n-e)<Lh}function Jr(n){const e=[{id:"fitted",kind:"fitted"}];for(const o of Zi)e.push({id:`s-${o}`,kind:"factor",factor:o});if(n)for(const o of tl)e.push({id:`r-${o.name}`,kind:"factor",factor:o.factor});return e}function Oh(n,e,o){if(!n.length)return 0;if(e){const a=n.findIndex(i=>i.kind==="fitted");return a>=0?a:0}const r=n.findIndex(a=>a.kind==="factor"&&Oo(a.factor,o));return r>=0?r:0}function La(n,e,o){if(o<=0)return 0;const r=Number.isFinite(n)?Math.trunc(n):0,a=Number.isFinite(e)?Math.trunc(e):0;return((r+a)%o+o)%o}var $h=S('<button type="button" role="menuitem" tabindex="-1"><span class="k"> </span> <span class="v svelte-7qyuzv"> <!></span></button>'),Ih=S('<button type="button" role="menuitem" tabindex="-1"><span class="k"> </span><span class="v svelte-7qyuzv"> </span></button>'),Hh=S('<div class="sep svelte-7qyuzv">RESOLUTION</div> <!>',1),Bh=S('<div class="menu svelte-7qyuzv" role="menu" aria-label="Display zoom"><button type="button" role="menuitem" data-choice="fitted" tabindex="-1"><span class="k">FITTED</span><span class="v svelte-7qyuzv">fit to window</span></button> <div class="sep svelte-7qyuzv">SCALE</div> <!> <!> <div class="sep svelte-7qyuzv"><span class="tool-mn">C</span>USTOM</div> <form class="row custom svelte-7qyuzv"><input type="number" step="1" placeholder="%" aria-label="Custom zoom percent" class="svelte-7qyuzv"/> <button type="submit" class="svelte-7qyuzv">Set</button></form></div>'),Kh=S("<div><!> <!></div>");function qh(n,e){Ge(e,!1);const o=()=>ft(so,"$displayMode",a),r=()=>ft(la,"$displayFactor",a),[a,i]=Hn(),l=c(),g=c(),f=c(),N=c(),y=c();let j=v(e,"width",8,1920),L=v(e,"height",8,1080),z=v(e,"inline",8,!1),E=c(!1),C=c(),B=c(),I=c(),D=c(""),R=0;const nt=j()===1920&&L()===1080,X=F=>`${Math.round(F*100)}%`,at=F=>`${Math.round(j()*F)}×${Math.round(L()*F)}`,st=F=>Oo(F,2)?"4K":Oo(F,1)?"1:1":"";function kt(){so.set("FITTED"),s(E,!1)}function tt(F){la.set(Ka(F)),so.set("SCALED"),s(E,!1)}function M(){const F=parseFloat(t(D));Number.isFinite(F)&&F>0&&tt(F/100)}function G(F){var ut,lt;R=La(F,0,t(l).length);const pt=(ut=t(l)[R])==null?void 0:ut.id;if(!pt||!t(B))return;const vt=t(B).querySelector(`[data-choice="${pt}"]`);vt==null||vt.focus(),(lt=vt==null?void 0:vt.scrollIntoView)==null||lt.call(vt,{block:"nearest"})}function U(){var F,pt,vt,ut;t(I)&&(t(I).focus(),(pt=(F=t(I)).select)==null||pt.call(F),(ut=(vt=t(I)).scrollIntoView)==null||ut.call(vt,{block:"nearest"}))}async function q(F){s(E,F),F&&(R=Oh(t(l),t(g),t(f)),await So(),await So(),G(R))}const w=$i.subscribe(F=>{F>0&&q(!t(E))});function k(F){if(t(E)){if(io(F.target)){F.key==="Escape"&&(F.preventDefault(),s(E,!1));return}if(!F.ctrlKey&&!F.metaKey&&!F.altKey&&(F.key==="c"||F.key==="C"||F.code==="KeyC")){F.preventDefault(),U();return}switch(F.key){case"Escape":F.preventDefault(),s(E,!1);return;case"ArrowDown":F.preventDefault(),G(La(R,1,t(l).length));return;case"ArrowUp":F.preventDefault(),G(La(R,-1,t(l).length));return;case"Home":F.preventDefault(),G(0);return;case"End":F.preventDefault(),G(t(l).length-1);return;default:return}}}function _(F){t(C)&&!t(C).contains(F.target)&&s(E,!1)}Jn(()=>{window.addEventListener("keydown",k),document.addEventListener("click",_)}),is(()=>{w(),window.removeEventListener("keydown",k),document.removeEventListener("click",_)}),x(()=>Jr,()=>{s(l,Jr(nt))}),x(()=>o(),()=>{s(g,o()==="FITTED")}),x(()=>r(),()=>{s(f,r())}),x(()=>(t(g),t(f)),()=>{s(N,t(g)?"FITTED":X(t(f)))}),x(()=>(Z(z()),t(N)),()=>{s(y,z()?`${t(N)} (Z)`:t(N))}),Rn(),_n();var T=Kh();let mt;var _t=u(T);Un(_t,{chrome:!0,get text(){return t(y)},get hoverText(){return t(y)},get isSelected(){return t(E)},$$events:{click:()=>q(!t(E))}});var et=d(_t,2);{var gt=F=>{var pt=Bh(),vt=u(pt);let ut;var lt=d(vt,4);In(lt,1,()=>Zi,ys,(ot,Nt)=>{var Dt=$h();let se;var Ht=u(Dt),St=u(Ht,!0);p(Ht);var Et=d(Ht,2),bt=u(Et,!0),yt=d(bt);{var $t=Vt=>{var Ft=as();W(pe=>xt(Ft,`· ${pe??""}`),[()=>(t(Nt),rt(()=>st(t(Nt))))]),m(Vt,Ft)},Qt=Le(()=>(t(Nt),rt(()=>nt&&st(t(Nt)))));K(yt,Vt=>{t(Qt)&&Vt($t)})}p(Et),p(Dt),W((Vt,Ft,pe)=>{se=Pt(Dt,1,"row svelte-7qyuzv",null,se,Vt),H(Dt,"data-choice",`s-${t(Nt)}`),xt(St,Ft),xt(bt,pe)},[()=>({current:!t(g)&&Oo(t(f),t(Nt))}),()=>(t(Nt),rt(()=>X(t(Nt)))),()=>(t(Nt),rt(()=>at(t(Nt))))]),Q("click",Dt,()=>tt(t(Nt))),m(ot,Dt)});var dt=d(lt,2);{var $=ot=>{var Nt=Hh(),Dt=d(Gt(Nt),2);In(Dt,1,()=>tl,ys,(se,Ht)=>{var St=Ih();let Et;var bt=u(St),yt=u(bt,!0);p(bt);var $t=d(bt),Qt=u($t);p($t),p(St),W((Vt,Ft,pe)=>{Et=Pt(St,1,"row svelte-7qyuzv",null,Et,Vt),H(St,"data-choice",(t(Ht),rt(()=>`r-${t(Ht).name}`))),xt(yt,Ft),xt(Qt,`${pe??""} · ${t(Ht),rt(()=>t(Ht).name)??""}`)},[()=>({current:!t(g)&&Oo(t(f),t(Ht).factor)}),()=>(t(Ht),rt(()=>at(t(Ht).factor))),()=>(t(Ht),rt(()=>X(t(Ht).factor)))]),Q("click",St,()=>tt(t(Ht).factor)),m(se,St)}),m(ot,Nt)};K(dt,ot=>{nt&&ot($)})}var O=d(dt,4),Y=u(O);rs(Y),Ae(Y,ot=>s(I,ot),()=>t(I)),Oe(2),p(O),p(pt),Ae(pt,ot=>s(B,ot),()=>t(B)),W((ot,Nt)=>{ut=Pt(vt,1,"row svelte-7qyuzv",null,ut,{current:t(g)}),H(Y,"min",ot),H(Y,"max",Nt)},[()=>(Z(Ar),rt(()=>Math.round(Ar*100))),()=>(Z(Nr),rt(()=>Math.round(Nr*100)))]),Q("click",vt,kt),As(Y,()=>t(D),ot=>s(D,ot)),Q("submit",O,cr(M)),m(F,pt)};K(et,F=>{t(E)&&F(gt)})}p(T),Ae(T,F=>s(C,F),()=>t(C)),W(()=>mt=Pt(T,1,"mode gp-chrome no-print svelte-7qyuzv",null,mt,{expanded:t(E),inline:z()})),m(n,T),We(),i()}const Zr="0.10.0";var Uh=S('<div role="group" aria-label="Slide tools"><button type="button"><svg class="pin-icon svelte-1a0tvj1" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"></path></svg></button> <span class="annot-bar-sep" aria-hidden="true"></span> <!> <span class="annot-bar-sep" aria-hidden="true"></span> <button type="button"><span class="tool-mn">A</span>NNOTATE</button> <!> <span class="annot-bar-sep" aria-hidden="true"></span> <!> <span class="annot-bar-sep" aria-hidden="true"></span>  <div role="presentation"><button type="button" class="annot-hamburger svelte-1a0tvj1" aria-haspopup="menu" aria-label="More tools (M)">☰ (M)</button>  <div class="annot-drop svelte-1a0tvj1" role="menu" aria-label="More tools" tabindex="-1"><!> <!> <!> <!> <div class="menu-sep svelte-1a0tvj1" role="separator"></div> <!> <!> <div class="menu-sep svelte-1a0tvj1" role="separator"></div> <!> <div class="menu-sep svelte-1a0tvj1" role="separator"></div> <div class="menu-about svelte-1a0tvj1" role="none"> </div></div></div></div>');function Gh(n,e){Ge(e,!0);const o=()=>ft(Ts,"$overviewOpen",y),r=()=>ft(Vs,"$moreMenuOpen",y),a=()=>ft(Qr,"$toolBarPinned",y),i=()=>ft(js,"$chromeArmed",y),l=()=>ft(_a,"$chromeBare",y),g=()=>ft(Ho,"$bareTucked",y),f=()=>ft(ko,"$annotationMode",y),N=()=>ft(ba,"$canAnnotate",y),[y,j]=Hn();let L=v(e,"width",3,1920),z=v(e,"height",3,1080),E=rn(void 0);Ws(()=>{o()&&(os(),document.activeElement instanceof HTMLElement&&document.activeElement.blur())}),Ws(()=>{var nt;if(r())return;const R=document.activeElement;R instanceof HTMLElement&&((nt=t(E))!=null&&nt.contains(R))&&R.blur()});let C=rn(!1);Ws(()=>{r()&&s(C,!1)}),Ws(()=>{if(!r())return;const R=nt=>{var X;(X=t(E))!=null&&X.contains(nt.target)||os()};return document.addEventListener("pointerdown",R,!0),()=>document.removeEventListener("pointerdown",R,!0)});var B=fn(),I=Gt(B);{var D=R=>{var nt=Uh();let X;var at=u(nt);let st;var kt=d(at,4);vs(kt,()=>e.presentBtn??fs);var tt=d(kt,4);let M;var G=d(tt,2);vs(G,()=>e.adjustGroup??fs);var U=d(G,4);qh(U,{get width(){return L()},get height(){return z()},inline:!0});var q=d(U,4);let w;var k=u(q),_=d(k,2),T=u(_);vs(T,()=>e.overviewBtn??fs);var mt=d(T,2);vs(mt,()=>e.kioskItem??fs);var _t=d(mt,2);vs(_t,()=>e.barsItem??fs);var et=d(_t,2);vs(et,()=>e.pointerItem??fs);var gt=d(et,4);vs(gt,()=>e.captureItem??fs);var F=d(gt,2);vs(F,()=>e.printBtn??fs);var pt=d(F,4);vs(pt,()=>e.sourceItem??fs);var vt=d(pt,4),ut=u(vt);p(vt),p(_),p(q),Ae(q,lt=>s(E,lt),()=>t(E)),p(nt),W(()=>{X=Pt(nt,1,"annot-tools no-print svelte-1a0tvj1",null,X,{pinned:a(),armed:i(),"menu-open":r(),"overview-open":o(),bare:l(),tucked:l()&&g()}),H(nt,"aria-hidden",o()?"true":void 0),st=Pt(at,1,"annot-tab pin-tab svelte-1a0tvj1",null,st,{on:a()}),H(at,"aria-pressed",a()),H(at,"aria-label",a()?"PIN on":"PIN off"),H(at,"title",a()?"PIN — this bar stays visible (click to auto-hide again)":"PIN — keep this bar visible"),M=Pt(tt,1,"annot-tab annotate-tab",null,M,{on:f()}),tt.disabled=!N(),H(tt,"aria-pressed",f()),H(tt,"aria-label",f()?"ANNOTATE on":"ANNOTATE off"),H(tt,"title",N()?f()?"ANNOTATE — drawing (click to put the pen down)":"ANNOTATE — draw on this slide":"ANNOTATE — the pen is not offered on this deck"),w=Pt(q,1,"annot-menu svelte-1a0tvj1",null,w,{"menu-open":r(),dismissed:t(C)}),H(k,"aria-expanded",r()),H(k,"title",`More — Overview, Kiosk, Bars, Pointer, Capture, Print, Source, Edit · GeekPresent ${Zr}`),xt(ut,`GeekPresent ${Zr}`)}),an("click",at,()=>Qr.update(lt=>!lt)),an("click",tt,()=>ko.update(lt=>!lt)),Q("pointerleave",q,()=>s(C,!1)),an("click",k,()=>Bi()),an("click",_,()=>{os(),s(C,!0)}),m(R,nt)};K(I,R=>{R(D)})}m(n,B),We(),j()}or(["click"]);var Wh=S('<span class="ctrl-bar-sep svelte-1swnqhr" aria-hidden="true"></span>'),jh=S('<div role="group" aria-label="Slide controls"><button type="button"><svg class="pin-icon svelte-1swnqhr" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"></path></svg></button> <span class="ctrl-bar-sep svelte-1swnqhr" aria-hidden="true"></span> <!> <span class="ctrl-bar-sep svelte-1swnqhr" aria-hidden="true"></span> <!> <!> <div></div></div>');function Vh(n,e){Ge(e,!0);const o=()=>ft(Bl,"$hostedAnim",f),r=()=>ft(Xr,"$controlBarPinned",f),a=()=>ft(js,"$chromeArmed",f),i=()=>ft(Ts,"$overviewOpen",f),l=()=>ft(_a,"$chromeBare",f),g=()=>ft(Ho,"$bareTucked",f),[f,N]=Hn();let y=rn(void 0);Jn(()=>(t(y)&&Mr.set(t(y)),()=>Mr.set(null)));let j=Le(()=>o().size>0);var L=fn(),z=Gt(L);{var E=C=>{var B=jh();let I;var D=u(B);let R;var nt=d(D,4);vs(nt,()=>e.tocItem??fs);var X=d(nt,4);vs(X,()=>e.navGroup??fs);var at=d(X,2);{var st=M=>{var G=Wh();m(M,G)};K(at,M=>{t(j)&&M(st)})}var kt=d(at,2);let tt;Ae(kt,M=>s(y,M),()=>t(y)),p(B),W(()=>{I=Pt(B,1,"ctrl-bar no-print svelte-1swnqhr",null,I,{pinned:r(),armed:a(),"overview-open":i(),bare:l(),tucked:l()&&g()}),H(B,"aria-hidden",i()?"true":void 0),R=Pt(D,1,"ctrl-pin svelte-1swnqhr",null,R,{on:r()}),H(D,"aria-pressed",r()),H(D,"aria-label",r()?"PIN on":"PIN off"),H(D,"title",r()?"PIN — this bar stays visible (click to auto-hide again)":"PIN — keep this bar visible"),tt=Pt(kt,1,"ctrl-anim svelte-1swnqhr",null,tt,{"has-anim":t(j)})}),an("click",D,()=>Xr.update(M=>!M)),m(C,B)};K(z,C=>{C(E)})}m(n,L),We(),N()}or(["click"]);var Yh=S('<div class="map gp-chrome no-print svelte-13xgeec"><div class="view svelte-13xgeec"></div></div>');function Qh(n,e){Ge(e,!1);const o=c();let r=v(e,"width",8,1920),a=v(e,"height",8,1080),i=v(e,"rect",24,()=>({left:0,top:0,width:1,height:1}));const l=160;x(()=>(Z(r()),Z(a())),()=>{s(o,Math.round(l/(r()/a())))}),Rn(),_n();var g=Yh(),f=u(g);p(g),W(()=>{ne(g,`width:160px; height:${t(o)??""}px;`),ne(f,`left:${Z(i()),rt(()=>i().left*100)??""}%; top:${Z(i()),rt(()=>i().top*100)??""}%; width:${Z(i()),rt(()=>i().width*100)??""}%; height:${Z(i()),rt(()=>i().height*100)??""}%;`)}),m(n,g),We()}var Xh=ls('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-14jlw4y"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>'),Jh=ls('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-14jlw4y"><path d="M8 5v14l11-7z"></path></svg>'),Zh=S('<div class="anim svelte-14jlw4y"><button class="icon svelte-14jlw4y"><!></button> <div class="track svelte-14jlw4y" role="slider" tabindex="0" aria-label="Animation progress (audience)"><div class="fill svelte-14jlw4y"></div> <div class="knob svelte-14jlw4y"></div></div> <button class="icon svelte-14jlw4y" aria-label="Restart"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-14jlw4y"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"></path></svg></button> <span class="label svelte-14jlw4y">ANIMATE</span></div>');function tf(n,e){Ge(e,!1);let o=v(e,"onCommand",8,null),r=v(e,"scope",8,".content"),a=[],i=0,l=c(!1),g=c(!1),f=c(0),N=c(),y=0;function j(){const w=document.querySelector(r())??document;a=ir(w),i=Uc(a),s(l,a.length>0&&i>0),t(l)&&(s(g,xi(a)),s(f,aa(a)))}function L(){var w;(w=o())==null||w({playing:t(g),fraction:t(f)})}function z(){s(f,aa(a)),t(g)&&!a.every(w=>w.playState==="finished")?y=requestAnimationFrame(z):(a.length&&a.every(w=>w.playState==="finished")&&(s(g,!1),s(f,1),L()),y=0)}function E(){!y&&ia&&(y=requestAnimationFrame(z))}function C(){y&&(cancelAnimationFrame(y),y=0)}function B(w){s(f,Math.max(0,Math.min(1,w)));const k=t(f)*i;for(const _ of a)_.currentTime=Math.min(k,jc(_))}function I(){aa(a)>=1&&B(0),Wc(a),s(g,!0),E(),L()}function D(){Gc(a),s(g,!1),C(),L()}function R(){t(g)?D():I()}function nt(){B(0),I()}let X=!1;function at(w){const k=t(N).getBoundingClientRect();return(w-k.left)/k.width}function st(w){var k,_;X=!0,D(),B(at(w.clientX)),L(),(_=(k=t(N)).setPointerCapture)==null||_.call(k,w.pointerId)}function kt(w){X&&(B(at(w.clientX)),L())}function tt(w){var k,_;X=!1,(_=(k=t(N)).releasePointerCapture)==null||_.call(k,w.pointerId)}function M(){C(),j(),t(l)?t(g)&&E():requestAnimationFrame(j)}Jn(M),qc(M),is(C),_n();var G=fn(),U=Gt(G);{var q=w=>{var k=Zh(),_=u(k),T=u(_);{var mt=vt=>{var ut=Xh();m(vt,ut)},_t=vt=>{var ut=Jh();m(vt,ut)};K(T,vt=>{t(g)?vt(mt):vt(_t,-1)})}p(_);var et=d(_,2);H(et,"aria-valuemin",0),H(et,"aria-valuemax",100);var gt=u(et),F=d(gt,2);p(et),Ae(et,vt=>s(N,vt),()=>t(N));var pt=d(et,2);Oe(2),p(k),W(vt=>{H(_,"aria-label",t(g)?"Pause":"Play"),H(et,"aria-valuenow",vt),ne(gt,`width:${t(f)*100}%`),ne(F,`left:${t(f)*100}%`)},[()=>(t(f),rt(()=>Math.round(t(f)*100)))]),Q("click",_,R),Q("pointerdown",et,st),Q("pointermove",et,kt),Q("pointerup",et,tt),Q("click",pt,nt),m(w,k)};K(U,w=>{t(l)&&w(q)})}m(n,G),We()}const ef="/__geekpresent/note-load",nf="/__geekpresent/note-save";async function sf(n){try{const e=await fetch(`${ef}?route=${encodeURIComponent(n)}`),o=await e.json().catch(()=>({}));return e.ok?typeof o.text!="string"?{ok:!1,error:"server returned no note"}:{ok:!0,text:o.text,fingerprint:o.fingerprint,file:o.file}:{ok:!1,error:o.error||`HTTP ${e.status}`}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function of(n,e,o){try{const r=await fetch(nf,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({route:n,text:e,fingerprint:o})}),a=await r.json().catch(()=>({}));return r.ok?{ok:!0,file:a.file,fingerprint:a.fingerprint}:{ok:!1,error:a.error||`HTTP ${r.status}`}}catch(r){return{ok:!1,error:r instanceof Error?r.message:String(r)}}}var af=S('<span class="file svelte-1i76eoo"> </span>'),rf=S('<p class="error svelte-1i76eoo" role="alert"> </p>'),lf=S('<p class="hint svelte-1i76eoo">Loading…</p>'),cf=S('<textarea spellcheck="false" aria-label="Note source" class="svelte-1i76eoo"></textarea> <p class="hint svelte-1i76eoo">The HTML between &lt;Note&gt; and &lt;/Note&gt;. One element per line is one checkable line.</p>',1),pf=S('<section aria-label="Edit speaker note"><header class="svelte-1i76eoo"><span class="title svelte-1i76eoo">EDIT NOTE</span> <!> <span class="spacer svelte-1i76eoo"></span> <button type="button" class="save svelte-1i76eoo" title="Save (Ctrl/Cmd+S)"> </button> <button type="button" title="Cancel (Esc)" class="svelte-1i76eoo">CANCEL</button></header> <!> <!></section>');function df(n,e){Ge(e,!1);const o=c();let r=v(e,"route",8),a=v(e,"style",8,""),i=v(e,"id",8,""),l=v(e,"class",8,"");const g=mi();let f=c("loading"),N=c(""),y=c(""),j="",L=c(""),z=c(""),E=c();Jn(async()=>{const k=await sf(r());if(!k.ok){s(f,"failed"),s(z,k.error??"could not load the note");return}s(N,s(y,k.text??"")),j=k.fingerprint??"",s(L,k.file??""),s(f,"ready"),queueMicrotask(()=>{var _;return(_=t(E))==null?void 0:_.focus()})});function C(k){t(o)&&k.preventDefault()}Jn(()=>window.addEventListener("beforeunload",C)),is(()=>{typeof window<"u"&&window.removeEventListener("beforeunload",C)});async function B(){if(t(f)!=="ready")return;if(!t(o)){g("close");return}s(f,"saving"),s(z,"");const k=await of(r(),t(N),j);if(!k.ok){s(f,"ready"),s(z,k.error??"save failed");return}s(y,t(N)),g("saved",{file:k.file}),g("close")}function I(){t(o)&&!confirm("Discard your changes to this note?")||g("close")}function D(k){k.stopPropagation(),(k.ctrlKey||k.metaKey)&&!k.altKey&&k.key.toLowerCase()==="s"?(k.preventDefault(),B()):k.key==="Escape"&&(k.preventDefault(),I())}x(()=>(t(N),t(y)),()=>{s(o,t(N)!==t(y))}),Rn(),_n();var R=pf(),nt=u(R),X=d(u(nt),2);{var at=k=>{var _=af(),T=u(_,!0);p(_),W(()=>{H(_,"title",t(L)),xt(T,t(L))}),m(k,_)};K(X,k=>{t(L)&&k(at)})}var st=d(X,4),kt=u(st,!0);p(st);var tt=d(st,2);p(nt);var M=d(nt,2);{var G=k=>{var _=rf(),T=u(_,!0);p(_),W(()=>xt(T,t(z))),m(k,_)};K(M,k=>{t(z)&&k(G)})}var U=d(M,2);{var q=k=>{var _=lf();m(k,_)},w=k=>{var _=cf(),T=Gt(_);Cl(T),Ae(T,mt=>s(E,mt),()=>t(E)),Oe(2),W(()=>T.disabled=t(f)==="saving"),As(T,()=>t(N),mt=>s(N,mt)),m(k,_)};K(U,k=>{t(f)==="loading"?k(q):t(f)!=="failed"&&k(w,1)})}p(R),W(()=>{Pt(R,1,`note-editor no-print ${l()??""}`,"svelte-1i76eoo"),H(R,"id",i()||void 0),ne(R,a()||void 0),st.disabled=t(f)!=="ready",xt(kt,t(f)==="saving"?"SAVING…":"SAVE")}),Q("click",st,B),Q("click",tt,I),Q("keydown",R,D),m(n,R),We()}const el="adjustMode",nl="canAdjust";try{localStorage.removeItem(el)}catch{}const lo=$e(!1);let fr=!1;function sl(){return ya(localStorage.getItem(nl))}function ol(){al.set(ki(!1,sl(),fr))}const ra=Ko(el,!1,{codec:qo(),sync:!1,storage:"session"}),al=$e(ki(!1,sl(),fr));function uf(n){fr=n===!0,ol()}function hf(n){const e=Kc(n.searchParams);e!==null&&(localStorage.setItem(nl,String(e)),e||ra.set(!1)),ol()}function ff(n,e=!1,o=!1,r=!1){const a=((n==null?void 0:n.key)??"").toLowerCase();if(a==="escape"&&!n.ctrlKey&&!n.metaKey&&!n.altKey)return"close";if(io(n==null?void 0:n.target))return"ignore";const i=Yc(n);if(i!=="ignore")return i;if(n.ctrlKey||n.metaKey||n.altKey||n.defaultPrevented)return"ignore";if(o){if(a==="arrowdown")return"tocDown";if(a==="arrowup")return"tocUp";if(a==="enter")return"tocSelect"}if(!o){if(a==="arrowdown")return"noteDown";if(a==="arrowup")return"noteUp"}if(r){if(Ir(n))return n.shiftKey?"noteUncheck":"noteCheck";if(a==="enter")return"continue"}if(Ir(n))return n.shiftKey?"prev":"continue";if(a==="arrowright")return"next";if(a==="arrowleft")return"prev";switch(a){case"t":return"toc";case"c":return"checks";case"a":return e?"ink":"ignore";case"b":return"bars";case"e":return"editNote";case"r":return"record";default:return"ignore"}}var vf=S('<iframe class="preview-frame svelte-lv6u7q" title="Current slide" tabindex="-1"></iframe>'),mf=S('<iframe class="preview-frame svelte-lv6u7q" title="Next slide" tabindex="-1"></iframe>'),gf=S('<div class="preview-end svelte-lv6u7q">End of deck</div>'),bf=S('<p class="no-matches svelte-lv6u7q"> </p>'),yf=S('<span class="snip svelte-lv6u7q"> </span>'),wf=S('<li class="svelte-lv6u7q"><button type="button"><span class="n svelte-lv6u7q"> </span> <span class="t svelte-lv6u7q"> </span> <!></button></li>'),kf=S('<ol class="svelte-lv6u7q"></ol>'),xf=S('<div class="toc-menu svelte-lv6u7q"><input class="search svelte-lv6u7q" type="search" placeholder="Search slides…" aria-label="Search slides"/> <div class="toc-scroll svelte-lv6u7q"><!></div></div>'),_f=S('<div class="toc-menu checks-menu svelte-lv6u7q"><button type="button" class="svelte-lv6u7q">Reset this page</button> <button type="button" class="svelte-lv6u7q">Start over (whole deck)</button></div>'),Sf=S('<div class="toc-menu checks-menu svelte-lv6u7q"><button type="button" class="svelte-lv6u7q"> </button> <button type="button" class="svelte-lv6u7q">Reset ALL annotations</button></div>'),Ef=S('<div title="Reset annotations (A)"><!> <!></div>'),Tf=ls('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-lv6u7q"><path d="M8 5v14l11-7z"></path></svg>'),Af=ls('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-lv6u7q"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>'),Nf=S('<div class="timer-menu svelte-lv6u7q"><input type="text" inputmode="numeric" placeholder="mm:ss" aria-label="Set elapsed time" class="svelte-lv6u7q"/> <button type="button" class="tm-set svelte-lv6u7q">Set</button> <button type="button" class="tm-reset svelte-lv6u7q">Reset</button></div>'),Pf=S('<div class="preview-col no-print svelte-lv6u7q"><div class="preview svelte-lv6u7q"><div class="preview-label svelte-lv6u7q">CURRENT</div> <div class="preview-box svelte-lv6u7q"><!></div></div> <div class="preview svelte-lv6u7q"><div class="preview-label svelte-lv6u7q"> </div> <div class="preview-box svelte-lv6u7q"><!></div></div></div> <!> <div role="separator" aria-orientation="vertical" aria-label="Resize previews and notes" title="Drag to resize"></div> <div class="bar no-print svelte-lv6u7q"><div class="controls svelte-lv6u7q"><div class="tools svelte-lv6u7q"><span class="ov-btn svelte-lv6u7q" title="All slides — pick one without the audience seeing you browse (O)"><!></span> <div title="Table of contents (T)"><!> <!></div> <div title="Reset checks (C)"><!> <!></div> <span class="bars-btn" title="Hide or show the bars on the audience screen (B)"><!></span> <span class="rec-btn" title="Record the slides window to a video for YouTube, with a replayable timeline (R)"><!></span> <span class="note-btn"><!></span> <!></div> <div class="nav svelte-lv6u7q"><!> <!> <!> <!> <!></div> <!></div> <div class="meters svelte-lv6u7q"><div class="pos svelte-lv6u7q"> <span class="count svelte-lv6u7q"> </span></div> <div class="clocks svelte-lv6u7q"><span class="clock svelte-lv6u7q"> </span> <div><button type="button"><!></button> <button type="button" title="Set / reset timer"> </button> <!></div></div></div></div>',1);function Mf(n,e){Ge(e,!1);const o=()=>ft(rr,"$page",N),r=()=>ft(Mh,"$audienceBare",N),a=()=>ft(lo,"$canSave",N),i=()=>ft(ba,"$canAnnotate",N),l=()=>ft(Ol,"$noteFocus",N),g=()=>ft(Ts,"$overviewOpen",N),f=()=>ft(yi,"$strokes",N),[N,y]=Hn(),j=c(),L=c(),z=c(),E=c(),C=c(),B=c(),I=c(),D=c(),R=c(),nt=c(),X=c(),at=c(),st=c(),kt=c(),tt=c(),M=c(),G=c(),U=c(),q=c(),w=c();let k=v(e,"pages",24,()=>[]),_=v(e,"width",8,1920),T=v(e,"height",8,1080);const mt=ga(),_t=pc();function et(b,wt){var Wt;return qa(k(),((Wt=t(z))==null?void 0:Wt.path)??"",wt,b,_t)}function gt(b,wt){b&&Eo(b+"?present",{viewTransitions:mt,kind:et(wt,b),direction:wt})}function F(b){s(O,!1),Eo(`./${b}?present`,{viewTransitions:mt,kind:et("forward",b),direction:"forward"})}function pt(b){Vl(t(D),b)}function vt(){Yl(t(D))}let ut=c(0),lt=c(0),dt=c(0),$=c(0),O=c(!1),Y=c(),ot=c(""),Nt=c(-1),Dt=c("");function se(b){s(Nt,Fi(t(Nt)<0?t(M):t(Nt),b,t(tt).length))}function Ht(){const b=t(Nt)<0&&t(kt)?0:t(Nt),wt=t(tt)[b];wt&&F(wt.path)}function St(b){if(b.stopPropagation(),b.key==="Escape"){b.preventDefault(),t(ot)?s(ot,""):s(O,!1);return}if(b.key==="ArrowDown"){b.preventDefault(),se(1);return}if(b.key==="ArrowUp"){b.preventDefault(),se(-1);return}b.key==="Enter"&&(b.preventDefault(),Ht())}function Et(b){b.focus()}function bt(b,wt){const Wt=Ue=>{Ue&&typeof b.scrollIntoView=="function"&&b.scrollIntoView({block:"nearest"})};return Wt(wt),{update:Wt}}let yt=c(!1),$t=c();function Qt(){s(yt,!1),Xl(t(D),t(j)),window.dispatchEvent(new CustomEvent("gp:checks-clear"))}function Vt(){s(yt,!1),Jl(t(D)),window.dispatchEvent(new CustomEvent("gp:checks-clear"))}let Ft=c(!1),pe=c();function de(){s(Ft,!1),Ga()}function re(){s(Ft,!1),Wa()}function me(b){t(Y)&&!t(Y).contains(b.target)&&s(O,!1),t($t)&&!t($t).contains(b.target)&&s(yt,!1),t(pe)&&!t(pe).contains(b.target)&&s(Ft,!1),t(Wn)&&!t(Wn).contains(b.target)&&s(gn,!1)}function ke(){s(O,!1),s(yt,!1),s(Ft,!1),s(gn,!1)}function en(){ke(),Ts.set(!0)}function vn(){da(!r())}function Rt(){uc(t(D))}let Ye=c(!1),Ie=c(!1),Sn;function cs(){if(!t(Ye)){if(ke(),!a()){s(Ie,!0),clearTimeout(Sn),Sn=setTimeout(()=>s(Ie,!1),2500);return}s(Ye,!0)}}function ge(b){window.dispatchEvent(new CustomEvent($l,{detail:b}))}function xe(b){switch(ff(b,i(),t(O),l()!==null)){case"close":ke(),ge("blur");break;case"noteDown":b.preventDefault(),ge("down");break;case"noteUp":b.preventDefault(),ge("up");break;case"noteCheck":b.preventDefault(),ge("check");break;case"noteUncheck":b.preventDefault(),ge("uncheck");break;case"toc":{b.preventDefault();const wt=!t(O);ke(),s(O,wt);break}case"checks":{b.preventDefault();const wt=!t(yt);ke(),s(yt,wt);break}case"ink":{b.preventDefault();const wt=!t(Ft);ke(),s(Ft,wt);break}case"bars":b.preventDefault(),vn();break;case"record":b.preventDefault(),Rt();break;case"editNote":b.preventDefault(),cs();break;case"next":b.preventDefault(),gt(t(E).next,"forward");break;case"prev":b.preventDefault(),gt(t(E).prev,"back");break;case"first":b.preventDefault(),gt(t(E).first,"back");break;case"last":b.preventDefault(),gt(t(E).last,"forward");break;case"continue":b.preventDefault(),vt();break;case"tocUp":b.preventDefault(),se(-1);break;case"tocDown":b.preventDefault(),se(1);break;case"tocSelect":b.preventDefault(),Ht();break}}let En=c(""),Pn=c("00:00"),mn=0,Qe=c(null),ps;function Gn(b){const wt=Math.max(0,Math.floor(b)),Wt=Math.floor(wt/3600),Ue=Math.floor(wt%3600/60),_s=wt%60,Fn=Qn=>String(Qn).padStart(2,"0");return Wt>0?`${Wt}:${Fn(Ue)}:${Fn(_s)}`:`${Fn(Ue)}:${Fn(_s)}`}function Ns(){return((t(Qe)??Date.now())-mn)/1e3}function Zn(){s(En,new Date().toLocaleTimeString()),s(Pn,Gn(Ns()))}function Ps(){const b=Date.now();t(Qe)==null?s(Qe,b):(mn+=b-t(Qe),Ma(t(D),mn),s(Qe,null)),Cr(t(D),t(Qe)),Zn()}let Wn=c(),gn=c(!1),A=c("");function it(){s(gn,!t(gn)),t(gn)&&s(A,t(Pn))}function zt(b){const wt=b.trim().split(":");if(wt.length<1||wt.length>3)return null;const Wt=wt.map(Ue=>Number(Ue));return Wt.some(Ue=>!Number.isFinite(Ue)||Ue<0)?null:Wt.length===1?Wt[0]*60:Wt.length===2?Wt[0]*60+Wt[1]:Wt[0]*3600+Wt[1]*60+Wt[2]}function jt(){const b=zt(t(A));if(b==null)return;const wt=t(Qe)??Date.now();mn=Ma(t(D),wt-b*1e3),Zn(),s(gn,!1)}function ue(){mn=Ma(t(D)),s(Qe,null),Cr(t(D),null),Zn(),s(gn,!1)}let Xe=c(),Je=c(!1),ln=c(!0),ts=c(!1);const Ls=b=>{const wt=window.innerWidth||1;return Math.max(.2*wt,Math.min(.8*wt,b))};function zn(b){document.body.style.setProperty("--gp-split",`${Math.round(Ls(b))}px`)}function P(){if(!t(lt))return;const b=getComputedStyle(document.body),wt=parseFloat(b.getPropertyValue("--gp-inset"))||20,Wt=parseFloat(b.getPropertyValue("--gp-gap"))||16;zn(wt+t(lt)*(_()/T())+Wt/2)}function J(b){s(Je,!0),t(Xe).setPointerCapture(b.pointerId),b.preventDefault()}function ct(b){t(Je)&&zn(b.clientX)}function qt(b){var wt,Wt;t(Je)&&(s(Je,!1),s(ln,!1),(Wt=(wt=t(Xe)).releasePointerCapture)==null||Wt.call(wt,b.pointerId),Ql(Ls(b.clientX)/(window.innerWidth||1)))}Jn(()=>{document.body.classList.add("gp-present"),mn=Gl(t(D)),s(Qe,Wl(t(D))),Zn(),ps=setInterval(Zn,1e3);const b=jl();b!=null&&(s(ln,!1),zn(b*window.innerWidth)),s(ts,!0),document.addEventListener("click",me),window.addEventListener("keydown",xe)}),is(()=>{ps&&clearInterval(ps),clearTimeout(Sn),typeof document<"u"&&(document.body.classList.remove("gp-present"),document.body.style.removeProperty("--gp-split"),document.removeEventListener("click",me)),typeof window<"u"&&window.removeEventListener("keydown",xe)}),x(()=>o(),()=>{s(j,o().url.pathname.replace(/\/+$/,"").split("/").pop()||"")}),x(()=>(Z(k()),t(j)),()=>{s(L,k().findIndex(b=>b.path===t(j)))}),x(()=>(Z(k()),t(L)),()=>{s(z,k()[t(L)])}),x(()=>(Z(k()),t(j)),()=>{s(E,gi(k(),t(j),"./"))}),x(()=>(t(L),Z(k())),()=>{s(C,t(L)>=0?k()[t(L)+1]:void 0)}),x(()=>t(z),()=>{s(B,t(z)?`./${t(z).path}?clean`:"")}),x(()=>t(C),()=>{s(I,t(C)?`./${t(C).path}?clean`:"")}),x(()=>o(),()=>{s(D,Ua(o().url.pathname))}),x(()=>(o(),xo),()=>{s(R,o().url.pathname.replace(xo,"").split("/").filter(Boolean)[0]??"")}),x(()=>(t(ut),t(lt),Z(_()),Z(T())),()=>{s(nt,t(ut)>0&&t(lt)>0?Math.min(t(ut)/_(),t(lt)/T()):0)}),x(()=>(t(dt),t($),Z(_()),Z(T())),()=>{s(X,t(dt)>0&&t($)>0?Math.min(t(dt)/_(),t($)/T()):0)}),x(()=>(t(R),Z(k())),()=>{s(at,Li(t(R),k()))}),x(()=>t(O),()=>{t(O)||(s(ot,""),s(Nt,-1))}),x(()=>(t(at),t(ot)),()=>{s(st,zi(t(at),t(ot)))}),x(()=>t(ot),()=>{s(kt,t(ot).trim().length>0)}),x(()=>(t(kt),t(st),Z(k())),()=>{s(tt,t(kt)?t(st).map(b=>({path:b.path,title:b.title,number:b.number,snippet:b.snippet})):k().map((b,wt)=>({path:b.path,title:b.title,number:wt+1})))}),x(()=>(t(kt),t(L)),()=>{s(M,t(kt)?-1:t(L))}),x(()=>(t(ot),t(Dt)),()=>{t(ot)!==t(Dt)&&(s(Dt,t(ot)),s(Nt,-1))}),x(()=>r(),()=>{s(G,r()?"▭ Bars: hidden":"▭ Bars: shown")}),x(()=>t(Ie),()=>{s(U,t(Ie)?"NOT ALLOWED":"EDIT NOTE")}),x(()=>t(Ie),()=>{s(q,t(Ie)?"Editing notes needs the dev server (pnpm dev) — there is no source to write here.":"Edit this slide's speaker note (E)")}),x(()=>t(Qe),()=>{s(w,t(Qe)!=null)}),x(()=>(t(ts),t(ln),t(lt)),()=>{t(ts)&&t(ln)&&t(lt)&&P()}),Rn(),_n();var Zt=Pf(),he=Gt(Zt),He=u(he),Me=d(u(He),2),je=u(Me);{var te=b=>{var wt=vf();W(()=>{H(wt,"src",t(B)),ne(wt,`width:${_()??""}px; height:${T()??""}px; transform: translate(-50%, -50%) scale(${t(nt)??""});`)}),m(b,wt)};K(je,b=>{t(B)&&b(te)})}p(Me),p(He);var Bt=d(He,2),Xt=u(Bt),oe=u(Xt);p(Xt);var Ce=d(Xt,2),Be=u(Ce);{var Ut=b=>{var wt=mf();W(()=>{H(wt,"src",t(I)),ne(wt,`width:${_()??""}px; height:${T()??""}px; transform: translate(-50%, -50%) scale(${t(X)??""});`)}),m(b,wt)},Ct=b=>{var wt=gf();m(b,wt)};K(Be,b=>{t(I)?b(Ut):b(Ct,-1)})}p(Ce),p(Bt),p(he);var Jt=d(he,2);{var Ne=b=>{df(b,{get route(){return o(),rt(()=>o().url.pathname)},$$events:{close:()=>s(Ye,!1)}})};K(Jt,b=>{t(Ye)&&b(Ne)})}var be=d(Jt,2);let ee;Ae(be,b=>s(Xe,b),()=>t(Xe));var ae=d(be,2),bn=u(ae),Tt=u(bn),At=u(Tt),Fe=u(At);Un(Fe,{text:"OVERVIEW",mnemonic:"O",get isSelected(){return g()},$$events:{click:en}}),p(At);var ye=d(At,2);let Mt;var nn=u(ye);{let b=xn(()=>t(O)?"ToC ▾":"ToC ▴");Un(nn,{get text(){return t(b)},mnemonic:"T",get isSelected(){return t(O)},$$events:{click:()=>s(O,!t(O))}})}var ie=d(nn,2);{var Tn=b=>{var wt=xf(),Wt=u(wt);rs(Wt),ao(()=>As(Wt,()=>t(ot),pn=>s(ot,pn))),ao(()=>Q("keydown",Wt,St)),wo(Wt,pn=>Et==null?void 0:Et(pn));var Ue=d(Wt,2),_s=u(Ue);{var Fn=pn=>{var Ln=bf(),Os=u(Ln);p(Ln),W(Mn=>xt(Os,`No slides match "${Mn??""}".`),[()=>(t(ot),rt(()=>t(ot).trim()))]),m(pn,Ln)},Qn=pn=>{var Ln=kf();In(Ln,5,()=>t(tt),ys,(Os,Mn,Yo)=>{var Mo=wf(),h=u(Mo);let V;var ht=u(h),Ot=u(ht,!0);p(ht);var fe=d(ht,2),Ee=u(fe,!0);p(fe);var It=d(fe,2);{var Re=_e=>{var Se=yf(),hs=u(Se,!0);p(Se),W(()=>xt(hs,(t(Mn),rt(()=>t(Mn).snippet)))),m(_e,Se)};K(It,_e=>{t(Mn),rt(()=>t(Mn).snippet)&&_e(Re)})}p(h),ao(()=>Q("click",h,()=>F(t(Mn).path))),wo(h,(_e,Se)=>bt==null?void 0:bt(_e,Se),()=>Yo===t(Nt)),p(Mo),W(()=>{V=Pt(h,1,"svelte-lv6u7q",null,V,{current:t(Mn).path===t(j),selected:Yo===t(Nt)}),xt(Ot,(t(Mn),rt(()=>t(Mn).number??""))),xt(Ee,(t(Mn),rt(()=>t(Mn).title)))}),m(Os,Mo)}),p(Ln),m(pn,Ln)};K(_s,pn=>{t(kt),t(tt),rt(()=>t(kt)&&t(tt).length===0)?pn(Fn):pn(Qn,-1)})}p(Ue),p(wt),m(b,wt)};K(ie,b=>{t(O)&&b(Tn)})}p(ye),Ae(ye,b=>s(Y,b),()=>t(Y));var Ze=d(ye,2);let cn;var sn=u(Ze);{let b=xn(()=>t(yt)?"☑ Checks ▾":"☑ Checks ▴"),wt=xn(()=>t(yt)?"☑ Checks ▾":"☑ Checks ▴");Un(sn,{get text(){return t(b)},get hoverText(){return t(wt)},mnemonic:"C",get isSelected(){return t(yt)},$$events:{click:()=>s(yt,!t(yt))}})}var An=d(sn,2);{var jn=b=>{var wt=_f(),Wt=u(wt),Ue=d(Wt,2);p(wt),Q("click",Wt,Qt),Q("click",Ue,Vt),m(b,wt)};K(An,b=>{t(yt)&&b(jn)})}p(Ze),Ae(Ze,b=>s($t,b),()=>t($t));var we=d(Ze,2),Pe=u(we);Un(Pe,{get text(){return t(G)},get hoverText(){return t(G)},mnemonic:"B",get isSelected(){return r()},$$events:{click:vn}}),p(we);var Ke=d(we,2),ws=u(Ke);Un(ws,{text:"● REC",hoverText:"● REC",mnemonic:"R",$$events:{click:Rt}}),p(Ke);var qe=d(Ke,2),Vn=u(qe);{let b=xn(()=>t(Ie)?"":"E");Un(Vn,{get text(){return t(U)},get hoverText(){return t(U)},get mnemonic(){return t(b)},get isSelected(){return t(Ye)},$$events:{click:cs}})}p(qe);var es=d(qe,2);{var ds=b=>{var wt=Ef();let Wt;var Ue=u(wt);{let Qn=xn(()=>t(Ft)?"✎ Annotate ▾":"✎ Annotate ▴"),pn=xn(()=>t(Ft)?"✎ Annotate ▾":"✎ Annotate ▴");Un(Ue,{get text(){return t(Qn)},get hoverText(){return t(pn)},mnemonic:"A",get isSelected(){return t(Ft)},$$events:{click:()=>s(Ft,!t(Ft))}})}var _s=d(Ue,2);{var Fn=Qn=>{var pn=Sf(),Ln=u(pn),Os=u(Ln);p(Ln);var Mn=d(Ln,2);p(pn),W(()=>{Ln.disabled=(f(),rt(()=>f().length===0)),xt(Os,`Reset this slide${f(),rt(()=>f().length?` (${f().length})`:"")??""}`)}),Q("click",Ln,de),Q("click",Mn,re),m(Qn,pn)};K(_s,Qn=>{t(Ft)&&Qn(Fn)})}p(wt),Ae(wt,Qn=>s(pe,Qn),()=>t(pe)),W(()=>Wt=Pt(wt,1,"toc checks svelte-lv6u7q",null,Wt,{open:t(Ft)})),m(b,wt)};K(es,b=>{i()&&b(ds)})}p(Tt);var Lt=d(Tt,2),Kt=u(Lt);{let b=xn(()=>(t(E),rt(()=>!t(E).first)));Un(Kt,{text:"FIRST",get isDisabled(){return t(b)},$$events:{click:()=>gt(t(E).first,"back")}})}var le=d(Kt,2);{let b=xn(()=>(t(E),rt(()=>!t(E).prev)));Un(le,{text:"◀ PREV",get isDisabled(){return t(b)},$$events:{click:()=>gt(t(E).prev,"back")}})}var De=d(le,2);Un(De,{text:"CONTINUE",$$events:{click:vt}});var on=d(De,2);{let b=xn(()=>(t(E),rt(()=>!t(E).next)));Un(on,{text:"NEXT ▶",get isDisabled(){return t(b)},$$events:{click:()=>gt(t(E).next,"forward")}})}var yn=d(on,2);{let b=xn(()=>(t(E),rt(()=>!t(E).last)));Un(yn,{text:"LAST",get isDisabled(){return t(b)},$$events:{click:()=>gt(t(E).last,"forward")}})}p(Lt);var Bn=d(Lt,2);tf(Bn,{onCommand:pt}),p(bn);var Kn=d(bn,2),Ms=u(Kn),ks=u(Ms),us=d(ks),Yn=u(us);p(us),p(Ms);var xs=d(Ms,2),Ys=u(xs),Qs=u(Ys);p(Ys);var Cs=d(Ys,2);let No;var Ds=u(Cs);let Uo;var Go=u(Ds);{var Wo=b=>{var wt=Tf();m(b,wt)},jo=b=>{var wt=Af();m(b,wt)};K(Go,b=>{t(w)?b(Wo):b(jo,-1)})}p(Ds);var ns=d(Ds,2);let Po;var Xs=u(ns);p(ns);var Vo=d(ns,2);{var co=b=>{var wt=Nf(),Wt=u(wt);rs(Wt);var Ue=d(Wt,2),_s=d(Ue,2);p(wt),As(Wt,()=>t(A),Fn=>s(A,Fn)),Q("keydown",Wt,Fn=>{Fn.key==="Enter"&&jt()}),Q("click",Ue,jt),Q("click",_s,ue),m(b,wt)};K(Vo,b=>{t(gn)&&b(co)})}p(Cs),Ae(Cs,b=>s(Wn,b),()=>t(Wn)),p(xs),p(Kn),p(ae),W(()=>{ne(Me,`aspect-ratio: ${_()??""} / ${T()??""};`),xt(oe,`NEXT ▸ ${t(C),rt(()=>t(C)?t(C).title:"— end of deck —")??""}`),ne(Ce,`aspect-ratio: ${_()??""} / ${T()??""};`),ee=Pt(be,1,"splitter no-print svelte-lv6u7q",null,ee,{dragging:t(Je)}),Mt=Pt(ye,1,"toc svelte-lv6u7q",null,Mt,{open:t(O)}),cn=Pt(Ze,1,"toc checks svelte-lv6u7q",null,cn,{open:t(yt)}),H(qe,"title",t(q)),xt(ks,`${t(z),rt(()=>t(z)?t(z).title:"")??""} `),xt(Yn,`${t(L)>=0?t(L)+1:"?"} / ${Z(k()),rt(()=>k().length)??""}`),xt(Qs,`🕑 ${t(En)??""}`),No=Pt(Cs,1,"timer svelte-lv6u7q",null,No,{open:t(gn)}),Uo=Pt(Ds,1,"pause-btn svelte-lv6u7q",null,Uo,{paused:t(w)}),H(Ds,"title",t(w)?"Resume timer":"Pause timer"),H(Ds,"aria-label",t(w)?"Resume timer":"Pause timer"),Po=Pt(ns,1,"elapsed svelte-lv6u7q",null,Po,{paused:t(w)}),xt(Xs,`⏱ ${t(Pn)??""}`)}),yo(Me,"clientWidth",b=>s(ut,b)),yo(Me,"clientHeight",b=>s(lt,b)),yo(Ce,"clientWidth",b=>s(dt,b)),yo(Ce,"clientHeight",b=>s($,b)),Q("pointerdown",be,J),Q("pointermove",be,ct),Q("pointerup",be,qt),Q("click",Ds,Ps),Q("click",ns,it),m(n,Zt),We(),y()}const vr="livePointer";function Cf(n){if(!n||!n.has("pointer"))return null;const e=(n.get("pointer")??"").trim().toLowerCase();return e!=="off"&&e!=="false"&&e!=="0"}function Df(n,e){return n!==null?n:e===!0}function Rf(n){return n==="dot"||n==="ring"?n:"arrow"}const mr=40;function zf(n){const e=Number(n);return!Number.isFinite(e)||e<=0?mr:Math.min(200,Math.max(8,e))}function Ff(n,e){if(n==="arrow"){const o=-.125*e;return[o,o]}return[-e/2,-e/2]}function rl(){try{return ya(localStorage.getItem(vr))}catch{return null}}const gr=$e(rl()),il=$e(!1),br=ro([gr,il],([n,e])=>Df(n,e));function ll(n){try{localStorage.setItem(vr,String(n))}catch{}gr.set(n)}function ta(){ll(!ve(br))}function Lf(n){il.set(n===!0)}function Of(n){const e=Cf(n.searchParams);e!==null&&ll(e)}window.addEventListener("storage",n=>{(n.key===vr||n.key===null)&&gr.set(rl())});var $f=S('<span class="live-ripple svelte-1kpigwc"></span>'),If=ls('<svg viewBox="0 0 24 24" width="100%" height="100%" class="svelte-1kpigwc"><circle cx="12" cy="12" r="8" fill="var(--live-pointer-fill, #ffd23f)" stroke="var(--live-pointer-outline, rgba(0, 0, 0, 0.8))" stroke-width="1.4" class="svelte-1kpigwc"></circle></svg>'),Hf=ls('<svg viewBox="0 0 24 24" width="100%" height="100%" class="svelte-1kpigwc"><circle cx="12" cy="12" r="8" fill="none" stroke="var(--live-pointer-fill, #ffd23f)" stroke-width="2.5" class="svelte-1kpigwc"></circle></svg>'),Bf=ls('<svg viewBox="0 0 24 24" width="100%" height="100%" class="svelte-1kpigwc"><path d="M3 3 L10.07 19.97 L12.58 12.58 L19.97 10.07 Z" fill="var(--live-pointer-fill, #ffd23f)" stroke="var(--live-pointer-outline, rgba(0, 0, 0, 0.8))" stroke-width="1.4" stroke-linejoin="round" class="svelte-1kpigwc"></path></svg>'),Kf=S('<span class="live-glyph svelte-1kpigwc"><!></span>'),qf=S('<div aria-hidden="true"><!> <!></div>');function Uf(n,e){Ge(e,!0);const o=()=>ft(br,"$livePointer",r),[r,a]=Hn();let i=v(e,"shape",3,"arrow"),l=v(e,"size",3,mr),g=v(e,"style",3,""),f=v(e,"id",3,""),N=v(e,"class",3,"");const y=Le(()=>Rf(i())),j=Le(()=>zf(l())),L=Le(()=>Ff(t(y),t(j)));let z=rn(0),E=rn(0),C=rn(!1),B=rn(Ha([])),I=0;function D(M){s(z,M.clientX,!0),s(E,M.clientY,!0),s(C,!0)}function R(M){D(M);const G={id:I++,x:M.clientX,y:M.clientY};s(B,[...t(B),G],!0),setTimeout(()=>{s(B,t(B).filter(U=>U.id!==G.id),!0)},700)}function nt(){s(C,!1)}let X=!1;function at(M){if(M===X)return;X=M;const G=document.documentElement,U={capture:!0,passive:!0};M?(G.classList.add("gp-live-pointer"),window.addEventListener("pointermove",D,U),window.addEventListener("pointerdown",R,U),G.addEventListener("mouseleave",nt)):(G.classList.remove("gp-live-pointer"),window.removeEventListener("pointermove",D,U),window.removeEventListener("pointerdown",R,U),G.removeEventListener("mouseleave",nt),s(C,!1),s(B,[],!0))}Ws(()=>{at(o())}),is(()=>at(!1));var st=fn(),kt=Gt(st);{var tt=M=>{var G=qf(),U=u(G);In(U,17,()=>t(B),k=>k.id,(k,_)=>{var T=$f();W(()=>ne(T,`left:${t(_).x??""}px; top:${t(_).y??""}px; --live-ripple-size:${t(j)??""}px;`)),m(k,T)});var q=d(U,2);{var w=k=>{var _=Kf(),T=u(_);{var mt=gt=>{var F=If();m(gt,F)},_t=gt=>{var F=Hf();m(gt,F)},et=gt=>{var F=Bf();m(gt,F)};K(T,gt=>{t(y)==="dot"?gt(mt):t(y)==="ring"?gt(_t,1):gt(et,-1)})}p(_),W(()=>ne(_,`width:${t(j)??""}px; height:${t(j)??""}px; transform: translate3d(${t(z)+t(L)[0]}px, ${t(E)+t(L)[1]}px, 0);`)),m(k,_)};K(q,k=>{t(C)&&k(w)})}p(G),W(()=>{Pt(G,1,`live-pointer no-print ${N()??""}`,"svelte-1kpigwc"),H(G,"id",f()||void 0),ne(G,g()||void 0)}),m(M,G)};K(kt,M=>{o()&&M(tt)})}m(n,st),We(),a()}const Gf={mod:"mod",cmd:"cmd",command:"cmd",meta:"cmd","⌘":"cmd",ctrl:"ctrl",control:"ctrl","⌃":"ctrl",alt:"alt",opt:"alt",option:"alt","⌥":"alt",shift:"shift","⇧":"shift",win:"win",windows:"win",super:"win",enter:"enter",return:"enter",esc:"esc",escape:"esc",tab:"tab",space:"space",spacebar:"space",backspace:"backspace",bksp:"backspace",del:"delete",delete:"delete",ins:"insert",insert:"insert",up:"up",arrowup:"up",down:"down",arrowdown:"down",left:"left",arrowleft:"left",right:"right",arrowright:"right",pgup:"pageup",pageup:"pageup",pgdn:"pagedown",pagedown:"pagedown",home:"home",end:"end"},Wf={cmd:"Cmd",ctrl:"Ctrl",alt:"Alt",shift:"Shift",win:"Win",enter:"Enter",esc:"Esc",tab:"Tab",space:"Space",backspace:"Backspace",delete:"Delete",insert:"Insert",pageup:"Page Up",pagedown:"Page Down",home:"Home",end:"End"},ti={up:"↑",down:"↓",left:"←",right:"→"},ei={cmd:"⌘",ctrl:"⌃",alt:"⌥",shift:"⇧",enter:"↩",esc:"⎋",tab:"⇥",space:"␣",backspace:"⌫",delete:"⌦",pageup:"⇞",pagedown:"⇟",home:"↖",end:"↘"};function jf(n){const e=[];let o="";for(const r of n){if(r!=="+"){o+=r;continue}o?(e.push(o),o=""):e[e.length-1]!=="+"&&e.push("+")}return o&&e.push(o),e}function Vf(n,e="pc",o=!0){if(typeof n!="string")return"";const r=n.trim();if(!r)return"";let a=Gf[r.toLowerCase()];return a==="mod"&&(a=e==="mac"?"cmd":"ctrl"),a?ti[a]?ti[a]:e==="mac"&&o&&ei[a]?ei[a]:Wf[a]??r:[...r].length===1?r.toUpperCase():r}function ni(n,e="pc",o=!0){return typeof n!="string"?[]:n.trim().split(/\s+/).filter(Boolean).map(r=>jf(r).map(a=>Vf(a,e,o)).filter(Boolean)).filter(r=>r.length>0)}function Yf(n="pc",e=!0){return n==="mac"&&e?"":"+"}function Qf(n){var o;if(!n)return"pc";const e=((o=n.userAgentData)==null?void 0:o.platform)||n.platform||n.userAgent||"";return/mac|iphone|ipad|ipod/i.test(e)?"mac":"pc"}var Xf=S('<span class="then svelte-t8vayc" aria-hidden="true"> </span>'),Jf=S('<span class="join svelte-t8vayc"> </span>'),Zf=S('<!> <kbd class="cap svelte-t8vayc"> </kbd>',1),tv=S('<!> <kbd class="chord svelte-t8vayc"></kbd>',1),ev=S("<span></span>"),nv=S('<span><kbd class="chord svelte-t8vayc"><kbd class="cap svelte-t8vayc"><!></kbd></kbd></span>');function ea(n,e){const o=Dl(e);Ge(e,!1);const r=c(),a=c(),i=c(),l=c(),g=c();let f=v(e,"keys",8,""),N=v(e,"platform",8,"pc"),y=v(e,"symbols",8,!0),j=v(e,"join",8,null),L=v(e,"then",8,"then"),z=v(e,"style",8,""),E=v(e,"id",8,""),C=v(e,"class",8,""),B=c("pc");Jn(()=>{N()==="auto"&&s(B,Qf(globalThis.navigator))}),x(()=>(Z(N()),t(B)),()=>{s(r,N()==="auto"?t(B):N()==="mac"?"mac":"pc")}),x(()=>(Z(f()),t(r),Z(y())),()=>{s(a,ni(f(),t(r),y()))}),x(()=>(Z(j()),t(r),Z(y())),()=>{s(i,j()??Yf(t(r),y()))}),x(()=>(t(r),Z(y())),()=>{s(l,t(r)==="mac"&&y())}),x(()=>(t(l),Z(f()),t(r),Z(L())),()=>{s(g,t(l)?ni(f(),t(r),!1).map(X=>X.join(" ")).join(`, ${L()||"then"} `):"")}),Rn(),_n();var I=fn(),D=Gt(I);{var R=X=>{var at=ev();In(at,5,()=>t(a),ys,(st,kt,tt)=>{var M=tv(),G=Gt(M);{var U=w=>{var k=Xf(),_=u(k,!0);p(k),W(()=>xt(_,L())),m(w,k)};K(G,w=>{tt>0&&L()&&w(U)})}var q=d(G,2);In(q,5,()=>t(kt),ys,(w,k,_)=>{var T=Zf(),mt=Gt(T);{var _t=F=>{var pt=Jf(),vt=u(pt,!0);p(pt),W(()=>xt(vt,t(i))),m(F,pt)};K(mt,F=>{_>0&&t(i)&&F(_t)})}var et=d(mt,2),gt=u(et,!0);p(et),W(()=>xt(gt,t(k))),m(w,T)}),p(q),W(()=>H(q,"aria-hidden",t(l)?"true":void 0)),m(st,M)}),p(at),W(()=>{Pt(at,1,`kbd ${C()??""}`,"svelte-t8vayc"),H(at,"id",E()||void 0),ne(at,z()),H(at,"aria-label",t(l)?t(g):void 0)}),m(X,at)},nt=X=>{var at=nv(),st=u(at),kt=u(st),tt=u(kt);ar(tt,e,"default",{},null),p(kt),p(st),p(at),W(()=>{Pt(at,1,`kbd ${C()??""}`,"svelte-t8vayc"),H(at,"id",E()||void 0),ne(at,z())}),m(X,at)};K(D,X=>{t(a),rt(()=>t(a).length)?X(R):rt(()=>o.default)&&X(nt,1)})}m(n,I),We()}const ua=Ko("geekpresent:onboard:done",!1,{codec:qo(),sync:!0});function Ks(){ve(ua)||ua.set(!0)}const cl=8e3;function sv(n){return typeof n=="number"&&Number.isFinite(n)&&n>=0?n:cl}function pl(n,e){return Ao(n).findIndex(o=>o.path===e)}function ov(n,e){return pl(n,e)===0&&Ao(n).length>1}function av(n,e){return pl(n,e)>0}function rv(n){return n.suppressed?!1:!!n.force||n.offered&&!n.done&&n.firstSlide}const iv=new Set([" ","Spacebar","ArrowRight","ArrowLeft","PageDown","PageUp"]),lv=new Set(["Enter","ArrowDown","ArrowUp"]);function cv(n,e={}){return e.ctrl||e.meta||e.alt?"none":iv.has(n)?"explore":lv.has(n)?"stray":"none"}var pv=S('<div class="edge top gp-chrome no-print svelte-1tvxpbz" aria-hidden="true"></div> <div class="edge bottom gp-chrome no-print svelte-1tvxpbz" aria-hidden="true"></div>',1),dv=S('<p class="row alt-bars svelte-1tvxpbz"><!> tool bar <span class="where svelte-1tvxpbz">(top)</span> + nav bar <span class="where svelte-1tvxpbz">(bottom)</span></p> <p class="row svelte-1tvxpbz">or point at the <b class="svelte-1tvxpbz">top</b> or <b class="svelte-1tvxpbz">bottom</b> edge of the window</p>',1),uv=S(`<div><!> <div role="status" aria-live="polite"><p class="title svelte-1tvxpbz">New here? Here's how to get around.</p> <p class="row svelte-1tvxpbz"><!> next slide <span class="sep svelte-1tvxpbz" aria-hidden="true">·</span> <!> next step <span class="sep svelte-1tvxpbz" aria-hidden="true">·</span> <!> back</p> <!> <button type="button" class="got-it svelte-1tvxpbz">Got it</button></div></div>`);function hv(n,e){Ge(e,!1);const o=()=>ft(ua,"$onboardDone",r),[r,a]=Hn(),i=c(),l=c();let g=v(e,"offered",8,!0),f=v(e,"firstSlide",8,!1),N=v(e,"suppressed",8,!1),y=v(e,"bars",8,!0),j=v(e,"delayMs",8,8e3),L=v(e,"force",8,!1),z=v(e,"themeClass",8,""),E=v(e,"style",8,""),C=v(e,"id",8,""),B=v(e,"class",8,""),I=c(!1),D=c(!1),R=null,nt=c(!1);function X(_){t(D)||R||(R=setTimeout(st,_))}function at(){R&&clearTimeout(R),R=null,s(D,!1)}function st(){R&&clearTimeout(R),R=null,s(D,!0)}function kt(){s(nt,!0),Ks()}const tt='a, button, input, textarea, select, label, [contenteditable], [role="button"], .overlay, .gp-chrome';function M(_){if(!t(l)||io(_.target))return;const T=cv(_.key,{ctrl:_.ctrlKey,meta:_.metaKey,alt:_.altKey});T==="explore"?kt():T==="stray"&&st()}function G(_){var mt;if(!t(l))return;const T=_.target;(mt=T==null?void 0:T.closest)!=null&&mt.call(T,tt)||st()}function U(){t(l)&&st()}Jn(()=>(L()&&ua.set(!1),s(I,!0),window.addEventListener("keydown",M,!0),window.addEventListener("pointerdown",G,!0),window.addEventListener("wheel",U,{capture:!0,passive:!0}),()=>{window.removeEventListener("keydown",M,!0),window.removeEventListener("pointerdown",G,!0),window.removeEventListener("wheel",U,{capture:!0}),at()})),x(()=>(Z(L()),t(nt)),()=>{s(i,L()&&!t(nt))}),x(()=>(t(I),Z(g()),o(),Z(f()),Z(N()),t(i)),()=>{s(l,t(I)&&rv({offered:g(),done:o(),firstSlide:f(),suppressed:N(),force:t(i)}))}),x(()=>(t(l),t(i),Z(j())),()=>{t(l)&&t(i)?st():t(l)?X(sv(j())):at()}),Rn(),_n();var q=fn(),w=Gt(q);{var k=_=>{var T=uv(),mt=u(T);{var _t=$=>{var O=pv();Oe(2),m($,O)};K(mt,$=>{y()&&$(_t)})}var et=d(mt,2),gt=d(u(et),2),F=u(gt);ea(F,{children:($,O)=>{Oe();var Y=as("→");m($,Y)},$$slots:{default:!0}});var pt=d(F,4);ea(pt,{children:($,O)=>{Oe();var Y=as("Space");m($,Y)},$$slots:{default:!0}});var vt=d(pt,4);ea(vt,{children:($,O)=>{Oe();var Y=as("←");m($,Y)},$$slots:{default:!0}}),Oe(),p(gt);var ut=d(gt,2);{var lt=$=>{var O=dv(),Y=Gt(O),ot=u(Y);ea(ot,{keys:"Alt+.",platform:"auto"}),Oe(4),p(Y),Oe(2),m($,O)};K(ut,$=>{y()&&$(lt)})}var dt=d(ut,2);p(et),p(T),W(()=>{Pt(T,1,`onboard-theme ${z()??""}`,"svelte-1tvxpbz"),Pt(et,1,`onboard-hint gp-chrome no-print ${B()??""}`,"svelte-1tvxpbz"),H(et,"id",C()||void 0),ne(et,E())}),Q("click",dt,kt),m(_,T)};K(w,_=>{t(l)&&t(D)&&_(k)})}m(n,q),We(),a()}let Fs=null;function fv(n){if(typeof window>"u")return null;const e={...n,ts:Date.now()};try{sessionStorage.setItem(rp,ip(e))}catch{}const o=`${xo}/_source-edit`,r="popup=yes,width=1280,height=900,menubar=no,toolbar=no,location=no,status=no";if(!Fs||Fs.closed)Fs=window.open(o,lp,r);else{Fs.focus();try{Fs.postMessage({type:Br,...e},window.location.origin)}catch{}}if(Fs&&!Fs.closed){const a=Fs,i=()=>{try{a.postMessage({type:Br,...e},window.location.origin)}catch{}};setTimeout(i,50),setTimeout(i,300)}return Fs}const Sa=$e(new Set),vv=new Map,mv=ro(Sa,n=>n.size>0),dl=ro([Sa,lo],([n,e])=>n.size>0||e),ul=ro([Sa,lo],([n,e])=>e||n.size>0);ro([dl,ul],([n,e])=>n||e);const Ja=$e(!1),ha=$e(null);function hl(){return typeof location>"u"?"":location.pathname}async function si(){if(ve(Sa).size>0){ha.set(null),Ja.set(!0);return}if(!ve(lo))return;const n=hl(),e=await _i(n);if(!e.ok||typeof e.content!="string"){console.warn("[SOURCE]",e.error??"could not load page source");return}ha.set({code:e.content,path:e.file??n,route:n}),Ja.set(!0)}async function Oa(){const n=[...vv.values()],e=n[n.length-1];if(e){e();return}if(!ve(lo)){console.warn("[EDIT] no ViewSource on this slide and SAVE is not available");return}const o=hl(),r=await _i(o);if(!r.ok||typeof r.content!="string"){console.warn("[EDIT]",r.error??"could not load page source");return}fv({route:o,path:r.file??"",source:r.content,language:"svelte",canSave:!0})?Za():console.warn("[EDIT] popup blocked — allow popups for this origin to edit source in a separate window")}function Za(){Ja.set(!1),ha.set(null)}function gv(n){switch(n.key){case"ArrowUp":return"up";case"ArrowDown":return"down";case"ArrowLeft":return"left";case"ArrowRight":return"right";default:return""}}function fo(n,e,o){if(o<=0)return 0;const r=Number.isFinite(n)?Math.trunc(n):0,a=Number.isFinite(e)?Math.trunc(e):0;return((r+a)%o+o)%o}function vo(n,e){if(!e||!n.length)return-1;const o=n.indexOf(e);if(o>=0)return o;for(let r=0;r<n.length;r++)if(n[r].contains(e))return r;return-1}function bv(n){return n.printOpen&&(n.focusInPrint||n.focusOnHamburger||n.focusInMoreDrop)?"print":n.moreOpen&&(n.focusInMoreDrop||n.focusOnHamburger||n.focusOnBar)||n.moreOpen?"more":n.armed?"bar":"none"}function mo(n,e,o,r){return!e||n==="none"||r<0?null:n==="bar"?e==="left"?fo(o<0?0:o,-1,r):e==="right"?fo(o<0?-1:o,1,r):null:n==="more"?e==="down"?o<0?r>0?0:null:fo(o,1,r):e==="up"?o<=0?-1:fo(o,-1,r):null:n==="print"?e==="down"?fo(o<0?-1:o,1,r):e==="up"?fo(o<0?0:o,-1,r):e==="left"?-1:null:null}var yv=S('<div class="close svelte-1n1yff6" role="button" tabindex="-1">CLOSE</div>'),wv=S('<div class="link svelte-1n1yff6"><a target="_blank" class="svelte-1n1yff6"> </a></div>'),kv=S('<div><div class="img-box svelte-1n1yff6" role="dialog" tabindex="-1"><!> <!> <!></div></div>');function xv(n,e){Ge(e,!1);let o=v(e,"width",8),r=v(e,"height",8),a=v(e,"expanded",12,!1),i=v(e,"showClose",8,!0),l=v(e,"scrollable",8,!1),g=v(e,"top",8,null),f=v(e,"left",8,null),N=v(e,"bottom",8,null),y=v(e,"right",8,null),j=v(e,"linkUrl",8,null),L=v(e,"linkText",8,"LINK"),z=v(e,"shadowOpacity",8,.8),E=v(e,"onClick",8,null),C=v(e,"containsExternal",8,null),B=v(e,"style",8,""),I=v(e,"id",8,""),D=v(e,"class",8,""),R=c();function nt(){a(!1)}function X(T){T.key==="Escape"&&nt()}function at(T){!a()||!t(R)||t(R).contains(T.target)||C()&&C()(T.target)||nt()}let st=!1;function kt(){st||(document.addEventListener("click",at),st=!0)}function tt(){st&&(document.removeEventListener("click",at),st=!1)}Jn(()=>(window.addEventListener("keydown",X),()=>{window.removeEventListener("keydown",X),tt()})),x(()=>Z(a()),()=>{a()?setTimeout(kt,0):tt()}),Rn(),_n();var M=kv(),G=u(M),U=u(G);ar(U,e,"default",{},null);var q=d(U,2);{var w=T=>{var mt=yv();Q("click",mt,nt),Q("keydown",mt,nt),m(T,mt)};K(q,T=>{i()&&T(w)})}var k=d(q,2);{var _=T=>{var mt=wv(),_t=u(mt),et=u(_t,!0);p(_t),p(mt),W(()=>{H(_t,"href",j()),xt(et,L())}),m(T,mt)};K(k,T=>{j()&&T(_)})}p(G),Ae(G,T=>s(R,T),()=>t(R)),p(M),W(()=>{Pt(M,1,`parent ${a()?"expanded":""} ${D()??""}`,"svelte-1n1yff6"),H(M,"id",I()||void 0),ne(M,`--custom-top: ${g()??""}; --custom-left: ${f()??""}; --custom-bottom: ${N()??""}; --custom-right: ${y()??""}; --shadow-opacity: ${z()??""}; --scrollable: ${l()?"scroll":"hidden"}; ${B()??""}`),ne(G,`--full-width: ${o()??""}px; --full-height: ${r()??""}px;`)}),Q("click",G,()=>E()&&E()()),m(n,M),We()}var _v=S('<div class="code-portal-mount"></div>'),Sv=S("<div></div> <!>",1);function Ev(n,e){Ge(e,!1);let o=v(e,"code",8,""),r=v(e,"language",8,"java"),a=v(e,"width",8,"1200px"),i=v(e,"height",8,"600px"),l=v(e,"fontSize",8,20),g=v(e,"foldAllAtStart",8,!1),f=v(e,"readOnly",8,!0),N=v(e,"expanded",8,!0),y=v(e,"revealLines",24,()=>[]),j=v(e,"cursorLine",8,1),L=v(e,"style",8,""),z=v(e,"id",8,""),E=v(e,"class",8,""),C,B=c(),I=c(),D,R=c(null),nt=c(!1),X=c(null),at=c(0);const st=.5,kt=3;let tt;function M(){if(tt!==void 0||!t(B))return;let O=t(B).parentElement;for(;O&&O!==document.body;){const Y=getComputedStyle(O);if(Y.overflowX==="hidden"||Y.overflowY==="hidden"||Y.overflow==="clip"){tt=O;return}O=O.parentElement}tt=null}function G(){D||!ia||(D=document.createElement("div"),D.className="code-portal-host",document.body.appendChild(D))}function U(){if(!t(B)||!t(I)||!D)return;t(I).parentElement!==D&&D.appendChild(t(I));const O=t(B).getBoundingClientRect();if(Ve(I,t(I).style.left=`${O.left}px`),Ve(I,t(I).style.top=`${O.top}px`),Ve(I,t(I).style.width=`${O.width}px`),Ve(I,t(I).style.height=`${O.height}px`),!t(nt)){M();const Dt=(tt??t(B)).getBoundingClientRect(),se=!t(X)||Math.abs(Dt.left-t(X).left)>st||Math.abs(Dt.top-t(X).top)>st||Math.abs(Dt.width-t(X).width)>st||Math.abs(Dt.height-t(X).height)>st;s(at,se?0:t(at)+1),s(X,{left:Dt.left,top:Dt.top,width:Dt.width,height:Dt.height}),t(at)>=kt&&(s(nt,!0),Ve(I,t(I).style.visibility="visible"))}if(!C)return;const Y=t(B).offsetWidth,ot=Y>0?O.width/Y:1,Nt=Number.isFinite(ot)&&ot>0?l()*ot:l();C.updateOptions({fontSize:Nt}),C.layout({width:O.width,height:O.height})}function q(){U(),s(R,requestAnimationFrame(q))}let w=!1;function k(O){return!!(D&&O instanceof Node&&D.contains(O))}function _(){return C?C.getValue():o()}function T(){return w}function mt(){w=!1}function _t(O){C&&C.setValue(O),w=!1}function et(O,Y){C&&(C.updateOptions({readOnly:Y}),!w&&C.getValue()!==O&&C.setValue(O))}function gt(O){O.forEach(Y=>{if(Object.prototype.toString.call(Y)==="[object Array]"){setTimeout(function(){gt(Y)},200);return}C.setSelection({startLineNumber:Y,startColumn:0,endLineNumber:Y,endColumn:1}),C.revealLine(j()),C.trigger("keyboard","editor.unfold")})}function F(O=[]){C!=null&&(O.length===0&&(O=y()),g()?setTimeout(function(){C.trigger("keyboard","editor.foldAll"),gt(y())},200):y().length>0&&C.setScrollTop(C.getTopForLineNumber(y()[0])))}Jn(()=>{let O=!1;return cp().then(async Y=>{const ot=await pp(Y,r());O||pt(Y,ot)}).catch(Y=>console.warn("[Code] Monaco did not load:",Y)),()=>{O=!0,t(R)!=null&&cancelAnimationFrame(t(R)),C&&C.dispose(),D&&(D.remove(),D=void 0)}});function pt(O,Y){t(I)&&(C=O.editor.create(t(I),{value:o(),fontSize:l(),fontFamily:"Fira Code, Menlo, Monaco, 'Courier New', monospace",fontLigatures:!0,language:Y,minimap:{enabled:!0},folding:!0,automaticLayout:!0,readOnly:f(),theme:dp,foldingImportsByDefault:!0}),C.onDidChangeModelContent(()=>{w=C.getValue()!==o()}),F())}x(()=>(t(I),Z(N()),t(R)),()=>{G(),t(I)&&(N()?Ve(I,t(I).style.display=""):(Ve(I,t(I).style.display="none"),Ve(I,t(I).style.visibility="hidden"),s(nt,!1),s(X,null),s(at,0))),N()?t(R)==null&&s(R,requestAnimationFrame(q)):t(R)!=null&&(cancelAnimationFrame(t(R)),s(R,null))}),x(()=>Z(y()),()=>{F(y())}),x(()=>(Z(o()),Z(f())),()=>{et(o(),f())}),Rn();var vt={containsPortaled:k,getValue:_,isDirty:T,markClean:mt,setValue:_t};_n();var ut=Sv(),lt=Gt(ut);Ae(lt,O=>s(B,O),()=>t(B));var dt=d(lt,2);{var $=O=>{var Y=_v();Ae(Y,ot=>s(I,ot),()=>t(I)),m(O,Y)};K(dt,O=>{O($)})}return W(()=>{Pt(lt,1,Fl(E()||void 0)),H(lt,"id",z()||void 0),ne(lt,`width: ${a()??""}; height: ${i()??""}; ${L()??""}`)}),m(n,ut),Us(e,"containsPortaled",k),Us(e,"getValue",_),Us(e,"isDirty",T),Us(e,"markClean",mt),Us(e,"setValue",_t),We(vt)}var Tv=S('<button type="button" class="code-edit svelte-19znzln" aria-label="Edit source in a separate window" title="EDIT — open this file in an unscaled editor window">EDIT</button>'),Av=S('<span class="save-flash svelte-19znzln"> </span>'),Nv=S('<span class="save-tip svelte-19znzln" role="status"> </span>'),Pv=S('<span class="save-pop svelte-19znzln"><!> <!></span>'),Mv=S('<span><button type="button" class="code-save svelte-19znzln" aria-label="Save source to file" title="SAVE — write this buffer back to the source file">SAVE</button> <!></span>'),Cv=S('<div class="code-title svelte-19znzln"><span class="code-title-text svelte-19znzln"> </span> <span class="code-title-actions svelte-19znzln"><!> <!></span></div>'),Dv=S("<!> <!>",1);function Rv(n,e){Ge(e,!1);const o=c(),r=c(),a=c();let i=v(e,"code",8),l=v(e,"language",8,"java"),g=v(e,"title",8,""),f=v(e,"expanded",12,!1),N=v(e,"revealedLines",24,()=>[1]),y=v(e,"fontSize",8,20),j=v(e,"readOnly",8,!0),L=v(e,"edit",8,!1),z=v(e,"save",8,!1),E=v(e,"saveLabel",8,"SAVE"),C=v(e,"saveRefused",8,!1),B=v(e,"saveTip",8,""),I=v(e,"style",8,""),D=v(e,"id",8,""),R=v(e,"class",8,"");const nt=mi();let X=c();function at(){var U;return((U=t(X))==null?void 0:U.getValue())??i()}function st(){var U;return((U=t(X))==null?void 0:U.isDirty())??!1}function kt(){var U;(U=t(X))==null||U.markClean()}function tt(){nt("edit")}function M(){nt("save")}x(()=>(Z(L()),Z(z())),()=>{s(o,L()||z())}),x(()=>(Z(g()),t(o)),()=>{s(r,g()||t(o)?"915px":"975px")}),x(()=>(Z(g()),t(o)),()=>{s(a,!!(g()||t(o)))}),Rn();var G={getValue:at,isDirty:st,markClean:kt};return _n(),xv(n,{get style(){return I()},get id(){return D()},get class(){return R()},width:1500,height:975,containsExternal:U=>{var q;return((q=t(X))==null?void 0:q.containsPortaled(U))??!1},get expanded(){return f()},set expanded(U){f(U)},children:(U,q)=>{var w=Dv(),k=Gt(w);{var _=mt=>{var _t=Cv(),et=u(_t),gt=u(et,!0);p(et);var F=d(et,2),pt=u(F);{var vt=dt=>{var $=Tv();Q("click",$,hn(tt)),m(dt,$)};K(pt,dt=>{L()&&dt(vt)})}var ut=d(pt,2);{var lt=dt=>{var $=Mv();let O;var Y=u($),ot=d(Y,2);{var Nt=Dt=>{var se=Pv(),Ht=u(se);{var St=yt=>{var $t=Av(),Qt=u($t,!0);p($t),W(()=>xt(Qt,E())),m(yt,$t)};K(Ht,yt=>{E()!=="SAVE"&&yt(St)})}var Et=d(Ht,2);{var bt=yt=>{var $t=Nv(),Qt=u($t,!0);p($t),W(()=>xt(Qt,B())),m(yt,$t)};K(Et,yt=>{C()&&yt(bt)})}p(se),m(Dt,se)};K(ot,Dt=>{(E()!=="SAVE"||C())&&Dt(Nt)})}p($),W(()=>O=Pt($,1,"save-btn svelte-19znzln",null,O,{refused:C()})),Q("click",Y,hn(M)),m(dt,$)};K(ut,dt=>{z()&&dt(lt)})}p(F),p(_t),W(()=>xt(gt,g())),m(mt,_t)};K(k,mt=>{t(a)&&mt(_)})}var T=d(k,2);Ae(Ev(T,{get code(){return i()},get language(){return l()},get revealLines(){return N()},width:"1500px",get height(){return t(r)},get fontSize(){return y()},get readOnly(){return j()},get expanded(){return f()},$$legacy:!0}),mt=>s(X,mt),()=>t(X)),m(U,w)},$$slots:{default:!0},$$legacy:!0}),Us(e,"getValue",at),Us(e,"isDirty",st),Us(e,"markClean",kt),We(G)}function zv(n,e){const o=[];for(const r of[n.next,n.prev]){if(!r)continue;const a=e?r+(r.includes("?")?"&":"?")+"present":r;o.includes(a)||o.push(a)}return o}function Fv(n){return n.length===0?"":JSON.stringify({prerender:[{source:"list",urls:n,eagerness:"immediate"}]})}const Lv=$e(new Map),Ov={subscribe:Lv.subscribe},$v=$e(new Map),Iv={subscribe:$v.subscribe};function Hv(n){return`${n.libImport}/draw`}const Bv="/__geekpresent/adjust-save";async function fl(n){if(!n.length)return{ok:!0,patched:0,unmatched:[]};try{const e=await fetch(Bv,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({route:location.pathname,changes:n})}),o=await e.json().catch(()=>({}));if(!e.ok)return{ok:!1,patched:0,unmatched:[],error:o.error||`HTTP ${e.status}`};const r=(o.unmatched??[]).map(a=>typeof a=="string"?{label:a,reason:"not-found"}:a);return{ok:!0,patched:o.patched??0,unmatched:r}}catch(e){return{ok:!1,patched:0,unmatched:[],error:e instanceof Error?e.message:String(e)}}}async function Kv(n,e=[]){return n.trim()?fl([{kind:"Draw",insert:n,insertImports:e,importFrom:Hv(Ba)}]):{ok:!0,patched:0,unmatched:[]}}async function qv(){const n=[...ve(Ov).values()].filter(a=>a.dirty),e=n.filter(a=>a.pasteOf).map(a=>({kind:a.kind,name:a.pasteOf.name||void 0,before:a.pasteOf.before,paste:{name:a.name||void 0,after:a.after},file:a.file})),o=n.filter(a=>!a.pasteOf).map(a=>a.removed?{kind:a.kind,name:a.name||void 0,before:a.before,remove:!0,file:a.file}:{kind:a.kind,name:a.name||void 0,before:a.before,after:a.after,file:a.file}),r=[...ve(Iv).values()].filter(a=>a.dirty).map(a=>({kind:a.kind,name:a.name||void 0,oldTag:a.oldTag,newTag:a.newTag,before:a.before,after:a.after}));return fl([...e,...o,...r])}function Dn(n){return String(Math.round((Number.isFinite(n)?n:0)*100)/100+0)}function tr(n){return`[${Dn(n[0])}, ${Dn(n[1])}]`}function $a(n,e){return e.includes('"')?` ${n}='${e}'`:` ${n}="${e}"`}function Uv(n){let e="";return n.arrow&&n.arrow!=="none"&&(e+=` arrow="${n.arrow}"`),n.arrowSize!=null&&(e+=` arrowSize={${Dn(n.arrowSize)}}`),n.color&&(e+=` color="${n.color}"`),n.thickness!=null&&(e+=` thickness={${Dn(n.thickness)}}`),n.dash===!0?e+=" dash":typeof n.dash=="string"&&n.dash&&(e+=` dash="${n.dash}"`),n.rough===!0?e+=" rough":n.rough===!1?e+=" rough={false}":typeof n.rough=="number"&&(e+=` rough={${Dn(n.rough)}}`),n.seed!=null&&(e+=` seed={${Dn(n.seed)}}`),n.label&&(e+=` label="${n.label}"`),n.labelText&&(e+=` labelText="${n.labelText}"`),n.labelText&&n.labelAt!=null&&n.labelAt!==.5&&(e+=` labelAt={${Dn(n.labelAt)}}`),n.labelText&&n.labelOffset!=null&&n.labelOffset!==20&&(e+=` labelOffset={${Dn(n.labelOffset)}}`),n.draw&&(e+=` draw={${Dn(n.draw)}}`),n.draw&&n.drawDelay&&(e+=` drawDelay={${Dn(n.drawDelay)}}`),n.grid&&n.grid>1&&(e+=` grid={${Dn(n.grid)}}`),n.id&&(e+=$a("id",n.id)),n.class&&(e+=$a("class",n.class)),n.style&&(e+=$a("style",n.style)),e}const Gv=6,Wv=34,jv=4,Vv="opacity:var(--annot-highlighter-alpha, 0.45)",Yv=["pen","line","arrow","rectangle","highlighter"];function er(n){return!!n&&Yv.includes(n.tool)}function Qv(n){return Array.isArray(n.points)?n.points:[]}function Xv(n){return`points={[${n.map(tr).join(", ")}]}`}function Jv(n,e){const o=oa(n.tool,e.penWidth??Gv,e.highlighterWidth??Wv);return Uv({color:n.color||void 0,thickness:o===jv?void 0:o,style:n.tool==="highlighter"?Vv:void 0})}function Zv(n,e={}){if(!er(n))return"";const o=Qv(n);if(o.length===0)return"";const r=Jv(n,e);if(n.tool==="line"||n.tool==="arrow"){const a=ja(o),i=a[0]??o[0],l=a[a.length-1]??i,g=n.tool==="arrow"?' arrow="end"':"";return`<Line from={${tr(i)}} to={${tr(l)}}${g}${r} />`}if(n.tool==="rectangle"){const a=o[0],i=o[o.length-1],l=Math.min(a[0],i[0]),g=Math.min(a[1],i[1]),f=Math.abs(i[0]-a[0]),N=Math.abs(i[1]-a[1]),y=Math.max(0,Number.isFinite(e.rectRadius)?e.rectRadius:0),j=y>0?` rounded={${Dn(y)}}`:"";return`<Rect x={${Dn(l)}} y={${Dn(g)}} width={${Dn(f)}} height={${Dn(N)}}${j}${r} />`}return`<Polyline ${Xv(o)} smooth${r} />`}function yr(n,e,o={}){const r=new Set(e);return r.size===0||!Array.isArray(n)?[]:n.filter(a=>a&&r.has(a.id)).map(a=>Zv(a,o)).filter(a=>a!=="")}function tm(n,e){return yr(n,e).length}function em(n,e,o={}){const r=yr(n,e,o);if(r.length===0)return"";const a=o.indent??"";return o.wrap===!1?r.map(i=>`${a}${i}`).join(`
`):[`${a}<Draw>`,...r.map(i=>`${a}	${i}`),`${a}</Draw>`].join(`
`)}function nm(n,e="$lib/draw"){const o=new Set;for(const a of n){const i=/^<([A-Za-z]+)/.exec(a);i&&o.add(i[1])}return o.size===0?"":`import { ${["Draw",...["Line","Polyline","Rect"].filter(a=>o.has(a))].join(", ")} } from '${e}';`}const sm={size:12,thinning:.7,streamline:.6,smoothing:.5,easing:"linear",start:{taper:0,cap:!0},end:{taper:0,cap:!0}},wr={linear:n=>n,easeIn:n=>n*n,easeOut:n=>n*(2-n),easeInOut:n=>n<.5?2*n*n:-1+(4-2*n)*n},Ia=(n,e,o)=>Math.min(o,Math.max(e,n)),Ro=(n,e)=>typeof n=="number"&&Number.isFinite(n)?n:e;function kr(n){const e=sm,o=n&&typeof n=="object"?n:{},r=(a,i)=>({taper:Math.max(0,Ro(a==null?void 0:a.taper,i.taper)),cap:typeof(a==null?void 0:a.cap)=="boolean"?a.cap:i.cap});return{size:Math.max(.5,Ro(o.size,e.size)),thinning:Ia(Ro(o.thinning,e.thinning),-1,1),streamline:Ia(Ro(o.streamline,e.streamline),0,1),smoothing:Ia(Ro(o.smoothing,e.smoothing),0,1),easing:o.easing&&o.easing in wr?o.easing:e.easing,start:r(o.start,e.start),end:r(o.end,e.end)}}function om(n){const e=kr(n);return e.size*wr[e.easing](.5+Math.abs(e.thinning)/2)}const bs=(n,e)=>[n[0]+e[0],n[1]+e[1]],ms=(n,e)=>[n[0]-e[0],n[1]-e[1]],gs=(n,e)=>[n[0]*e,n[1]*e],am=n=>[-n[0],-n[1]],zo=n=>[n[1],-n[0]],oi=(n,e)=>n[0]*e[0]+n[1]*e[1],rm=(n,e)=>n[0]===e[0]&&n[1]===e[1],im=(n,e)=>Math.hypot(n[1]-e[1],n[0]-e[0]),ai=(n,e)=>(n[0]-e[0])**2+(n[1]-e[1])**2,nr=(n,e,o)=>bs(n,gs(ms(e,n),o)),ri=(n,e,o)=>bs(n,gs(e,o));function vl(n){const e=Math.hypot(n[0],n[1]);return e===0?[0,0]:[n[0]/e,n[1]/e]}function Fo(n,e,o){const r=Math.sin(o),a=Math.cos(o),i=n[0]-e[0],l=n[1]-e[1];return[i*a-l*r+e[0],i*r+l*a+e[1]]}const lm=.5,cm=.25,pm=.275,Lo=Math.PI+1e-4,ii=(n,e,o,r)=>n*r(.5-e*(.5-o));function dm(n,e,o){var y;if(n.length===0)return[];const r=.15+(1-e.streamline)*.85;let a=n;if(a.length===2){const j=a[1];a=[a[0]];for(let L=1;L<5;L++)a.push(nr(a[0],j,L/4))}a.length===1&&(a=[a[0],bs(a[0],[1,1])]);const i=[{point:a[0],pressure:cm,vector:[1,1],distance:0,runningLength:0}];let l=!1,g=0,f=i[0];const N=a.length-1;for(let j=1;j<a.length;j++){const L=o&&j===N?a[j]:nr(f.point,a[j],r);if(rm(f.point,L))continue;const z=im(L,f.point);if(g+=z,j<N&&!l){if(g<e.size)continue;l=!0}f={point:L,pressure:lm,vector:vl(ms(f.point,L)),distance:z,runningLength:g},i.push(f)}return i[0].vector=((y=i[1])==null?void 0:y.vector)??[0,0],i}function um(n,e,o){const{size:r,smoothing:a,thinning:i}=e;if(n.length===0||r<=0)return[];const l=wr[e.easing],g=q=>q*(2-q),f=q=>--q*q*q+1,N=n[n.length-1].runningLength,y=e.start.taper,j=e.end.taper,L=Math.pow(r*a,2),z=[],E=[],C=(q,w)=>{const k=Math.min(1,w/r),_=Math.min(1,1-k);return Math.min(1,q+(_-q)*(k*pm))};let B=n.slice(0,10).reduce((q,w)=>(q+C(q,w.distance))/2,n[0].pressure),I=ii(r,i,n[n.length-1].pressure,l),D,R=n[0].vector,nt=n[0].point,X=nt,at=nt,st=X,kt=!1;for(let q=0;q<n.length;q++){let{pressure:w}=n[q];const{point:k,vector:_,distance:T,runningLength:mt}=n[q];if(q<n.length-1&&N-mt<3)continue;i?(w=C(B,T),I=ii(r,i,w,l)):I=r/2,D===void 0&&(D=I);const _t=mt<y?g(mt/y):1,et=N-mt<j?f((N-mt)/j):1;I=Math.max(.01,I*Math.min(_t,et));const gt=(q<n.length-1?n[q+1]:n[q]).vector,F=q<n.length-1?oi(_,gt):1,vt=oi(_,R)<0&&!kt,ut=F<0;if(vt||ut){const dt=gs(zo(R),I);for(let $=1/13,O=0;O<=1;O+=$)at=Fo(ms(k,dt),k,Lo*O),z.push(at),st=Fo(bs(k,dt),k,Lo*-O),E.push(st);nt=at,X=st,ut&&(kt=!0);continue}if(kt=!1,q===n.length-1){const dt=gs(zo(_),I);z.push(ms(k,dt)),E.push(bs(k,dt));continue}const lt=gs(zo(nr(gt,_,F)),I);at=ms(k,lt),(q<=1||ai(nt,at)>L)&&(z.push(at),nt=at),st=bs(k,lt),(q<=1||ai(X,st)>L)&&(E.push(st),X=st),B=w,R=_}const tt=n[0].point,M=n.length>1?n[n.length-1].point:bs(n[0].point,[1,1]),G=[],U=[];if(n.length===1){if(!(y||j)||o){const q=ri(tt,vl(zo(ms(tt,M))),-(D??I)),w=[];for(let k=1/13,_=k;_<=1;_+=k)w.push(Fo(q,tt,Lo*2*_));return w}}else{if(!y)if(e.start.cap)for(let w=1/13,k=w;k<=1;k+=w)G.push(Fo(E[0],tt,Lo*k));else{const w=ms(z[0],E[0]),k=gs(w,.5),_=gs(w,.51);G.push(ms(tt,k),ms(tt,_),bs(tt,_),bs(tt,k))}const q=zo(am(n[n.length-1].vector));if(j)U.push(M);else if(e.end.cap){const w=ri(M,q,I);for(let k=1/29,_=k;_<1;_+=k)U.push(Fo(w,M,Lo*3*_))}else U.push(bs(M,gs(q,I)),bs(M,gs(q,I*.99)),ms(M,gs(q,I*.99)),ms(M,gs(q,I)))}return z.concat(U,E.reverse(),G)}function hm(n,e,o=!0){if(!Array.isArray(n)||n.length===0)return[];const r=kr(e),a=n.map(wc);return um(dm(a,r,o),r,o)}const Hs=n=>Number.isFinite(n)?n.toFixed(2):"0.00";function fm(n){const e=n.length;if(e<4)return"";let o=n[0],r=n[1];const a=n[2];let i=`M${Hs(o[0])},${Hs(o[1])} Q${Hs(r[0])},${Hs(r[1])} ${Hs((r[0]+a[0])/2)},${Hs((r[1]+a[1])/2)} T`;for(let l=2;l<e-1;l++)o=n[l],r=n[l+1],i+=`${Hs((o[0]+r[0])/2)},${Hs((o[1]+r[1])/2)} `;return i+"Z"}function vm(n,e,o=!0){return fm(hm(n,e,o))}function li(n,e){var C;const{scaleFrom:o,onMove:r,onEnd:a,onCancel:i}=e,l=typeof o=="function"?o()||1:o&&o.getBoundingClientRect().width/o.offsetWidth||1,g=n.clientX,f=n.clientY,N=n.target,y=n.pointerId,j=B=>r((B.clientX-g)/l,(B.clientY-f)/l,B),L=()=>{E(),a==null||a()},z=B=>{B.key==="Escape"&&(B.preventDefault(),B.stopPropagation(),E(),i==null||i())};function E(){var B;window.removeEventListener("pointermove",j),window.removeEventListener("pointerup",L),i&&window.removeEventListener("keydown",z,!0),(B=N==null?void 0:N.releasePointerCapture)==null||B.call(N,y)}(C=N==null?void 0:N.setPointerCapture)==null||C.call(N,y),window.addEventListener("pointermove",j),window.addEventListener("pointerup",L),i&&window.addEventListener("keydown",z,!0)}var mm=ls('<text dominant-baseline="hanging"> </text>'),ci=ls("<path></path>"),gm=S('<input class="annot-text-input no-print svelte-imlwq5" aria-label="Annotation text"/>'),bm=ls('<svg aria-hidden="true"><!><!></svg><!>',1),ym=S('<div class="annot-stale no-print svelte-imlwq5" role="status"><span class="annot-stale-text svelte-imlwq5">This slide has annotations from <b> </b>.</span> <button type="button" class="annot-btn svelte-imlwq5">RESET SLIDE</button> <button type="button" class="annot-btn svelte-imlwq5">RESET ALL</button> <button type="button" class="annot-btn keep svelte-imlwq5">KEEP</button></div>'),wm=S('<span class="annot-key svelte-imlwq5" aria-hidden="true"> </span>'),km=S('<button type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-imlwq5"><path></path></svg> <!></button>'),xm=S('<span class="annot-said svelte-imlwq5" role="status"> </span>'),_m=S('<span class="annot-said hint svelte-imlwq5">tap a mark to keep it</span>'),Sm=S('<span class="annot-sep svelte-imlwq5" aria-hidden="true"></span> <button type="button" class="annot-btn freeze-go svelte-imlwq5"> </button> <!>',1),Em=S('<span class="annot-key svelte-imlwq5" aria-hidden="true"></span>'),Tm=S('<button type="button"><!></button>'),Am=S('<span class="annot-sep svelte-imlwq5" aria-hidden="true"></span> <!>',1),Nm=S('<div class="annot-bar no-print svelte-imlwq5" role="toolbar" aria-label="Annotation tools"><span class="annot-grip svelte-imlwq5" role="button" tabindex="-1" aria-label="Move the annotation bar" title="Drag to move · double-click to reset">⠿</span> <!> <!> <!> <span class="annot-sep svelte-imlwq5" aria-hidden="true"></span> <button type="button" class="annot-btn svelte-imlwq5">RESET</button> <button type="button" class="annot-btn svelte-imlwq5">RESET ALL</button> <span class="annot-sep svelte-imlwq5" aria-hidden="true"></span> <button type="button" class="annot-close svelte-imlwq5" aria-label="Close annotation tools" title="Close (Esc)"><span aria-hidden="true" class="svelte-imlwq5">×</span></button></div>'),Pm=S("<!>  <!> <!>",1);function Mm(n,e){Ge(e,!0);const o=()=>ft(ba,"$canAnnotate",y),r=()=>ft(ko,"$annotationMode",y),a=()=>ft(yi,"$strokes",y),i=()=>ft(Rr,"$annotateTool",y),l=()=>ft(zr,"$annotateColor",y),g=()=>ft(lo,"$canSave",y),f=()=>ft(Xo,"$barPos",y),N=()=>ft(hc,"$staleInk",y),[y,j]=Hn();let L=v(e,"canvasWidth",3,1920),z=v(e,"canvasHeight",3,1080),E=v(e,"penWidth",3,6),C=v(e,"highlighterWidth",3,34),B=v(e,"arrowHead",3,36),I=v(e,"rectRadius",3,12),D=v(e,"eraserRadius",3,14),R=v(e,"textSize",3,44),nt=v(e,"inkColors",19,()=>[null,"#E5484D","#3FA9F5","#4BD07A","#FFFFFF"]),X=v(e,"levelHighlight",3,!0),at=v(e,"snapPen",3,!0),st=v(e,"freehand",19,()=>({}));const kt=Le(()=>st()===!1?null:kr(st())),tt=P=>P==="pen"&&t(kt)!==null,M=Le(()=>o()&&r()),G=Le(()=>t(M)||a().length>0),U=Le(()=>t(M)&&i()==="pointer"),q=Le(()=>i()==="eraser"||i()==="freeze"||i()==="pointer"),w=Le(()=>t(q)||i()==="text"?"pen":i()),k=Le(()=>t(q)?null:l());let _=rn(void 0),T=rn(Ha([])),mt=0,_t=0,et=rn(null),gt=rn(!1);const F=Le(()=>!t(M)||i()!=="eraser"||!t(et)?null:pt(t(et)));function pt(P){for(let J=a().length-1;J>=0;J--){const ct=a()[J];if(ct.tool==="text"){if(Lr(P,ct.points[0]??[0,0],ct.text??"",ct.size??R(),D()))return ct.id}else{const qt=tt(ct.tool)&&t(kt)?om(t(kt)):oa(ct.tool,E(),C())/2,Zt=ct.tool==="rectangle"?Nc(ct.points):ct.points;if(Pc(P,Zt,D()+qt))return ct.id}}return null}let vt=rn(Ha([]));const ut=Le(()=>{if(!t(M)||i()!=="freeze"||!t(et))return null;const P=pt(t(et));return P&&er(a().find(J=>J.id===P))?P:null}),lt=Le(()=>tm(a(),t(vt))),dt=Le(()=>({penWidth:E(),highlighterWidth:C(),rectRadius:I()})),$=Le(()=>em(a(),t(vt),t(dt)));function O(P){s(vt,t(vt).includes(P)?t(vt).filter(J=>J!==P):[...t(vt),P],!0)}function Y(){s(vt,[],!0)}Ws(()=>{i()!=="freeze"&&rt(Y)});let ot=rn(null),Nt;function Dt(P){s(ot,P,!0),clearTimeout(Nt),Nt=setTimeout(()=>s(ot,null),2400)}async function se(){const P=t(vt).slice(),J=yr(a(),P,t(dt));if(J.length!==0){if(g()){const ct=await Kv(J.join(`
`),Ht(J));if(ct.ok&&ct.patched>0){Ca(P),Y(),Dt(`FROZEN ${J.length}`);return}ct.ok&&ct.unmatched.length>0?Dt("PLACE IT YOURSELF"):ct.ok||Dt("COPIED (NO SAVE)")}try{await navigator.clipboard.writeText(t($)),t(ot)||Dt(`COPIED ${J.length}`)}catch{window.prompt("Copy this markup into the slide:",t($))}Y()}}function Ht(P){const J=nm(P),ct=/\{([^}]*)\}/.exec(J);return ct?ct[1].split(",").map(qt=>qt.trim()).filter(Boolean):[]}const St=8,Et=4;let bt=rn(null),yt=rn(""),$t=rn(void 0);function Qt(P){for(let J=a().length-1;J>=0;J--){const ct=a()[J];if(ct.tool==="text"&&Lr(P,ct.points[0]??[0,0],ct.text??"",ct.size??R(),St))return ct.id}return null}function Vt(P,J,ct=R()){const qt=P?a().find(Zt=>Zt.id===P):void 0;s(bt,{id:P,x:J[0],y:J[1],size:(qt==null?void 0:qt.size)??ct},!0),s(yt,(qt==null?void 0:qt.text)??"",!0),So().then(()=>{var Zt,he;(Zt=t($t))==null||Zt.focus(),(he=t($t))==null||he.select()})}function Ft(){if(!t(bt))return;const P=Rc(t(yt)),{id:J,x:ct,y:qt,size:Zt}=t(bt);if(s(bt,null),s(yt,""),J)P?Da(J,{text:P}):Ca([J]);else if(P){const he={id:`ink-${Date.now()}-${++_t}`,tool:"text",points:[[ct,qt]],text:P,size:Zt};t(k)&&(he.color=t(k)),Fr(he)}}function pe(){s(bt,null),s(yt,"")}function de(P){P.stopPropagation(),P.key==="Enter"?(P.preventDefault(),Ft()):P.key==="Escape"&&(P.preventDefault(),pe())}function re(P){const J=Ye(P);t(bt)&&Ft();const ct=Qt(J);if(!ct){Vt(null,J);return}const qt=a().find(He=>He.id===ct),Zt=(qt==null?void 0:qt.points[0])??[J[0],J[1]];let he=!1;li(P,{scaleFrom:Qe,onMove:(He,Me)=>{Math.hypot(He,Me)>Et&&(he=!0),he&&Da(ct,{points:[[Zt[0]+He,Zt[1]+Me]]})},onEnd:()=>{he||Vt(ct,Zt)},onCancel:()=>{he&&Da(ct,{points:[Zt]})}})}let me=rn(!1),ke=rn(!1);function en(P,J){return P?J&&tt(J)?`fill:${P};`:`stroke:${P};`:""}function vn(P,J){return J==="highlighter"&&X()?Cc(P):J==="pen"&&at()&&t(me)?Or(P):J==="line"||J==="arrow"?at()&&t(me)?Or(P):ja(P):J==="rectangle"?ja(P):P}function Rt(P,J,ct=!0){return J==="arrow"?Sc(P,B()):J==="rectangle"?Ec(P,I()):tt(J)?vm(P,t(kt),ct):Tc(P)}function Ye(P){var J;return Mc(P.clientX,P.clientY,(J=t(_))==null?void 0:J.getBoundingClientRect(),L(),z())}function Ie(P,J){var ct,qt,Zt,he;try{J?(qt=(ct=t(_))==null?void 0:ct.setPointerCapture)==null||qt.call(ct,P):(he=(Zt=t(_))==null?void 0:Zt.releasePointerCapture)==null||he.call(Zt,P)}catch{}}function Sn(P){const J=pt(P);J&&Ca([J])}function cs(P){if(!(!t(M)||t(U)||P.button!==0)){if(P.preventDefault(),i()==="eraser"){Ie(P.pointerId,!0),s(gt,!0),s(et,Ye(P),!0),Sn(t(et));return}if(i()==="freeze"){s(et,Ye(P),!0);const J=pt(t(et));J&&er(a().find(ct=>ct.id===J))&&O(J);return}if(i()==="text"){re(P);return}s(me,P.shiftKey,!0),Ie(P.pointerId,!0),s(T,[Ye(P)],!0),mt=performance.now()}}function ge(P){if(!t(M)||t(U))return;if(i()==="eraser"){s(et,Ye(P),!0),t(gt)&&Sn(t(et));return}if(i()==="freeze"){s(et,Ye(P),!0);return}if(i()==="text"||t(T).length===0)return;s(me,P.shiftKey,!0);const J=Ye(P),ct=t(T)[t(T).length-1];Math.hypot(J[0]-ct[0],J[1]-ct[1])<2||s(T,[...t(T),J],!0)}function xe(P){if(i()==="eraser"){if(!t(gt))return;s(gt,!1),Ie(P.pointerId,!1);return}if(i()==="freeze"||i()==="text"||t(T).length===0)return;s(me,P.shiftKey,!0),Ie(P.pointerId,!1);const J=vn(Ac(t(T),tt(t(w))?2:4),t(w));if(s(T,[],!0),J.length===0)return;const ct={id:`ink-${Date.now()}-${++_t}`,tool:t(w),points:J};t(k)&&(ct.color=t(k));const qt=Math.round(performance.now()-mt);qt>0&&(ct.ms=qt),Fr(ct)}function En(){s(et,null)}const Pn=.7;let mn=rn(void 0);function Qe(){var J;const P=(J=t(_))==null?void 0:J.getBoundingClientRect();return P&&P.width>0?P.width/L():1}function ps(P){var te,Bt;if(P.button!==0)return;P.preventDefault(),P.stopPropagation();const J=(te=t(mn))==null?void 0:te.getBoundingClientRect(),ct=(Bt=t(_))==null?void 0:Bt.getBoundingClientRect();if(!J||!ct)return;const qt=Qe(),Zt=(J.left-ct.left)/qt,he=(J.top-ct.top)/qt,He=J.width/qt,Me=J.height/qt,je=f();li(P,{scaleFrom:Qe,onMove:(Xt,oe)=>Xo.set(zc(Zt+Xt,he+oe,He,Me,L(),z())),onCancel:()=>Xo.set(je)})}function Gn(){Xo.set(null)}let Ns=rn(0);Ws(()=>{const P=t(mn);if(!P||typeof ResizeObserver>"u")return;const J=new ResizeObserver(()=>s(Ns,P.offsetWidth,!0));return J.observe(P),()=>J.disconnect()});const Zn=Le(()=>Dc(t(Ns),L(),Pn)),Ps=Le(()=>`--annot-bar-scale:${t(Zn)};`+(f()?`left:${f().x}px; top:${f().y}px; bottom:auto; transform:scale(${t(Zn)}); transform-origin:top left;`:""));let Wn=null;Ws(()=>{i()!=="pointer"&&(Wn=i())});function gn(P){Rr.set(_c(P,i(),Wn))}function A(P){t(q)||zr.set(P)}const it=[{tool:"pointer",label:"Pointer",d:"M6 3l12 9-5 1 3 6-2.5 1-3-6L6 17z"},{tool:"pen",label:"Pen",d:"M4 20l1-4L15 5l4 4L9 19l-4 1z M14 6l4 4"},{tool:"line",label:"Line",d:"M5 19L19 5"},{tool:"arrow",label:"Arrow",d:"M5 19L19 5M11 5h8v8"},{tool:"rectangle",label:"Rectangle",d:"M5 6h14v12H5z"},{tool:"highlighter",label:"Highlight",d:"M4 20h5M6 18L15 9l3 3-9 9H6zM14 8l3 3"},{tool:"text",label:"Text",d:"M6 6h12M12 6v13M9 19h6"},{tool:"eraser",label:"Erase",d:"M4 20h9M6 18l7-7 6 6-4 4H10z"},{tool:"freeze",label:"Freeze",d:"M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"}];function zt(P){if(t(M)){if(P.key==="Shift"&&(s(me,!0),s(ke,!0)),P.key==="Escape")P.preventDefault(),ko.set(!1);else if((P.ctrlKey||P.metaKey)&&P.key.toLowerCase()==="z")P.preventDefault(),fc();else if(!io(P.target)){const J=kc(P,it.length,nt().length);if(!J)return;P.preventDefault(),J.kind==="tool"?gn(it[J.index].tool):A(nt()[J.index])}}}function jt(P){P.key==="Shift"&&(s(me,!1),s(ke,!1))}var ue=Pm();Q("keydown",$o,zt),Q("keyup",$o,jt),Q("blur",$o,()=>s(ke,!1));var Xe=Gt(ue);{var Je=P=>{var J=bm(),ct=Gt(J);let qt;var Zt=u(ct);In(Zt,1,a,te=>te.id,(te,Bt)=>{var Xt=fn(),oe=Gt(Xt);{var Ce=Ut=>{var Ct=fn(),Jt=Gt(Ct);{var Ne=be=>{var ee=mm();let ae;var bn=u(ee,!0);p(ee),W(()=>{var Tt,At;ae=Pt(ee,0,"annot-text svelte-imlwq5",null,ae,{erasing:t(F)===t(Bt).id}),H(ee,"x",((Tt=t(Bt).points[0])==null?void 0:Tt[0])??0),H(ee,"y",((At=t(Bt).points[0])==null?void 0:At[1])??0),H(ee,"font-size",t(Bt).size??R()),ne(ee,t(Bt).color?`fill:${t(Bt).color};`:""),xt(bn,t(Bt).text)}),m(be,ee)};K(Jt,be=>{t(bt)&&t(bt).id===t(Bt).id||be(Ne)})}m(Ut,Ct)},Be=Ut=>{var Ct=ci();let Jt;W((Ne,be,ee,ae)=>{Jt=Pt(Ct,0,"annot-stroke svelte-imlwq5",null,Jt,Ne),H(Ct,"d",be),H(Ct,"stroke-width",ee),ne(Ct,ae)},[()=>({highlighter:t(Bt).tool==="highlighter",freehand:tt(t(Bt).tool),erasing:t(F)===t(Bt).id,freezing:t(ut)===t(Bt).id,frozen:t(vt).includes(t(Bt).id)}),()=>Rt(t(Bt).points,t(Bt).tool),()=>oa(t(Bt).tool,E(),C()),()=>en(t(Bt).color,t(Bt).tool)]),m(Ut,Ct)};K(oe,Ut=>{t(Bt).tool==="text"?Ut(Ce):Ut(Be,-1)})}m(te,Xt)});var he=d(Zt);{var He=te=>{var Bt=ci();let Xt;W((oe,Ce,Be,Ut)=>{Xt=Pt(Bt,0,"annot-stroke svelte-imlwq5",null,Xt,oe),H(Bt,"d",Ce),H(Bt,"stroke-width",Be),ne(Bt,Ut)},[()=>({highlighter:t(w)==="highlighter",freehand:tt(t(w))}),()=>Rt(vn(t(T),t(w)),t(w),!1),()=>oa(t(w),E(),C()),()=>en(t(k),t(w))]),m(te,Bt)};K(he,te=>{t(T).length>0&&te(He)})}p(ct),Ae(ct,te=>s(_,te),()=>t(_));var Me=d(ct);{var je=te=>{var Bt=gm();rs(Bt),Ae(Bt,Xt=>s($t,Xt),()=>t($t)),W(()=>{H(Bt,"maxlength",Fc),ne(Bt,`left:${t(bt).x??""}px; top:${t(bt).y??""}px; font-size:${t(bt).size??""}px; ${t(k)?`color:${t(k)};`:""}`)}),an("keydown",Bt,de),Q("blur",Bt,Ft),As(Bt,()=>t(yt),Xt=>s(yt,Xt)),m(te,Bt)};K(Me,te=>{t(M)&&t(bt)&&te(je)})}W(()=>{qt=Pt(ct,0,"annot-surface svelte-imlwq5",null,qt,{armed:t(M),erasing:t(M)&&i()==="eraser",freezing:t(M)&&i()==="freeze",texting:t(M)&&i()==="text"}),H(ct,"viewBox",`0 0 ${L()??""} ${z()??""}`),ne(ct,`width:${L()??""}px; height:${z()??""}px; pointer-events:${t(M)&&!t(U)?"auto":"none"};`)}),an("pointerdown",ct,cs),an("pointermove",ct,ge),an("pointerup",ct,xe),Q("pointercancel",ct,xe),Q("pointerleave",ct,En),m(P,J)};K(Xe,P=>{t(G)&&P(Je)})}var ln=d(Xe,2);{var ts=P=>{var J=ym(),ct=u(J),qt=d(u(ct)),Zt=u(qt,!0);p(qt),Oe(),p(ct);var he=d(ct,2),He=d(he,2),Me=d(He,2);p(J),W(je=>xt(Zt,je),[()=>xc(N().ts,Date.now())]),an("click",he,function(...je){var te;(te=Ga)==null||te.apply(this,je)}),an("click",He,function(...je){var te;(te=Wa)==null||te.apply(this,je)}),an("click",Me,function(...je){var te;(te=vc)==null||te.apply(this,je)}),m(P,J)};K(ln,P=>{N()&&P(ts)})}var Ls=d(ln,2);{var zn=P=>{var J=Nm(),ct=u(J),qt=d(ct,2);In(qt,19,()=>it,Xt=>Xt.tool,(Xt,oe,Ce)=>{var Be=km();let Ut;var Ct=u(Be),Jt=u(Ct);p(Ct);var Ne=d(Ct,2);{var be=ee=>{var ae=wm(),bn=u(ae,!0);p(ae),W(()=>xt(bn,t(Ce)+1)),m(ee,ae)};K(Ne,ee=>{t(ke)||ee(be)})}p(Be),W(ee=>{Ut=Pt(Be,1,"annot-btn icon svelte-imlwq5",null,Ut,{on:i()===t(oe).tool,erase:t(oe).tool==="eraser",freeze:t(oe).tool==="freeze"}),H(Be,"aria-label",t(oe).label),H(Be,"aria-pressed",i()===t(oe).tool),H(Be,"aria-keyshortcuts",ee),H(Be,"title",`${t(oe).label??""} (${t(Ce)+1})`),H(Jt,"d",t(oe).d)},[()=>String(t(Ce)+1)]),an("click",Be,()=>gn(t(oe).tool)),m(Xt,Be)});var Zt=d(qt,2);{var he=Xt=>{var oe=Sm(),Ce=d(Gt(oe),2),Be=u(Ce);p(Ce);var Ut=d(Ce,2);{var Ct=Ne=>{var be=xm(),ee=u(be,!0);p(be),W(()=>xt(ee,t(ot))),m(Ne,be)},Jt=Ne=>{var be=_m();m(Ne,be)};K(Ut,Ne=>{t(ot)?Ne(Ct):Ne(Jt,-1)})}W(()=>{Ce.disabled=t(lt)===0,H(Ce,"title",g()?"Write the picked marks into this slide’s source":"Copy the picked marks as Draw markup"),xt(Be,`FREEZE (${t(lt)??""})`)}),an("click",Ce,se),m(Xt,oe)};K(Zt,Xt=>{i()==="freeze"&&Xt(he)})}var He=d(Zt,2);{var Me=Xt=>{var oe=Am(),Ce=d(Gt(oe),2);In(Ce,17,nt,ys,(Be,Ut,Ct)=>{var Jt=Tm();let Ne;H(Jt,"aria-keyshortcuts",Ct<9?`Shift+${Ct+1}`:void 0);var be=u(Jt);{var ee=ae=>{var bn=Em();bn.textContent=Ct+1,m(ae,bn)};K(be,ae=>{t(ke)&&Ct<9&&ae(ee)})}p(Jt),W(()=>{Ne=Pt(Jt,1,"annot-swatch svelte-imlwq5",null,Ne,{on:t(k)===t(Ut),theme:t(Ut)===null,hl:i()==="highlighter"}),ne(Jt,t(Ut)?`--swatch:${t(Ut)};`:""),H(Jt,"aria-label",t(Ut)===null?"Theme colour":`Colour ${t(Ut)}`),H(Jt,"aria-pressed",t(k)===t(Ut)),H(Jt,"title",`${(t(Ut)===null?"Theme colour":t(Ut))??""}${Ct<9?` (Shift+${Ct+1})`:""}`)}),an("click",Jt,()=>A(t(Ut))),m(Be,Jt)}),m(Xt,oe)};K(He,Xt=>{t(q)||Xt(Me)})}var je=d(He,4),te=d(je,2),Bt=d(te,4);p(J),Ae(J,Xt=>s(mn,Xt),()=>t(mn)),W(()=>{ne(J,t(Ps)),je.disabled=a().length===0}),an("pointerdown",ct,ps),an("dblclick",ct,Gn),an("click",je,function(...Xt){var oe;(oe=Ga)==null||oe.apply(this,Xt)}),an("click",te,function(...Xt){var oe;(oe=Wa)==null||oe.apply(this,Xt)}),an("click",Bt,()=>ko.set(!1)),m(P,J)};K(Ls,P=>{t(M)&&P(zn)})}m(n,ue),We(),j()}or(["pointerdown","pointermove","pointerup","keydown","click","dblclick"]);const pi=new Map;async function ml(n){const e=pi.get(n);if(e)return e;try{const o=await fetch(n,{credentials:"omit"});if(!o.ok)return null;const r=await o.blob(),a=await new Promise(i=>{const l=new FileReader;l.onload=()=>i(typeof l.result=="string"?l.result:null),l.onerror=()=>i(null),l.readAsDataURL(r)});return a&&pi.set(n,a),a}catch{return null}}async function Cm(){const n=await Promise.all(Array.from(document.styleSheets).map(e=>gl(e,0)));return Dm(n.join(`
`))}async function di(n){try{const e=await fetch(n,{credentials:"omit"});return e.ok?await e.text():""}catch{return""}}async function gl(n,e){if(e>4)return"";let o=null;try{o=n.cssRules}catch{o=null}if(!o)return n.href?di(n.href):"";const r=[];for(const a of Array.from(o)){if(a.type===3){const i=a;if(i.styleSheet)r.push(await gl(i.styleSheet,e+1));else if(i.href)try{r.push(await di(new URL(i.href,n.href??document.baseURI).href))}catch{}continue}r.push(a.cssText)}return r.join(`
`)}async function Dm(n){const e=new Set,o=/url\(\s*['"]?([^'")]+)['"]?\s*\)/g;for(const a of n.matchAll(o)){const i=a[1].trim();i&&!i.startsWith("data:")&&e.add(i)}const r=new Map;return await Promise.all(Array.from(e).map(async a=>{let i=a;try{i=new URL(a,document.baseURI).href}catch{return}const l=await ml(i);l&&r.set(a,l)})),n.replace(o,(a,i)=>{const l=r.get(i.trim());return l?`url("${l}")`:a})}function Rm(n,e){const o=Array.from(n.querySelectorAll(Hr)),r=Array.from(e.querySelectorAll(Hr));o.forEach((a,i)=>{var y;const l=r[i];if(!l)return;let g=null;try{if(a instanceof HTMLCanvasElement)g=a.toDataURL("image/png");else if(a instanceof HTMLVideoElement&&a.videoWidth>0){const j=document.createElement("canvas");j.width=a.videoWidth,j.height=a.videoHeight,(y=j.getContext("2d"))==null||y.drawImage(a,0,0),g=j.toDataURL("image/png")}}catch{g=null}if(!g)return;const f=document.createElement("img");f.src=g;const N=a.getBoundingClientRect();f.style.cssText=l.style.cssText,f.style.width=`${a.offsetWidth||N.width}px`,f.style.height=`${a.offsetHeight||N.height}px`,l.replaceWith(f)})}async function zm(n){const e=Array.from(n.querySelectorAll("img"));await Promise.all(e.map(async o=>{const r=o.getAttribute("src")??"";if(!(!r||r.startsWith("data:")))try{const a=await ml(new URL(r,document.baseURI).href);a?o.setAttribute("src",a):o.remove()}catch{o.remove()}}))}async function Fm(n,e=1920,o=1080,r=1){const a=Qc(n);if(a.length>0)return{blob:null,blockers:a};const i=n.cloneNode(!0);i.style.width=`${e}px`,i.style.height=`${o}px`,i.style.transform="none",i.style.margin="0";const l=i.querySelector(".content");l&&(l.style.transform="none",l.style.transformOrigin="top left"),i.querySelectorAll(Xc).forEach(y=>y.remove()),Rm(n,i),await zm(i);const g=await Cm(),f=Jc(new XMLSerializer().serializeToString(i),g,e,o);return{blob:await Lm(f,e,o,r),blockers:[]}}function Lm(n,e,o,r){return new Promise(a=>{const i=new Image;i.onload=()=>{const l=document.createElement("canvas"),g=Math.max(1,Number(r)||1);l.width=Math.round(e*g),l.height=Math.round(o*g);const f=l.getContext("2d");if(!f)return a(null);f.drawImage(i,0,0,l.width,l.height);try{l.toBlob(N=>a(N),"image/png")}catch{a(null)}},i.onerror=()=>a(null),i.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`})}function Om(n,e){const o=URL.createObjectURL(n),r=document.createElement("a");r.href=o,r.download=e,r.click(),setTimeout(()=>URL.revokeObjectURL(o),0)}var $m=S('<button type="button" class="ghost danger svelte-16d883s">Stop</button>'),Im=S(`<div class="kiosk-scrim no-print gp-chrome svelte-16d883s" role="presentation"><div class="kiosk-dialog svelte-16d883s" role="dialog" aria-modal="true" aria-labelledby="kiosk-dialog-title" tabindex="-1"><h2 id="kiosk-dialog-title" class="svelte-16d883s">Kiosk / auto-advance</h2> <p class="lead svelte-16d883s">Steps reveal first (like Space), then the slide pages and loops.
				Pause and Stop stay on the small indicator — keys do not exit.</p> <label class="field svelte-16d883s"><span class="lbl svelte-16d883s">Step pace</span> <span class="ctl svelte-16d883s"><input type="number" min="0.25" max="120" step="0.5" class="svelte-16d883s"/> <span class="unit svelte-16d883s">seconds</span></span> <span class="hint svelte-16d883s">Between build reveals on one slide</span></label> <label class="field svelte-16d883s"><span class="lbl svelte-16d883s">Page pace</span> <span class="ctl svelte-16d883s"><input type="number" min="0.25" max="120" step="0.5" class="svelte-16d883s"/> <span class="unit svelte-16d883s">seconds</span></span> <span class="hint svelte-16d883s">After the build (and animations) finish</span></label> <label class="check svelte-16d883s"><input type="checkbox" class="svelte-16d883s"/> <span>Show speaker notes (one line at a time) <span class="hint svelte-16d883s">Each &lt;Note&gt; child is a step (drag the panel; n/N progress).
						Long lines hold longer (~150 wpm); then the deck pages.</span></span></label> <div class="actions svelte-16d883s"><!> <span class="spacer svelte-16d883s"></span> <button type="button" class="ghost svelte-16d883s">Cancel</button> <button type="button" class="primary svelte-16d883s"> </button></div></div></div>`);function Hm(n,e){Ge(e,!1);const o=()=>ft(up,"$kioskDialogOpen",i),r=()=>ft(lr,"$kioskPaces",i),a=()=>ft(ca,"$kioskStatus",i),[i,l]=Hn();let g=c(2),f=c(6),N=c(!1);function y(){fp({stepMs:qr(t(g),Ei),pageMs:qr(t(f),Si),useNotes:t(N)})}function j(){hp()}function L(){Ti()}function z(D){o()&&(D.key==="Escape"?(D.preventDefault(),D.stopPropagation(),j()):D.key==="Enter"&&!D.shiftKey&&!D.ctrlKey&&!D.metaKey&&!D.altKey&&(D.preventDefault(),D.stopPropagation(),y()))}let E=c();x(()=>(o(),r()),()=>{o()&&(s(g,Kr(r().stepMs)),s(f,Kr(r().pageMs)),s(N,r().useNotes))}),x(()=>(o(),t(E)),()=>{o()&&t(E)&&queueMicrotask(()=>{var D;return(D=t(E))==null?void 0:D.focus()})}),Rn(),_n();var C=fn();Q("keydown",$o,z);var B=Gt(C);{var I=D=>{var R=Im(),nt=u(R),X=d(u(nt),4),at=d(u(X),2),st=u(at);rs(st),Oe(2),p(at),Oe(2),p(X);var kt=d(X,2),tt=d(u(kt),2),M=u(tt);rs(M),Oe(2),p(tt),Oe(2),p(kt);var G=d(kt,2),U=u(G);rs(U),Oe(2),p(G);var q=d(G,2),w=u(q);{var k=_t=>{var et=$m();Q("click",et,L),m(_t,et)};K(w,_t=>{a()!=="off"&&_t(k)})}var _=d(w,4),T=d(_,2),mt=u(T,!0);p(T),p(q),p(nt),Ae(nt,_t=>s(E,_t),()=>t(E)),p(R),W(()=>xt(mt,a()==="off"?"Start":"OK")),As(st,()=>t(g),_t=>s(g,_t)),As(M,()=>t(f),_t=>s(f,_t)),bi(U,()=>t(N),_t=>s(N,_t)),Q("click",_,j),Q("click",T,y),Q("click",R,Di(j)),m(D,R)};K(B,D=>{o()&&D(I)})}m(n,C),We(),l()}var Bm=S('<span class="note-count svelte-1nwpxc9" title="Note progress"> </span>'),Km=S('<div class="kiosk-note-body svelte-1nwpxc9"> </div>'),qm=S('<div role="status" aria-live="polite"><div class="kiosk-bar svelte-1nwpxc9"><span class="grip svelte-1nwpxc9" aria-hidden="true" title="Drag to move">⠿</span> <button type="button" class="ring-btn svelte-1nwpxc9"><svg class="ring svelte-1nwpxc9" viewBox="0 0 28 28" width="26" height="26" aria-hidden="true"><circle class="track svelte-1nwpxc9" cx="14" cy="14" fill="none" stroke-width="2.5"></circle><circle class="prog svelte-1nwpxc9" cx="14" cy="14" fill="none" stroke-width="2.5" stroke-linecap="round" transform="rotate(-90 14 14)"></circle></svg> <span class="glyph svelte-1nwpxc9" aria-hidden="true"> </span></button> <span class="meta svelte-1nwpxc9"><span class="tag svelte-1nwpxc9">KIOSK</span> <span class="phase svelte-1nwpxc9"> </span></span> <!> <span class="spacer svelte-1nwpxc9" aria-hidden="true"></span> <button type="button" class="icon-btn svelte-1nwpxc9" title="Kiosk settings" aria-label="Kiosk settings">⚙</button> <button type="button" class="icon-btn stop svelte-1nwpxc9" title="Stop kiosk" aria-label="Stop kiosk">×</button></div> <!></div>');function Um(n,e){Ge(e,!1);const o=()=>ft(Bs,"$kioskDwellFraction",y),r=()=>ft(ca,"$kioskStatus",y),a=()=>ft(Va,"$kioskPhaseLabel",y),i=()=>ft(Ni,"$kioskNoteItems",y),l=()=>ft(Pi,"$kioskNoteIndex",y),g=()=>ft(lr,"$kioskPaces",y),f=()=>ft(Ur,"$kioskNotesPos",y),N=()=>ft(Mi,"$kioskPanelPinned",y),[y,j]=Hn(),L=c(),z=c(),E=c(),C=c(),B=c(),I=c(),D=c(),R=c(),nt=c(),X=c(),at=c(),st=c(),kt=c(),tt=10,M=2*Math.PI*tt,G=12,U=16,q=440;let w=c(null),k=c(!1),_=0,T=0;function mt(lt){var O,Y,ot,Nt,Dt;if(!t(w)||lt.button!==0)return;const dt=lt.target;if((O=dt==null?void 0:dt.closest)!=null&&O.call(dt,"button")||!((Y=dt==null?void 0:dt.closest)!=null&&Y.call(dt,".kiosk-bar"))||(ot=dt==null?void 0:dt.closest)!=null&&ot.call(dt,".kiosk-note-body"))return;const $=t(w).getBoundingClientRect();s(k,!0),_=lt.clientX-$.left,T=lt.clientY-$.top;try{(Dt=(Nt=t(w)).setPointerCapture)==null||Dt.call(Nt,lt.pointerId)}catch{}lt.preventDefault()}function _t(lt){if(!t(k)||!t(w))return;const dt=t(w).offsetWidth||q,$=t(w).offsetHeight||48,O=Math.max(0,window.innerWidth-dt-8),Y=Math.max(0,window.innerHeight-$-8),ot=Math.min(O,Math.max(8,lt.clientX-_)),Nt=Math.min(Y,Math.max(8,lt.clientY-T));Ur.set({left:ot,top:Nt})}function et(lt){var dt,$;if(!(!t(k)||!t(w))){s(k,!1);try{($=(dt=t(w)).releasePointerCapture)==null||$.call(dt,lt.pointerId)}catch{}}}function gt(){pa.set(!0)}function F(){pa.set(!1)}x(()=>o(),()=>{s(L,Math.max(0,Math.min(1,o()||0)))}),x(()=>t(L),()=>{s(z,`${t(L)*M} ${M}`)}),x(()=>r(),()=>{s(E,r()==="paused")}),x(()=>(a(),t(E)),()=>{s(C,a()||(t(E)?"paused":"kiosk"))}),x(()=>i(),()=>{s(B,i())}),x(()=>l(),()=>{s(I,l())}),x(()=>t(B),()=>{s(D,t(B).length)}),x(()=>(g(),t(D)),()=>{s(R,g().useNotes&&t(D)>0)}),x(()=>(t(R),t(D),t(B),t(I)),()=>{s(nt,t(R)&&t(D)>0?t(B)[Math.min(t(I),t(D)-1)]??"":"")}),x(()=>(t(R),t(I),t(D)),()=>{s(X,t(R)?Ai(Math.min(t(I),Math.max(0,t(D)-1)),t(D)):"")}),x(()=>r(),()=>{s(at,r()!=="off")}),x(()=>f(),()=>{s(st,f())}),x(()=>t(st),()=>{s(kt,t(st)?`left:${t(st).left}px;top:${t(st).top}px;bottom:auto;right:auto;`:`left:${G}px;bottom:${U}px;top:auto;right:auto;`)}),Rn(),_n();var pt=fn(),vt=Gt(pt);{var ut=lt=>{var dt=qm();let $;var O=u(dt),Y=d(u(O),2),ot=u(Y),Nt=u(ot);H(Nt,"r",tt);var Dt=d(Nt);H(Dt,"r",tt),p(ot);var se=d(ot,2),Ht=u(se,!0);p(se),p(Y);var St=d(Y,2),Et=d(u(St),2),bt=u(Et,!0);p(Et),p(St);var yt=d(St,2);{var $t=de=>{var re=Bm(),me=u(re,!0);p(re),W(()=>xt(me,t(X))),m(de,re)};K(yt,de=>{t(X)&&de($t)})}var Qt=d(yt,4),Vt=d(Qt,2);p(O);var Ft=d(O,2);{var pe=de=>{var re=Km(),me=u(re,!0);p(re),W(()=>xt(me,t(nt))),m(de,re)};K(Ft,de=>{t(nt)&&de(pe)})}p(dt),Ae(dt,de=>s(w,de),()=>t(w)),W(()=>{$=Pt(dt,1,"kiosk-panel no-print gp-chrome svelte-1nwpxc9",null,$,{paused:t(E),dragging:t(k),pinned:N(),"has-note":!!t(nt)}),H(dt,"aria-label",t(E)?"Kiosk paused":t(nt)?`Kiosk running, note ${t(X)}: ${t(nt)}`:`Kiosk running (${t(C)})`),ne(dt,t(kt)),H(Y,"title",t(E)?"Resume kiosk (Alt+. U)":"Pause kiosk (Alt+. U)"),H(Y,"aria-label",t(E)?"Resume":"Pause"),H(Dt,"stroke-dasharray",t(z)),xt(Ht,t(E)?"▶":"❚❚"),xt(bt,t(C))}),Q("click",Y,hn(function(...de){var re;(re=Ci)==null||re.apply(this,de)})),Q("click",Qt,hn(()=>Ya())),Q("click",Vt,hn(function(...de){var re;(re=Ti)==null||re.apply(this,de)})),Q("pointerdown",dt,mt),Q("pointermove",dt,_t),Q("pointerup",dt,et),Q("pointercancel",dt,et),Q("mouseenter",dt,gt),Q("mouseleave",dt,F),m(lt,dt)};K(vt,lt=>{t(at)&&lt(ut)})}m(n,pt),We(),j()}function Gm(n,e){Ge(e,!1);const o=()=>ft(ca,"$kioskStatus",a),r=()=>ft(pa,"$kioskHoverFrozen",a),[a,i]=Hn(),l=c();let g=v(e,"pages",24,()=>[]),f=v(e,"currentSlide",8,""),N=v(e,"prefix",8,"./"),y=v(e,"wpm",8,150);const j=ga();let L=null,z=0,E=0,C=0,B="",I="",D="";function R(){return document.querySelector(".content")}function nt(){const G=R();if(!G)return!1;const U=ir(G);return U.length?xi(U)&&aa(U)<.999:!1}function X(){const G=Ao(g());if(!G.length)return null;const U=G.findIndex(q=>q.path===f());return U<0?N()+G[0].path:U<G.length-1?N()+G[U+1].path:N()+G[0].path}function at(){const G=X();if(!G)return;const U=g().find(w=>w.path===f()),q=(U==null?void 0:U.transition)??"slide";Eo(G,{viewTransitions:j,kind:q,direction:"forward"})}function st(G,U){z=performance.now(),E=G,C=0,B=U,Va.set(U),Bs.set(0)}function kt(){if(ve(ca)!=="running"||ve(pa))return;f()!==I&&(I=f(),B="",D="",z=0,E=0,C=0,Bs.set(0));const G=ve(lr),U=ve(qs),q=ve(Ni),w=ve(Pi),k=G.useNotes&&q.length>0&&w<q.length,_=ve(vp),T=nt(),mt=mp({animBusy:T,mediaBusy:_,hasNextStep:!!(U!=null&&U.hasNext),hasNoteItem:k});if(mt==="wait"){if(_&&!T){B!=="media"&&(z=performance.now(),E=0,C=0,B="media",Va.set("video")),Bs.set(ve(gp));return}B!=="wait"&&st(0,"wait"),Bs.set(0);return}if(mt==="reveal"){const gt=G.stepMs;(B!=="reveal"||E!==gt)&&st(gt,"reveal");const F=performance.now()-z;if(Bs.set(za(F,E)),F<E)return;const pt=ve(qs);pt!=null&&pt.hasNext&&pt.next(),st(G.stepMs,"reveal");return}if(mt==="note"){const gt=q[w]??"",F=bp(gt,G.stepMs,y()),pt=`${f()}:${w}:${gt.slice(0,40)}`,vt=`note ${Ai(w,q.length)}`;(B!==vt||D!==pt||E!==F)&&(D=pt,st(F,vt));const ut=performance.now()-z;if(Bs.set(za(ut,E)),ut<E)return;if(yp()){D="";return}st(G.pageMs,"page"),at();return}if(B==="media"){st(0,"page"),at();return}const _t=G.pageMs;(B!=="page"||E!==_t)&&st(_t,"page");const et=performance.now()-z;Bs.set(za(et,E)),!(et<E)&&(st(_t,"page"),at())}function tt(){L!=null&&(clearInterval(L),L=null)}function M(G){G==="running"?L==null&&(C>0&&E>0?(z=performance.now()-C,C=0):z||(z=performance.now()),L=setInterval(kt,100),kt()):G==="paused"?(L!=null&&z&&(C=Math.max(0,performance.now()-z)),tt()):(tt(),z=0,E=0,C=0,B="",I="",D="")}is(tt),x(()=>(o(),r()),()=>{s(l,o()==="off"?"off":o()==="paused"||r()?"paused":"running")}),x(()=>t(l),()=>{M(t(l))}),x(()=>(o(),Z(f())),()=>{o()==="running"&&f()&&f()}),Rn(),_n(),We(),i()}function Wm(n,e=()=>Date.now()){let o,r=!1,a=!1,i=0,l=0,g=0,f,N=0,y=()=>{};function j(){o!==void 0&&clearTimeout(o),o=void 0}function L(){n(r?{totalMs:i,leftMs:l,running:a,at:g,seq:N}:null)}function z(){j();const C=r;r=!1,a=!1,C&&L()}function E(){const C=y;z(),C()}return{set(C){y=C.fire;const B=Number.isFinite(C.waitMs)&&C.waitMs>0?C.waitMs:0;if(!C.armed||B===0){z();return}const I=!r||C.key!==f||B!==i;I&&(j(),r=!0,a=!1,f=C.key,i=l=B,N++);const D=C.frozen===!0;D&&a?(j(),l=Math.max(0,l-(e()-g)),g=e(),a=!1,L()):!D&&!a?(g=e(),a=!0,o=setTimeout(E,l),L()):I&&(g=e(),L())},stop:z}}function jm(n,e){return n?Math.max(0,n.running?n.leftMs-(e-n.at):n.leftMs):0}const fa=Ko("geekpresent:auto:hold",!1,{codec:qo(),sync:!1}),Io=$e(!1),bo=$e(!1),bl=$e(null);function yl(){ve(Io)?(Io.set(!1),fa.set(!1)):fa.update(n=>!n)}function Vm(n){const e=wp(n.searchParams);e!==null&&fa.set(e==="off")}const ui=2e3,sr=6e3;function Ym(n,e,o=sr){if(n==null||!Number.isFinite(n)||n<=0||!Number.isFinite(e))return!1;const r=Number.isFinite(o)&&o>0?o:sr;return e-n<r}const Qm=$e(new Map);function Xm(n,e,o,r,a){const i=Math.max(0,$s(e)),l=Math.max(0,$s(r)),g=Math.max(0,$s(a)),f=$s(n.x),N=$s(n.y),y=Math.max(0,$s(n.width)),j=Math.max(0,$s(n.height));let L=f-i,z=N-i,E=f+y+i,C=N+j+i;L=na(L,0,l),z=na(z,0,g),E=na(E,L,l),C=na(C,z,g);const B=E-L,I=C-z,D=Math.min(Math.max(0,$s(o)),B/2,I/2);return{x:L,y:z,width:B,height:I,radius:D}}function na(n,e,o){return o<e||n<e?e:n>o?o:n}var Jm=ls('<defs class="svelte-re0eoh"><mask class="svelte-re0eoh"><rect x="0" y="0" fill="white" class="svelte-re0eoh"></rect><rect fill="black" class="svelte-re0eoh"></rect></mask></defs><rect class="spotlight-scrim svelte-re0eoh" x="0" y="0"></rect>',1),Zm=ls('<svg aria-hidden="true"><!><rect class="spotlight-ring svelte-re0eoh"></rect></svg>');function tg(n,e){Ge(e,!0);const o=()=>ft(Il,"$highlightTarget",a),r=()=>ft(Qm,"$blockAnchors",a),[a,i]=Hn();let l=v(e,"pad",3,14),g=v(e,"radius",3,16),f=v(e,"dim",3,.3),N=v(e,"pulse",3,!0),y=v(e,"canvasWidth",3,1920),j=v(e,"canvasHeight",3,1080);const L=Le(()=>o()?r().get(o()):void 0),z=Le(()=>t(L)?Xm(t(L),l(),g(),y(),j()):null),E=Le(()=>`gp-spotlight-hole-${C(o()??"")}`);function C(nt){return nt.replace(/[^a-zA-Z0-9_-]/g,"-")||"x"}const B=Le(()=>Math.min(1,Math.max(0,f())));var I=fn(),D=Gt(I);{var R=nt=>{var X=Zm();let at;var st=u(X);{var kt=M=>{var G=Jm(),U=Gt(G),q=u(U),w=u(q),k=d(w);p(q),p(U);var _=d(U);W(()=>{H(q,"id",t(E)),H(w,"width",y()),H(w,"height",j()),H(k,"x",t(z).x),H(k,"y",t(z).y),H(k,"width",t(z).width),H(k,"height",t(z).height),H(k,"rx",t(z).radius),H(k,"ry",t(z).radius),H(_,"width",y()),H(_,"height",j()),H(_,"mask",`url(#${t(E)??""})`),ne(_,`opacity:${t(B)??""};`)}),m(M,G)};K(st,M=>{t(B)>0&&M(kt)})}var tt=d(st);p(X),W(()=>{at=Pt(X,0,"spotlight-surface svelte-re0eoh",null,at,{pulse:N()}),H(X,"viewBox",`0 0 ${y()??""} ${j()??""}`),ne(X,`width:${y()??""}px; height:${j()??""}px; pointer-events:none;`),H(tt,"x",t(z).x),H(tt,"y",t(z).y),H(tt,"width",t(z).width),H(tt,"height",t(z).height),H(tt,"rx",t(z).radius),H(tt,"ry",t(z).radius)}),m(nt,X)};K(D,nt=>{t(z)&&nt(R)})}m(n,I),We(),i()}const eg=12;function ng(n,e,o=eg){if(typeof e!="number"||!Number.isFinite(e))return{kind:"none"};const r=Math.floor(e);if(r<1)return{kind:"none"};const a=typeof n=="number"&&Number.isFinite(n)?Math.floor(n):0,i=Math.max(0,Math.min(r,a)),l=i>=r;if(r>o)return{kind:"bar",fraction:i/r,index:i,total:r,spent:l};const g=[];for(let f=0;f<r;f++)g.push(f<i-1?"done":f===i-1?"current":"todo");return{kind:"dots",dots:g,index:i,total:r,spent:l}}const sg=1e3,wl="SPACE for next step",kl="SPACE for next slide";function og(n,e){return n.kind==="none"||e.busy||!e.settled?"none":n.spent?e.hasNextSlide?"spent":"none":"next"}function hi(n){return n.kind==="none"?"":`Step ${n.index} of ${n.total}`}const ag=["top","bottom","left","right","top-left","top-right","bottom-left","bottom-right"];function rg(n){const e=ag.includes(n)?n:"bottom",o=e.includes("left")?"start":e.includes("right")?"end":"center",r=e.startsWith("top")?"start":e.startsWith("bottom")?"end":"center";return{position:e,x:o,y:r,vertical:e==="left"||e==="right"}}function fi(n,e,o,r="var(--stepdots-inset, 36px)"){const a=(l,g)=>l==="start"?r:l==="end"?`calc(${g}px - ${r})`:`${g/2}px`,i=l=>l==="start"?"0":l==="end"?"-100%":"-50%";return`left: ${a(n.x,e)}; top: ${a(n.y,o)}; transform: translate(${i(n.x)}, ${i(n.y)});`}var ig=S("<span></span>"),lg=S('<span><span class="fill svelte-2wn297"></span></span>'),cg=S("<div><!></div>"),pg=S('<span class="count svelte-2wn297" aria-hidden="true"><span class="sweep svelte-2wn297"></span><span class="num svelte-2wn297"> </span></span>'),dg=S('<span class="count held svelte-2wn297" aria-hidden="true"><span class="bars svelte-2wn297"></span></span>'),ug=S('<button type="button"> <!></button>'),hg=S('<span class="cue-tip svelte-2wn297" aria-hidden="true"> </span>'),fg=S('<div role="progressbar" aria-valuemin="0"><!> <!></div>');function vg(n,e){Ge(e,!1);const o=()=>ft(qs,"$activeSteps",a),r=()=>ft(bl,"$stepCountdown",a),[a,i]=Hn(),l=c(),g=c(),f=c(),N=c(),y=c(),j=c(),L=c(),z=c();let E=v(e,"canvasWidth",8,1920),C=v(e,"canvasHeight",8,1080),B=v(e,"position",8,"bottom"),I=v(e,"cue",8,!1),D=v(e,"cueDelayMs",8,sg),R=v(e,"cueNext",8,wl),nt=v(e,"cueSpent",8,kl),X=v(e,"auto",8,"manual"),at=v(e,"autoHold",8,kp),st=v(e,"autoResume",8,xp),kt=v(e,"hasNextSlide",8,!0),tt=v(e,"style",8,""),M=v(e,"id",8,""),G=v(e,"class",8,""),U=c(!1),q;function w(F,pt,vt,ut){s(U,!1),clearTimeout(q),F&&pt!=="none"&&!ut&&(q=setTimeout(()=>s(U,!0),D()))}is(()=>clearTimeout(q));function k(F){var pt;yl(),(pt=F.currentTarget)==null||pt.blur()}let _=c(Date.now()),T;function mt(F){clearInterval(T),T=void 0,s(_,Date.now()),F&&(T=setInterval(()=>s(_,Date.now()),200))}is(()=>{clearInterval(T),bo.set(!1)}),x(()=>o(),()=>{var F,pt;s(l,ng((F=o())==null?void 0:F.index,(pt=o())==null?void 0:pt.total))}),x(()=>Z(B()),()=>{s(g,rg(B()))}),x(()=>o(),()=>{var F;s(f,!!((F=o())!=null&&F.busy))}),x(()=>(Z(I()),t(l),t(f)),()=>{w(I(),t(l).kind,t(l).kind==="none"?0:t(l).index,t(f))}),x(()=>(Z(I()),t(l),t(f),t(U),Z(kt())),()=>{s(N,I()?og(t(l),{busy:t(f),settled:t(U),hasNextSlide:kt()}):"none")}),x(()=>(t(N),Z(X())),()=>{s(y,t(N)==="next"&&(X()==="normal"||X()==="pause"))}),x(()=>(t(y),Z(X()),r()),()=>{s(j,t(y)&&X()==="normal"&&r()!==null)}),x(()=>(t(y),bo),()=>{t(y)||bo.set(!1)}),x(()=>(t(j),r()),()=>{var F;mt(t(j)&&!!((F=r())!=null&&F.running))}),x(()=>(r(),t(_)),()=>{s(L,_p(jm(r(),t(_))))}),x(()=>r(),()=>{s(z,r()?`animation-duration:${r().totalMs}ms; animation-delay:${-(r().totalMs-r().leftMs)}ms; animation-play-state:${r().running?"running":"paused"};`:"")}),Rn(),_n();var _t=fn(),et=Gt(_t);{var gt=F=>{var pt=fg();let vt;var ut=u(pt);Gr(ut,()=>(t(l),rt(()=>t(l).index)),O=>{var Y=cg();let ot;var Nt=u(Y);{var Dt=Ht=>{var St=fn(),Et=Gt(St);In(Et,1,()=>(t(l),rt(()=>t(l).dots)),ys,(bt,yt,$t)=>{var Qt=ig();let Vt;W(()=>Vt=Pt(Qt,1,`dot ${t(yt)??""}`,"svelte-2wn297",Vt,{next:t(N)==="next"&&$t===t(l).index})),m(bt,Qt)}),m(Ht,St)},se=Ht=>{var St=lg();let Et;var bt=u(St);p(St),W(yt=>{Et=Pt(St,1,"bar svelte-2wn297",null,Et,{next:t(N)==="next"}),ne(bt,`${t(g),rt(()=>t(g).vertical?"height":"width")??""}: ${yt??""}%`)},[()=>(t(l),rt(()=>(t(l).fraction*100).toFixed(3)))]),m(Ht,St)};K(Nt,Ht=>{t(l),rt(()=>t(l).kind==="dots")?Ht(Dt):Ht(se,-1)})}p(Y),W(()=>ot=Pt(Y,1,"row svelte-2wn297",null,ot,{spent:t(l).spent})),m(O,Y)});var lt=d(ut,2);{var dt=O=>{var Y=ug();let ot;var Nt=u(Y),Dt=d(Nt);{var se=St=>{var Et=fn(),bt=Gt(Et);Gr(bt,()=>(r(),rt(()=>{var yt;return(yt=r())==null?void 0:yt.seq})),yt=>{var $t=pg(),Qt=u($t),Vt=d(Qt),Ft=u(Vt,!0);p(Vt),p($t),W(()=>{ne(Qt,t(z)),xt(Ft,t(L))}),m(yt,$t)}),m(St,Et)},Ht=St=>{var Et=dg();m(St,Et)};K(Dt,St=>{t(j)?St(se):St(Ht,-1)})}p(Y),W(()=>{ot=Pt(Y,1,"cue-tip toggle svelte-2wn297",null,ot,{held:X()==="pause"}),H(Y,"aria-pressed",X()==="pause"),H(Y,"aria-label",`${R()??""}. ${(X()==="pause"?st():at())??""}`),H(Y,"title",X()==="pause"?st():at()),xt(Nt,`${R()??""} `)}),Q("mousedown",Y,cr(function(St){go.call(this,e,St)})),Q("click",Y,k),Q("mouseenter",Y,()=>bo.set(!0)),Q("mouseleave",Y,()=>bo.set(!1)),m(O,Y)},$=O=>{var Y=hg(),ot=u(Y,!0);p(Y),W(()=>xt(ot,t(N)==="next"?R():nt())),m(O,Y)};K(lt,O=>{t(y)?O(dt):t(N)!=="none"&&O($,1)})}p(pt),W((O,Y)=>{vt=Pt(pt,1,`step-dots no-print ${G()??""}`,"svelte-2wn297",vt,{vertical:t(g).vertical,cueing:t(N)!=="none",toggling:t(y)}),H(pt,"data-position",(t(g),rt(()=>t(g).position))),H(pt,"id",M()||void 0),H(pt,"aria-valuemax",(t(l),rt(()=>t(l).total))),H(pt,"aria-valuenow",(t(l),rt(()=>t(l).index))),H(pt,"aria-label",O),ne(pt,`${Y??""} ${tt()??""}`)},[()=>(Z(hi),t(l),rt(()=>hi(t(l)))),()=>(Z(fi),t(g),Z(E()),Z(C()),rt(()=>fi(t(g),E(),C())))]),m(F,pt)};K(et,F=>{t(l),rt(()=>t(l).kind!=="none")&&F(gt)})}m(n,_t),We(),i()}var mg=S('<link rel="icon"/>'),gg=S("<!> <!> <!> <!> <!> <!> <!>",1),bg=S('<button type="button" class="annot-tool" title="Kiosk — auto-advance this deck (step, then page, then loop)"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6"></circle><path d="M6.5 5.5v5l4.5-2.5z" fill="currentColor" stroke="none"></path></svg></span> <span class="tool-label"><span class="tool-mn">K</span>IOSK</span></button>'),yg=S('<button type="button" class="annot-tool" aria-keyshortcuts="b"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="2" width="13" height="12" rx="1.2"></rect><path d="M1.5 5h13M1.5 11h13"></path></svg></span> <span class="tool-label"> <span class="tool-mn">B</span>ARS</span></button>'),wg=S('<button type="button" class="annot-tool" aria-keyshortcuts="i"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M3 2l3.3 11 1.8-4.6L13 6.6z"></path></svg></span> <span class="tool-label"> <span class="tool-mn">I</span>NTER</span></button>'),kg=S('<button type="button" class="annot-anchor" title="PRESENT — open speaker console"><span class="tool-mn">P</span>RESENT</button>'),xg=S('<span class="save-flash svelte-1kqquj1"> </span>'),_g=S('<span class="save-tip svelte-1kqquj1" role="status"> </span>'),Sg=S('<span class="save-pop svelte-1kqquj1"><!> <!></span>'),Eg=S('<span><button type="button" class="annot-act save-act" aria-label="Save layout to source" title="SAVE — write the moved blocks back to the source file">SAVE</button> <!></span>'),Tg=S('<span class="annot-bar-sep" aria-hidden="true"></span> <button type="button">AD<span class="tool-mn">J</span>UST</button> <!>',1),Ag=S('<div class="print-sub" role="menu" aria-label="Print options"><button type="button" role="menuitem"><span class="print-sub-label">Current slide</span> <kbd class="print-sub-kbd">c</kbd></button> <button type="button" role="menuitem"><span class="print-sub-label">Current + notes</span> <kbd class="print-sub-kbd">C</kbd></button> <div class="print-menu-sep" role="separator"></div> <button type="button" role="menuitem"><span class="print-sub-label">Whole deck</span> <kbd class="print-sub-kbd">w</kbd></button> <button type="button" role="menuitem"><span class="print-sub-label">Whole + notes</span> <kbd class="print-sub-kbd">W</kbd></button> <div class="print-menu-sep" role="separator"></div> <button type="button" role="menuitem"><span class="print-sub-label">Thumbnail grid</span> <kbd class="print-sub-kbd">t</kbd></button> <button type="button" role="menuitem"><span class="print-sub-label">Notes grid</span> <kbd class="print-sub-kbd">T</kbd></button></div>'),Ng=S('<div role="presentation"><button type="button" class="annot-tool" aria-haspopup="menu" title="Print current slide or whole deck (hover for options)"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 6V2h8v4"></path><path d="M4 11H2.5A1.5 1.5 0 0 1 1 9.5v-2A1.5 1.5 0 0 1 2.5 6h11A1.5 1.5 0 0 1 15 7.5v2A1.5 1.5 0 0 1 13.5 11H12"></path><rect x="4" y="11" width="8" height="4" rx="0.5"></rect></svg></span> <span class="tool-label">P<span class="tool-mn">R</span>INT</span> <span class="tool-trail" aria-hidden="true">▸</span></button> <!></div>'),Pg=S('<span class="tool-mn">C</span>APTURE',1),Mg=S('<span class="capture-tip svelte-1kqquj1" role="status"> </span>'),Cg=S('<button type="button" class="annot-tool" title="Download this slide as a PNG at canvas resolution"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2.5 5.5h2l1-1.5h5l1 1.5H13.5A1.5 1.5 0 0 1 15 7v5.5A1.5 1.5 0 0 1 13.5 14h-11A1.5 1.5 0 0 1 1 12.5V7A1.5 1.5 0 0 1 2.5 5.5z"></path><circle cx="8" cy="9.5" r="2.2"></circle></svg></span> <span class="tool-label"><!></span></button> <!>',1),Dg=S("<span><!></span>"),Rg=S('<button type="button" class="annot-tool" title="All slides as a grid (O)" aria-keyshortcuts="o"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="currentColor"><rect x="1.5" y="1.5" width="5.5" height="5.5" rx="0.8"></rect><rect x="9" y="1.5" width="5.5" height="5.5" rx="0.8"></rect><rect x="1.5" y="9" width="5.5" height="5.5" rx="0.8"></rect><rect x="9" y="9" width="5.5" height="5.5" rx="0.8"></rect></svg></span> <span class="tool-label"><span class="tool-mn">O</span>VERVIEW</span></button>'),zg=S(`<button type="button" class="annot-tool" title="View this slide's +page.svelte source"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 3.5 2 8l3.5 4.5"></path><path d="M10.5 3.5 14 8l-3.5 4.5"></path></svg></span> <span class="tool-label"><span class="tool-mn">S</span>OURCE</span></button>`),Fg=S('<button type="button" class="annot-tool" title="Edit source in a separate window (unscaled)"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 2.5 13.5 4.5 5.5 12.5H3.5v-2z"></path><path d="M10 4l2 2"></path></svg></span> <span class="tool-label"><span class="tool-mn">E</span>DIT</span> <span class="tool-trail tool-ext" aria-hidden="true" title="Opens in a new window"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5H3.5v9h9v-3"></path><path d="M9.5 3.5h3v3"></path><path d="M12.5 3.5 7 9"></path></svg></span></button>'),vi=S("<!> <!>",1),Lg=S("<div><!> <!> <!></div>"),Og=S("<!> <!> <!> <!>",1),$g=S('<div class="replay-shield svelte-1kqquj1" aria-hidden="true"></div>'),Ig=S("<!>   <div><div><div><!></div></div></div> <!> <!> <!> <!> <!>",1);function _b(n,e){Ge(e,!1);const o=()=>ft(ha,"$deckSourceFallback",M),r=()=>ft(so,"$displayMode",M),a=()=>ft(la,"$displayFactor",M),i=()=>ft(wi,"$recordingLook",M),l=()=>ft(rr,"$page",M),g=()=>ft(js,"$chromeArmed",M),f=()=>ft(_a,"$chromeBare",M),N=()=>ft(Ap,"$kioskActive",M),y=()=>ft(no,"$replaying",M),j=()=>ft(sa,"$consoleLive",M),L=()=>ft(qs,"$activeSteps",M),z=()=>ft(al,"$canAdjust",M),E=()=>ft(ra,"$adjustMode",M),C=()=>ft(fa,"$stepHold",M),B=()=>ft(Io,"$stepBackHold",M),I=()=>ft(bo,"$stepHoverFrozen",M),D=()=>ft(Vs,"$moreMenuOpen",M),R=()=>ft(Fp,"$canKiosk",M),nt=()=>ft(dl,"$pageSourceCanView",M),X=()=>ft(ul,"$pageSourceCanEdit",M),at=()=>ft(ba,"$canAnnotate",M),st=()=>ft(lo,"$canSave",M),kt=()=>ft(mv,"$pageSourceHasOwner",M),tt=()=>ft(br,"$livePointer",M),[M,G]=Hn(),U=c(),q=c(),w=c(),k=c(),_=c(),T=c(),mt=c(),_t=c(),et=c(),gt=c(),F=c(),pt=c(),vt=c(),ut=c(),lt=c(),dt=c(),$=c(),O=c(),Y=c(),ot=c(),Nt=c(),Dt=c(),se=c(),Ht=c(),St=c(),Et=c(),bt=c(),yt=c(),$t=c(),Qt=c(),Vt=c(),Ft=c(),pe=c(),de=c(),re=c(),me=c(),ke=c();let en=c(!1),vn=c(!1),Rt=v(e,"pages",24,()=>[]),Ye=v(e,"title",8,void 0),Ie=v(e,"description",8,ql),Sn=v(e,"image",8,void 0),cs=v(e,"imageAlt",8,void 0),ge=v(e,"width",8,1920),xe=v(e,"height",8,1080),En=v(e,"baseFontSize",8,"1.5em"),Pn=v(e,"deckClass",8,""),mn=v(e,"fill",8,!1),Qe=v(e,"contentBackground",8,void 0),ps=v(e,"contentFont",8,void 0),Gn=v(e,"article",8,!1),Ns=v(e,"articleText",8,"View as article"),Zn=v(e,"articleHref",8,"../text.html"),Ps=v(e,"fadeChrome",8,!1),Wn=v(e,"controlBar",8,!0),gn=v(e,"toolBar",8,!0),A=v(e,"hideChrome",8,!1),it=v(e,"preloadNeighbours",8,!0),zt=v(e,"adjust",8,!1),jt=v(e,"annotate",8,!1),ue=v(e,"inkStaleAfter",8,24),Xe=v(e,"inkColors",24,()=>[null,"#E5484D","#3FA9F5","#4BD07A","#FFFFFF"]),Je=v(e,"levelHighlight",8,!0),ln=v(e,"freehand",24,()=>({})),ts=v(e,"capture",8,!1),Ls=v(e,"captureScale",8,1),zn=v(e,"kiosk",8,!1),P=v(e,"kioskStepMs",8,Ei),J=v(e,"kioskPageMs",8,Si),ct=v(e,"kioskWpm",8,Tp),qt=v(e,"onboardHint",8,!0),Zt=v(e,"stepDots",8,!0),he=v(e,"stepDotsAt",8,"bottom"),He=v(e,"stepCue",8,!0),Me=v(e,"stepCueNext",8,wl),je=v(e,"stepCueSpent",8,kl),te=v(e,"stepTimeoutMs",8,void 0),Bt=v(e,"transitionReverse",8,null);dc(Bt());let Xt=v(e,"onboardDelayMs",8,cl),oe=v(e,"pointer",8,!1),Ce=v(e,"pointerShape",8,"arrow"),Be=v(e,"pointerSize",8,mr),Ut=c(),Ct=c(),Jt=c(),Ne=c(r()),be=Ka(a()),ee=c(!1),ae=c(!document.prerendering),bn=c(!1),Tt=c(!1),At=c({left:0,top:0,width:1,height:1});const Fe=h=>Math.max(0,Math.min(1,h));function ye(){xs()}let Mt=c(!1);const nn=ga();let ie=null;const Tn=qs.subscribe(h=>{if(!h){ie=null;return}const ht=(ie==null?void 0:ie.owner)===h.owner?Sp(ie==null?void 0:ie.index,h.index):!1;ie={owner:h.owner,index:h.index},ht!==void 0&&ht!==ve(Io)&&Io.set(ht)});is(Tn);const Ze=Wm(h=>bl.set(h));is(()=>Ze.stop());let cn=c("CAPTURE"),sn=c(""),An=c(!1);async function jn(){if(!(t(An)||!t(Ct))){s(An,!0),s(cn,"…"),s(sn,"");try{const{blob:h,blockers:V}=await Fm(t(Ct),ge(),xe(),Ls());V.length>0?(s(sn,op(V)),s(cn,"NOT ALLOWED")):h?(Om(h,ap(l().url.pathname)),s(cn,"SAVED")):(s(sn,"The browser refused to draw this slide"),s(cn,"FAILED"))}catch{s(sn,"The browser refused to draw this slide"),s(cn,"FAILED")}finally{s(An,!1),setTimeout(()=>{s(cn,"CAPTURE"),s(sn,"")},2600)}}}let we=c(!1);Vs.subscribe(h=>{h||s(we,!1)});async function Pe(h){s(we,!1),s(Mt,h),await So(),window.print()}function Ke(h){s(we,!1),window.location.assign(`${xo}/_handout/${t(Vt)}.html${h}`)}function ws(h){if(!t(we)||h.ctrlKey||h.metaKey||h.altKey)return!1;if(h.key==="Escape")return h.preventDefault(),s(we,!1),!0;const ht={c:()=>Pe(!1),C:()=>Pe(!0),w:()=>Ke(""),W:()=>Ke("?notes"),t:()=>Ke("?grid"),T:()=>Ke("?grid&notes")}[h.key];return ht?(h.preventDefault(),ht(),os(),!0):!1}let qe=c();function Vn(){var ht;const h=(ht=t(qe))==null?void 0:ht.querySelector(".annot-tools");return h?[...h.querySelectorAll(":scope > button, :scope > .save-btn > button, :scope > .mode button, :scope > .annot-menu > .annot-hamburger")].filter(Ot=>Ot instanceof HTMLElement&&!Ot.disabled):[]}function es(){var V;const h=(V=t(qe))==null?void 0:V.querySelector(".annot-drop");return h?[...h.querySelectorAll("button.annot-tool")].filter(ht=>ht instanceof HTMLElement&&!ht.disabled):[]}function ds(){var V;const h=(V=t(qe))==null?void 0:V.querySelector(".print-sub");return h?[...h.querySelectorAll("button")].filter(ht=>!ht.disabled):[]}function Lt(h){var V;h&&(h.focus(),(V=h.scrollIntoView)==null||V.call(h,{block:"nearest"}))}function Kt(h){var Te,Cn;const V=gv(h);if(!V||io(h.target))return!1;const ht=(Te=t(qe))==null?void 0:Te.querySelector(".annot-tools");if(!ht||ht.querySelector(".mode.expanded"))return!1;const Ot=Vn(),fe=es(),Ee=ds(),It=document.activeElement,Re=ht.querySelector(".annot-hamburger"),_e=ht.querySelector(".annot-drop"),Se=ht.querySelector(".print-sub"),hs=ht.querySelector(".print-flyout > .annot-tool"),ce=bv({armed:g(),moreOpen:D(),printOpen:t(we),focusInPrint:!!(Se&&It&&Se.contains(It)),focusInMoreDrop:!!(_e&&It&&_e.contains(It)),focusOnHamburger:!!(Re&&It&&(It===Re||Re.contains(It))),focusOnBar:!!(It&&ht.contains(It)&&!(_e&&_e.contains(It)))});if(ce==="none")return!1;if(ce==="bar"){if(V==="down"&&Re&&It&&(It===Re||Re.contains(It)))return h.preventDefault(),Wr(),$n(),queueMicrotask(()=>Lt(es()[0]??Re)),!0;if(V!=="left"&&V!=="right")return!1;const dn=vo(Ot,It),un=mo("bar",V,dn,Ot.length);return un==null||!Ot.length?!1:(h.preventDefault(),Lt(Ot[un]),$n(),!0)}if(ce==="more"){const dn=!!(Re&&It&&(It===Re||Re.contains(It))),un=!!(_e&&It&&_e.contains(It));if((V==="left"||V==="right")&&!dn&&!un){const po=vo(Ot,It),ze=mo("bar",V,po,Ot.length);return ze==null||!Ot.length?!1:(h.preventDefault(),Lt(Ot[ze]),$n(),!0)}if(V==="right"&&It&&((Cn=It.closest)!=null&&Cn.call(It,".print-flyout")))return h.preventDefault(),s(we,!0),$n(),queueMicrotask(()=>Lt(ds()[0]??hs)),!0;if(V==="left"){if(un)return h.preventDefault(),Lt(Re),$n(),!0;if(dn){const po=vo(Ot,Re),ze=mo("bar","left",po,Ot.length);return ze==null?!1:(h.preventDefault(),Lt(Ot[ze]),$n(),!0)}}if(V==="right"&&dn){const po=vo(Ot,Re),ze=mo("bar","right",po,Ot.length);return ze==null?!1:(h.preventDefault(),Lt(Ot[ze]),$n(),!0)}let qn=vo(fe,It);dn&&(qn=-1);const Qo=mo("more",V,qn,fe.length);return Qo==null?!1:(h.preventDefault(),Qo<0?Lt(Re):Lt(fe[Qo]),$n(),!0)}if(ce==="print"){const dn=vo(Ee,It),un=mo("print",V,dn,Ee.length);return un==null?!1:(h.preventDefault(),un<0?(s(we,!1),Lt(hs)):Lt(Ee[un]),$n(),!0)}return!1}function le(h){var fe;if(Rh(h,z()&&E())){h.preventDefault(),us();return}if(ws(h)||Kt(h))return;const V=zh(h,D(),g());if(V!=="ignore"){switch(h.preventDefault(),D()||Wr(),V){case"overview":Ts.set(!0),os();break;case"kiosk":N()?Mi.update(Ee=>!Ee):R()&&Ya(),os();break;case"bars":os(),Zo();return;case"pointer":ta(),os();break;case"capture":t(Qt)&&jn(),os();break;case"print":s(we,!0),$n();break;case"source":nt()&&si(),os();break;case"edit":X()&&Oa(),os();break}$n();return}function ht(){var Ee,It,Re;if(os(),s(we,!1),document.activeElement instanceof HTMLElement){const _e=document.activeElement;((Ee=_e.closest)!=null&&Ee.call(_e,".overlay")||(It=_e.closest)!=null&&It.call(_e,".annot-tools")||(Re=_e.closest)!=null&&Re.call(_e,".ctrl-bar"))&&_e.blur()}Hi()}const Ot=Fh(h,g());if(Ot!=="ignore")switch(h.preventDefault(),Ot){case"arm":wa(),queueMicrotask(()=>Lt(Vn()[0]));return;case"disarm":ht();return;case"annotate":at()&&ko.update(Ee=>!Ee),ht();return;case"adjust":z()&&ra.update(Ee=>!Ee),ht();return;case"display":yu();return;case"present":Yn(),$n();return;case"more":{const Ee=Bi(),It=(fe=t(qe))==null?void 0:fe.querySelector(".annot-hamburger");Ee?It==null||It.focus():It==null||It.blur(),$n();return}case"toc":bu();return;case"kiosk-pause":N()&&Ci(),$n();return;case"step-hold":(t(Et)==="normal"||t(Et)==="pause")&&yl(),$n();return}}let De=c("SAVE"),on=c(!1),yn=c(0),Bn=c([]),Kn;const Ms={"not-found":"The tag isn't in the source in its literal form (geometry written as expressions, or a reformatted tag), so there is nothing to rewrite — Copy it and paste by hand.",ambiguous:"A tag whose name AND geometry match another (a code sample of itself, say) is ambiguous, so it is never guessed at — Copy that one by hand."};function ks(h,V){s(De,h),clearTimeout(Kn),Kn=setTimeout(()=>{s(De,"SAVE"),s(on,!1),s(yn,0),s(Bn,[])},V)}async function us(){if(!st()){s(on,!0),ks("NOT ALLOWED",2600);return}const h=await qv();h.ok?h.patched===0&&h.unmatched.length===0?ks("NONE",1600):h.unmatched.length?(s(on,!0),s(yn,h.unmatched.length),s(Bn,[...new Set(h.unmatched.map(V=>V.reason))]),ks(`${h.patched} OF ${h.patched+h.unmatched.length}`,2600),console.warn("[adjust save] not written — Copy these by hand:",h.unmatched)):(ks("SAVED",1600),setTimeout(()=>location.reload(),550)):(ks("ERROR",1600),console.error("[adjust save] failed:",h.error))}function Yn(){cc(window.location.href,Ua(window.location.pathname))}function xs(){if(!t(Ut)||!t(Ct)||t(Ne)!=="SCALED"||t(_t)){s(Tt,!1);return}const h=t(Ut).clientWidth,V=t(Ut).clientHeight,ht=t(Ct).offsetWidth,Ot=t(Ct).offsetHeight;s(Tt,ht>h+1||Ot>V+1),t(Tt)&&s(At,{left:Fe(t(Ut).scrollLeft/ht),top:Fe(t(Ut).scrollTop/Ot),width:Fe(h/ht),height:Fe(V/Ot)})}function Ys(){!t(Ut)||!t(Ct)||(Ve(Ut,t(Ut).scrollLeft=Math.max(0,(t(Ct).offsetWidth-t(Ut).clientWidth)/2)),Ve(Ut,t(Ut).scrollTop=Math.max(0,(t(Ct).offsetHeight-t(Ut).clientHeight)/2)))}function Qs(h=!1){if(!t(Ct)||t(et)||t(gt))return;if(t(Ne)==="SCALED"){Ve(Ct,t(Ct).style.width=`${Math.round(ge()*be)}px`),Ve(Ct,t(Ct).style.height=`${Math.round(xe()*be)}px`),Ve(Jt,t(Jt).style.transform=`scale(${be})`),Ve(Jt,t(Jt).style.transformOrigin="top left"),t(Jt).style.setProperty("--view-scale",String(be)),h&&Ys(),ye();return}window.innerWidth/window.innerHeight>t(q)?(Ve(Ct,t(Ct).style.height="calc(100vh - 10px)"),Ve(Ct,t(Ct).style.width=`${Math.round(t(Ct).clientHeight*t(q))}px`)):(Ve(Ct,t(Ct).style.width="calc(100vw - 10px)"),Ve(Ct,t(Ct).style.height=`${Math.round(t(Ct).clientWidth/t(q))}px`));const ht=mn()?ge():ge()+50,Ot=xe(),fe=Math.min(t(Ct).clientWidth/ht,t(Ct).clientHeight/Ot);Ve(Jt,t(Jt).style.transform=`scale(${fe})`),Ve(Jt,t(Jt).style.transformOrigin="center center"),t(Jt).style.setProperty("--view-scale",String(fe)),ye()}function Cs(h){document.body.classList.add("rendering"),Qs(h),document.body.classList.remove("rendering")}function No(h){const V=document.querySelector(".content");if(!V)return;const ht=ir(V);ht.length&&Vc(ht,h)}function Ds(h){var V;switch(h.kind){case"goto":{const ht=Bc(h.href,t(ut));if(ht===l().url.pathname.replace(/\/+$/,"")+l().url.search){Ra(),window.location.reload();return}const Ot=h.back?"back":"forward",fe=qa(Rt(),t(w)??"",ht,Ot,Bt());Eo(ht,{viewTransitions:nn,kind:fe,direction:Ot,arriveAtEnd:h.end===!0});return}case"step":{const ht=ve(qs);h.back?(V=ht==null?void 0:ht.prev)==null||V.call(ht):ht==null||ht.next();return}case"continue":window.dispatchEvent(new CustomEvent("gp:slide-continue"));return;case"anim":No(h);return;case"trigger":Pr(h.name);return;case"highlight":Pa(h.name);return}}function Uo(h){var Ot;const V=document.getElementById("gp-preload");if((V==null?void 0:V.textContent)===h||(V==null||V.remove(),!h||!((Ot=HTMLScriptElement.supports)!=null&&Ot.call(HTMLScriptElement,"speculationrules"))))return;const ht=document.createElement("script");ht.type="speculationrules",ht.id="gp-preload",ht.textContent=h,document.head.appendChild(ht)}Jn(()=>{if(t(ae))return Go();let h;const V=()=>{s(ae,!0),h=Go()};return document.addEventListener("prerenderingchange",V,{once:!0}),()=>{document.removeEventListener("prerenderingchange",V),h==null||h()}});function Go(){const h=so.subscribe(ce=>{t(bn)||(s(Ne,ce),t(ee)&&Cs(!0))}),V=la.subscribe(ce=>{be=Ka(ce),t(ee)&&Cs(!0)}),ht=()=>Qs(!1);window.addEventListener("resize",ht),Ep(new URL(window.location.href)),Vm(new URL(window.location.href));const Ot=()=>{s(Mt,!1)};window.addEventListener("afterprint",Ot);const fe=window.self===window.top?Zl(t(ut),ce=>{if(!ce||ce===t(w)||ve(no))return;const Te=t(et)?`./${ce}?present`:`./${ce}`,Cn=Rt().findIndex(qn=>qn.path===ce),dn=Cn>=0&&Cn<(t(k)??0)?"back":"forward",un=qa(Rt(),t(w)??"",ce,dn,Bt());Eo(Te,{viewTransitions:nn,kind:un,direction:dn})},t(dt)):()=>{},Ee=window.self===window.top?tc(t(ut),ce=>{ve(no)||(No(ce),Ic({kind:"anim",...ce}))}):()=>{},It=window.self===window.top?ec(t(ut),()=>{ve(no)||window.dispatchEvent(new CustomEvent("gp:continue"))}):()=>{},Re=window.self===window.top?nc(t(ut),ce=>{ve(no)||Pa(ce)}):()=>{},_e=window.self===window.top?sc(t(ut),ce=>{ve(no)||Pr(ce)}):()=>{};let Se=()=>{};if(t(et)){Dr(t(ut));const ce=window.setInterval(()=>Dr(t(ut)),ui);Se=()=>window.clearInterval(ce)}else if(window.self===window.top){let ce=oc(t(ut));const Te=()=>sa.set(Ym(ce,Date.now(),sr));Te();const Cn=ac(t(ut),un=>{ce=un,Te()}),dn=window.setInterval(Te,ui);Se=()=>{Cn(),window.clearInterval(dn),sa.set(!1)}}let hs=()=>{};if(!t(et)&&window.self===window.top){$r(t(ut));const ce=Lc(t(ut)),Te=()=>$c({type:"here",deck:t(ut),here:{href:l().url.pathname+l().url.search,path:l().url.pathname.replace(/\/+$/,""),width:ge(),height:xe(),title:t(de)}}),Cn=Oc(t(ut),qn=>{qn.type==="hello"?Te():qn.type==="cmd"&&ve(Hc)!=="idle"&&Ds(qn.action)}),dn=qn=>{ve(no)&&(qn.stopImmediatePropagation(),qn.preventDefault())};window.addEventListener("keydown",dn,!0),window.addEventListener("pagehide",Ra);let un=requestAnimationFrame(()=>{un=requestAnimationFrame(Te)});hs=()=>{cancelAnimationFrame(un),Cn(),ce(),$r(null),window.removeEventListener("keydown",dn,!0),window.removeEventListener("pagehide",Ra)}}return s(ee,!0),Cs(!0),()=>{h(),V(),fe(),Ee(),It(),Re(),_e(),Se(),hs(),Pa(null),window.removeEventListener("resize",ht),window.removeEventListener("afterprint",Ot)}}x(()=>(o(),t(vn),t(en),Za),()=>{const h=!!o();h&&!t(vn)&&s(en,!0),h||s(en,!1),h&&t(vn)&&!t(en)&&Za(),s(vn,h)}),x(()=>(t(ee),i(),t(bn),so),()=>{t(ee)&&i()!==t(bn)&&(s(bn,i()),s(Ne,t(bn)?"FITTED":ve(so)),Cs(!0))}),x(()=>t(Ne),()=>{s(U,t(Ne)==="FITTED")}),x(()=>(Z(ge()),Z(xe())),()=>{s(q,ge()/xe())}),x(()=>l(),()=>{s(w,l().url.pathname.replace(/\/+$/,"").split("/").pop())}),x(()=>(Z(Rt()),t(w)),()=>{s(k,Rt().findIndex(h=>h.path===t(w)))}),x(()=>(l(),xo),()=>{s(Vt,(()=>{var ht;const h=l().url.pathname.replace(xo,"").split("/").filter(Boolean);return h.length===0?"":((ht=h[h.length-1])!=null&&ht.endsWith(".html")?h.slice(0,-1):h).join("-")})())}),x(()=>(t(ae),l(),t(Vt),Z(Rt())),()=>{t(ae)&&xu(l().url.searchParams,t(Vt),sessionStorage,Rt())}),x(()=>(t(ae),l(),t(Vt),Z(Rt())),()=>{s(_,t(ae)?ku(l().url.searchParams,t(Vt),sessionStorage,Rt()):[])}),x(()=>(Z(Rt()),t(w),t(_)),()=>{s(T,_u(gi(Rt(),t(w)??"","./"),t(_)))}),x(()=>(Z(Rt()),t(w)),()=>{var h;s(mt,(h=Rt().find(V=>V.path===t(w)))==null?void 0:h.favicon)}),x(()=>l(),()=>{s(_t,l().url.searchParams.has("clean")||l().url.searchParams.has("shot"))}),x(()=>l(),()=>{s(et,l().url.searchParams.has("present"))}),x(()=>t(et),()=>{rc.set(t(et))}),x(()=>l(),()=>{s(gt,l().url.searchParams.has("shot"))}),x(()=>l(),()=>{s(F,l().url.searchParams.has("onboard"))}),x(()=>(l(),t(Mt)),()=>{s(pt,l().url.searchParams.has("notes")||t(Mt))}),x(()=>t(pt),()=>{Hl.set(t(pt))}),x(()=>(Z(ge()),Z(xe()),t(pt)),()=>{s(vt,Zc({width:ge(),height:xe()},t(pt)))}),x(()=>t(vt),()=>{tp(ep(t(vt)))}),x(()=>l(),()=>{s(ut,Ua(l().url.pathname))}),x(()=>ia,()=>{s(lt,window.self===window.top)}),x(()=>t(et),()=>{s(dt,ic(t(et)))}),x(()=>(t(lt),t(ae),t(w),t(ut),t(dt)),()=>{t(lt)&&t(ae)&&t(w)&&lc(t(ut),t(w),t(dt))}),x(()=>(t(lt),t(ae),t(_t),t(et),Z(Rt()),t(w),Ks),()=>{t(lt)&&t(ae)&&!t(_t)&&!t(et)&&av(Rt(),t(w)??"")&&Ks()}),x(()=>(t(qe),Ks),()=>{t(qe)&&(t(qe).addEventListener("pointerover",Ks),t(qe).addEventListener("focusin",Ks))}),x(()=>(g(),t(et),Ks),()=>{g()&&!t(et)&&Ks()}),x(()=>(Z(Rt()),t(w)),()=>{s($,ov(Rt(),t(w)??""))}),x(()=>(t(lt),t(ae),f(),N(),y(),i()),()=>{s(O,!t(lt)||!t(ae)||f()||N()||y()||i())}),x(()=>(Z(Rt()),t(w)),()=>{var h;s(Y,((h=Rt().find(V=>V.path===t(w)))==null?void 0:h.adjust)===!0)}),x(()=>(Z(Rt()),t(w)),()=>{var h;s(ot,(h=Rt().find(V=>V.path===t(w)))==null?void 0:h.stepDots)}),x(()=>(Z(Zt()),t(_t),t(ot)),()=>{s(Nt,Zt()&&!t(_t)&&t(ot)!==!1)}),x(()=>(t(ot),Z(he())),()=>{s(Dt,typeof t(ot)=="string"?t(ot):he())}),x(()=>(Z(He()),Z(Rt()),t(w),t(lt),N(),j(),i(),y()),()=>{var h;s(se,He()&&((h=Rt().find(V=>V.path===t(w)))==null?void 0:h.stepCue)!==!1&&t(lt)&&!N()&&!j()&&!i()&&!y())}),x(()=>(Z(te()),Z(Rt()),t(w),L()),()=>{var h,V;s(Ht,Np({deck:te(),slide:(h=Rt().find(ht=>ht.path===t(w)))==null?void 0:h.stepTimeoutMs,build:(V=L())==null?void 0:V.timeoutMs}))}),x(()=>(t(lt),t(ae),t(et),t(gt),j(),i(),y(),z(),E()),()=>{s(St,!t(lt)||!t(ae)||t(et)||t(gt)||j()||i()||y()||z()&&E())}),x(()=>(N(),t(Ht),t(St),C(),B()),()=>{s(Et,Pp({kiosk:N(),waitMs:t(Ht),forced:t(St),held:C()||B()}))}),x(()=>(t(Et),L(),t(Ht),I(),qs),()=>{var h;Ze.set({armed:Mp(t(Et),L()),waitMs:t(Ht),frozen:I(),key:(h=L())==null?void 0:h.index,fire:()=>{var V;return(V=ve(qs))==null?void 0:V.next()}})}),x(()=>(Z(Rt()),t(w)),()=>{s(bt,Bp(Rt(),t(w)??""))}),x(()=>t(bt),()=>{s(yt,!t(bt).present||t(bt).position<t(bt).total)}),x(()=>(t(Y),Z(zt())),()=>{s($t,t(Y)||zt())}),x(()=>t($t),()=>{uf(t($t))}),x(()=>l(),()=>{hf(l().url)}),x(()=>Z(jt()),()=>{mc(jt())}),x(()=>l(),()=>{gc(l().url)}),x(()=>Z(A()),()=>{Ch(A())}),x(()=>l(),()=>{Dh(l().url)}),x(()=>Z(oe()),()=>{Lf(oe())}),x(()=>l(),()=>{Of(l().url)}),x(()=>Z(ue()),()=>{bc.set(Math.max(0,Number(ue())||24)*60*60*1e3)}),x(()=>l(),()=>{yc(l().url.pathname.replace(/\/+$/,""))}),x(()=>l(),()=>{{const h=np(l().url.searchParams);h!==null&&localStorage.setItem("canCapture",String(h))}}),x(()=>Z(ts()),()=>{s(Qt,sp(!1,ya(localStorage.getItem("canCapture")),ts()))}),x(()=>(Z(P()),Z(J()),l(),Z(zn())),()=>{Cp.set({stepMs:P(),pageMs:J(),useNotes:!1}),Dp(l().url),Rp(zp(!1,zn()))}),x(()=>(t(yn),t(Bn)),()=>{s(Ft,t(yn)?`${t(yn)===1?"1 tag":`${t(yn)} tags`} not written — see the console. `+(t(Bn).length?t(Bn):["not-found"]).map(h=>Ms[h]).join(" "):"Save not allowed in this setup.")}),x(()=>(Z(Rt()),t(w)),()=>{var h;s(pe,(h=Rt().find(V=>V.path===t(w)))==null?void 0:h.title)}),x(()=>(t(pe),Z(Ye())),()=>{s(de,Ll(t(pe),Ye()))}),x(()=>(Z(Rt()),t(w),Z(Ie())),()=>{var h;s(re,((h=Rt().find(V=>V.path===t(w)))==null?void 0:h.description)??Ie())}),x(()=>(Z(Rt()),t(w),Z(Sn())),()=>{var h;s(me,((h=Rt().find(V=>V.path===t(w)))==null?void 0:h.image)??Sn())}),x(()=>(Z(Rt()),t(w),Z(cs())),()=>{var h;s(ke,((h=Rt().find(V=>V.path===t(w)))==null?void 0:h.imageAlt)??cs())}),x(()=>(t(ae),Z(it()),t(lt),t(gt),t(T),t(et)),()=>{t(ae)&&Uo(it()&&t(lt)&&!nn&&!t(gt)?Fv(zv(t(T),t(et))):"")}),Rn(),_n();var Wo=Ig();Rl("1kqquj1",h=>{var V=fn(),ht=Gt(V);{var Ot=fe=>{var Ee=mg();W(()=>H(Ee,"href",t(mt))),m(fe,Ee)};K(ht,fe=>{t(mt)&&fe(Ot)})}m(h,V)}),Q("keydown",$o,le);var jo=Gt(Wo);Kl(jo,{get title(){return t(de)},get description(){return t(re)},get image(){return t(me)},get imageAlt(){return t(ke)},type:"website"});var ns=d(jo,2);let Po;var Xs=u(ns);let Vo;var co=u(Xs);let b;var wt=u(co);{var Wt=h=>{var V=gg(),ht=Gt(V);ar(ht,e,"default",{},null);var Ot=d(ht,2);tg(Ot,{get canvasWidth(){return ge()},get canvasHeight(){return xe()}});var fe=d(Ot,2);{var Ee=Te=>{vg(Te,{get canvasWidth(){return ge()},get canvasHeight(){return xe()},get position(){return t(Dt)},get cue(){return t(se)},get cueNext(){return Me()},get cueSpent(){return je()},get auto(){return t(Et)},get hasNextSlide(){return t(yt)}})};K(fe,Te=>{t(Nt)&&Te(Ee)})}var It=d(fe,2);Mm(It,{get canvasWidth(){return ge()},get canvasHeight(){return xe()},get inkColors(){return Xe()},get levelHighlight(){return Je()},get freehand(){return ln()}});var Re=d(It,2);{var _e=Te=>{{let Cn=xn(()=>t(w)??"");Yr(Te,{get pages(){return Rt()},get width(){return ge()},get height(){return xe()},get currentPath(){return t(Cn)},get deck(){return t(Vt)}})}};K(Re,Te=>{!t(_t)&&!t(et)&&Te(_e)})}var Se=d(Re,2);{var hs=Te=>{Rv(Te,{get code(){return o(),rt(()=>o().code)},language:"svelte",get title(){return o(),rt(()=>o().path)},readOnly:!0,edit:!0,class:"gp-chrome no-print",get expanded(){return t(en)},set expanded(Cn){s(en,Cn)},$$events:{edit:()=>Oa()},$$legacy:!0})};K(Se,Te=>{o()&&!kt()&&Te(hs)})}var ce=d(Se,2);qp(ce,{}),m(h,V)};K(wt,h=>{t(ee)&&h(Wt)})}p(co),Ae(co,h=>s(Jt,h),()=>t(Jt)),p(Xs),Ae(Xs,h=>s(Ct,h),()=>t(Ct)),p(ns),Ae(ns,h=>s(Ut,h),()=>t(Ut));var Ue=d(ns,2);{var _s=h=>{var V=Lg();let ht;var Ot=u(V);{var fe=Se=>{Gh(Se,{get width(){return ge()},get height(){return xe()},kioskItem:ze=>{var Yt=fn(),wn=Gt(Yt);{var On=Nn=>{var Xn=bg();Q("click",Xn,()=>{Ya(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}),m(Nn,Xn)};K(wn,Nn=>{R()&&Nn(On)})}m(ze,Yt)},barsItem:ze=>{var Yt=yg(),wn=d(u(Yt),2),On=u(wn);Oe(2),p(wn),p(Yt),W(()=>{H(Yt,"title",f()?"Show the tool bar and the control bar again (B)":"Hide the tool bar and the control bar — Alt+. brings them back (B)"),xt(On,`${f()?"SHOW":"HIDE"} `)}),Q("click",Yt,function(...Nn){Zo==null||Zo.apply(this,Nn)}),m(ze,Yt)},pointerItem:ze=>{var Yt=wg(),wn=d(u(Yt),2),On=u(wn);Oe(2),p(wn),p(Yt),W(()=>{H(Yt,"title",tt()?"Stop drawing the pointer — show the real cursor again (I)":"Draw a pointer where the mouse is, for screen recorders that leave the cursor out (I)"),H(Yt,"aria-pressed",tt()),xt(On,`${tt()?"HIDE":"DRAW"} PO`)}),Q("click",Yt,function(...Nn){ta==null||ta.apply(this,Nn)}),m(ze,Yt)},presentBtn:ze=>{var Yt=kg();Q("click",Yt,Yn),m(ze,Yt)},adjustGroup:ze=>{var Yt=fn(),wn=Gt(Yt);{var On=Nn=>{var Xn=Tg(),tn=d(Gt(Xn),2);let kn;var Js=d(tn,2);{var uo=Ss=>{var Rs=Eg();let Zs;var ho=u(Rs),ss=d(ho,2);{var Es=Co=>{var Ea=Sg(),xr=u(Ea);{var xl=to=>{var eo=xg(),Ta=u(eo,!0);p(eo),W(()=>xt(Ta,t(De))),m(to,eo)};K(xr,to=>{t(De)!=="SAVE"&&to(xl)})}var _l=d(xr,2);{var Sl=to=>{var eo=_g(),Ta=u(eo,!0);p(eo),W(()=>xt(Ta,t(Ft))),m(to,eo)};K(_l,to=>{t(on)&&to(Sl)})}p(Ea),m(Co,Ea)};K(ss,Co=>{(t(De)!=="SAVE"||t(on))&&Co(Es)})}p(Rs),W(()=>Zs=Pt(Rs,1,"save-btn svelte-1kqquj1",null,Zs,{refused:t(on)})),Q("click",ho,us),m(Ss,Rs)};K(Js,Ss=>{E()&&Ss(uo)})}W(()=>{kn=Pt(tn,1,"annot-tab adjust-tab",null,kn,{on:E()}),H(tn,"aria-pressed",E()),H(tn,"aria-label",E()?"ADJUST on":"ADJUST off"),H(tn,"title",E()?"ADJUST — placing blocks by hand (click to stop)":"ADJUST — drag and resize blocks at exact pixels")}),Q("click",tn,()=>ra.update(Ss=>!Ss)),m(Nn,Xn)};K(wn,Nn=>{z()&&Nn(On)})}m(ze,Yt)},printBtn:ze=>{var Yt=Ng();let wn;var On=u(Yt),Nn=d(On,2);{var Xn=tn=>{var kn=Ag(),Js=u(kn),uo=d(Js,2),Ss=d(uo,4),Rs=d(Ss,2),Zs=d(Rs,4),ho=d(Zs,2);p(kn),Q("click",Js,()=>Pe(!1)),Q("click",uo,()=>Pe(!0)),Q("click",Ss,()=>Ke("")),Q("click",Rs,()=>Ke("?notes")),Q("click",Zs,()=>Ke("?grid")),Q("click",ho,()=>Ke("?grid&notes")),m(tn,kn)};K(Nn,tn=>{t(we)&&tn(Xn)})}p(Yt),W(()=>{wn=Pt(Yt,1,"print-flyout",null,wn,{open:t(we)}),H(On,"aria-expanded",t(we))}),Q("click",On,hn(()=>s(we,!t(we)))),Q("mouseenter",Yt,()=>s(we,!0)),Q("mouseleave",Yt,()=>s(we,!1)),m(ze,Yt)},captureItem:ze=>{var Yt=Dg();let wn;var On=u(Yt);{var Nn=Xn=>{var tn=Cg(),kn=Gt(tn),Js=d(u(kn),2),uo=u(Js);{var Ss=ss=>{var Es=Pg();Oe(),m(ss,Es)},Rs=ss=>{var Es=as();W(()=>xt(Es,t(cn))),m(ss,Es)};K(uo,ss=>{t(cn)==="CAPTURE"?ss(Ss):ss(Rs,-1)})}p(Js),p(kn);var Zs=d(kn,2);{var ho=ss=>{var Es=Mg(),Co=u(Es,!0);p(Es),W(()=>xt(Co,t(sn))),m(ss,Es)};K(Zs,ss=>{t(sn)&&ss(ho)})}W(()=>kn.disabled=t(An)),Q("click",kn,jn),m(Xn,tn)};K(On,Xn=>{t(Qt)&&Xn(Nn)})}p(Yt),W(()=>wn=Pt(Yt,1,"capture-btn svelte-1kqquj1",null,wn,{refused:!!t(sn)})),m(ze,Yt)},overviewBtn:ze=>{var Yt=Rg();Q("click",Yt,()=>{Ts.set(!0),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}),m(ze,Yt)},sourceItem:ze=>{var Yt=vi(),wn=Gt(Yt);{var On=tn=>{var kn=zg();Q("click",kn,()=>si()),m(tn,kn)};K(wn,tn=>{nt()&&tn(On)})}var Nn=d(wn,2);{var Xn=tn=>{var kn=Fg();Q("click",kn,()=>Oa()),m(tn,kn)};K(Nn,tn=>{X()&&tn(Xn)})}m(ze,Yt)},$$slots:{kioskItem:!0,barsItem:!0,pointerItem:!0,presentBtn:!0,adjustGroup:!0,printBtn:!0,captureItem:!0,overviewBtn:!0,sourceItem:!0}})};K(Ot,Se=>{gn()&&Se(fe)})}var Ee=d(Ot,2);{var It=Se=>{Vh(Se,{tocItem:Te=>{Ru(Te,{bar:!0,get pages(){return Rt()},get deck(){return t(Vt)},get article(){return Gn()},get articleText(){return Ns()},get articleHref(){return Zn()},get returnTo(){return t(_)}})},navGroup:Te=>{{let Cn=xn(()=>(t(T),rt(()=>t(T).first??""))),dn=xn(()=>(t(T),rt(()=>t(T).prev??""))),un=xn(()=>(t(T),rt(()=>t(T).next??""))),qn=xn(()=>(t(T),rt(()=>t(T).last??"")));Ul(Te,{deckLevel:!0,get firstLink(){return t(Cn)},get prevLink(){return t(dn)},get nextLink(){return t(un)},get lastLink(){return t(qn)}})}},$$slots:{tocItem:!0,navGroup:!0}})};K(Ee,Se=>{Wn()&&Se(It)})}var Re=d(Ee,2);{var _e=Se=>{Qh(Se,{get width(){return ge()},get height(){return xe()},get rect(){return t(At)}})};K(Re,Se=>{t(Tt)&&Se(_e)})}p(V),Ae(V,Se=>s(qe,Se),()=>t(qe)),W(()=>{ht=Pt(V,1,"overlay svelte-1kqquj1",null,ht,{"fade-chrome":Ps()}),ne(V,`--base-font:${En()??""};`)}),m(h,V)};K(Ue,h=>{t(ee)&&!t(_t)&&!t(et)&&(gn()||Wn())&&h(_s)})}var Fn=d(Ue,2);{var Qn=h=>{var V=Og(),ht=Gt(V);Hm(ht,{});var Ot=d(ht,2);Um(Ot,{});var fe=d(Ot,2);{let It=xn(()=>t(w)??"");Gm(fe,{get pages(){return Rt()},get currentSlide(){return t(It)},prefix:"./",get wpm(){return ct()}})}var Ee=d(fe,2);{let It=xn(()=>gn()||Wn());hv(Ee,{get offered(){return qt()},get firstSlide(){return t($)},get suppressed(){return t(O)},get bars(){return t(It)},get delayMs(){return Xt()},get force(){return t(F)},get themeClass(){return Pn()}})}m(h,V)};K(Fn,h=>{t(ee)&&ia&&!t(_t)&&!t(et)&&h(Qn)})}var pn=d(Fn,2);{var Ln=h=>{var V=$g();m(h,V)};K(pn,h=>{y()&&!t(et)&&h(Ln)})}var Os=d(pn,2);{var Mn=h=>{Uf(h,{get shape(){return Ce()},get size(){return Be()}})};K(Os,h=>{t(lt)&&!t(et)&&h(Mn)})}var Yo=d(Os,2);{var Mo=h=>{var V=vi(),ht=Gt(V);Mf(ht,{get pages(){return Rt()},get width(){return ge()},get height(){return xe()}});var Ot=d(ht,2);{let fe=xn(()=>t(w)??"");Yr(Ot,{get pages(){return Rt()},get width(){return ge()},get height(){return xe()},get currentPath(){return t(fe)},get deck(){return t(Vt)},get present(){return t(et)}})}m(h,V)};K(Yo,h=>{t(ee)&&t(et)&&h(Mo)})}W(()=>{Po=Pt(ns,1,"viewport svelte-1kqquj1",null,Po,{zoom:!t(U),shot:t(gt)}),Vo=Pt(Xs,1,`container ${Pn()??""}`,"svelte-1kqquj1",Vo,{"fit-mode":t(U),"zoom-mode":!t(U),clean:t(_t),present:t(et),shot:t(gt),"fade-chrome":Ps(),"print-notes":t(pt)}),ne(Xs,`--canvas-w:${ge()??""}px; --canvas-h:${xe()??""}px; --aspect:${t(q)??""}; --base-font:${En()??""}; --print-scale:${t(vt),rt(()=>t(vt).scale)??""}; --print-w:${t(vt),rt(()=>t(vt).slideWidthPx)??""}px; --print-h:${t(vt),rt(()=>t(vt).slideHeightPx)??""}px; --print-notes-h:${t(vt),rt(()=>t(vt).notesHeightPx)??""}px;${Qe()?` --content-bg:${Qe()};`:""}${ps()?` --content-font:${ps()};`:""}`),b=Pt(co,1,"content svelte-1kqquj1",null,b,{fill:mn(),ready:t(ee)})}),Q("scroll",ns,ye),m(n,Wo),We(),G()}export{_b as S};
