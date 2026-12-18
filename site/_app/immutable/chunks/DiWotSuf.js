var El=Object.defineProperty;var _r=n=>{throw TypeError(n)};var Tl=(n,e,o)=>e in n?El(n,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):n[e]=o;var Sr=(n,e,o)=>Tl(n,typeof e!="symbol"?e+"":e,o),Na=(n,e,o)=>e.has(n)||_r("Cannot "+o);var Fs=(n,e,o)=>(Na(n,e,"read from private field"),o?o.call(n):e.get(n)),Do=(n,e,o)=>e.has(n)?_r("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(n):e.set(n,o),Aa=(n,e,o,r)=>(Na(n,e,"write to private field"),r?r.call(n,o):e.set(n,o),o),Er=(n,e,o)=>(Na(n,e,"access private method"),o);import"./CWj6FrbW.js";import"./DyMKM0B5.js";import{s as xt,a as Jn,o as is,e as Q,c as or,d as an,j as fi}from"./ByAEadQP.js";import{h as Nl,a as Al,bv as Pl,b as Cl,k as ao,u as rt,p as Ue,ag as h,ai as p,au as d,af as W,f,g as We,i as S,ad as x,ah as s,a6 as Z,G as t,ae as zn,U as c,A as mn,B as Ut,aa as So,aM as as,av as Le,bw as Ve,aN as Oe,a3 as Ws,aQ as rn,at as ms,aL as ls,aT as Ml,O as xn,az as Ha,bx as $o}from"./BwTncavC.js";import{b as ia}from"./CPwLOqZt.js";import{p as v,s as mt,a as Hn}from"./Co7RC1Oz.js";import{i as K}from"./5IPC0M7o.js";import{a as Dl,s as ar}from"./nKwuUBE4.js";import{h as zl}from"./DHI10GGg.js";import{a as H,s as Pt,r as rs,b as ne,f as Fl,e as Tr,c as Rl}from"./Cd90zvR2.js";import{b as Ne}from"./DkzeVzyU.js";import{i as _n}from"./DrMIkjxN.js";/* empty css        */import{v as No,a as Ba,g as gi,d as Ol}from"./Cx5l-pIF.js";import{e as In,i as ys}from"./BwlxZUSh.js";import{a as wo,d as so,g as la,M as Nr,h as Ar,i as Ka,n as Ll,N as $l,j as Il,b as Pa,f as Pr,p as Hl}from"./rd3YouU1.js";import{a as Ns,b as bi}from"./DNs7DU8e.js";import{C as jn,b as go,c as Cr,h as Bl,t as qa,S as Kl,a as ql,N as jl}from"./B1UdVlh8.js";import{w as $e,g as ve,d as ro}from"./DL4Nvv1x.js";import{a as rr,c as sa,f as Ul,g as Wl,h as Gl,d as ja,i as Vl,j as Yl,r as Ca,k as Mr,m as Ql,n as Xl,o as Jl,q as Zl,t as tc,u as ec,v as nc,w as sc,x as Dr,y as oc,z as ac,p as rc,A as ic,B as lc,C as cc}from"./BrPf-yVK.js";import{n as Eo}from"./MAuc7BT6.js";import{e as ga,h as pc,i as dc}from"./DnLz4rUW.js";import{s as vs}from"./-eEnyps0.js";import{a as ko,c as ba,o as hc,b as yi,r as Ua,d as Wa,e as zr,f as uc,u as mc,g as vc,h as Fr,j as Rr,k as Xo,l as Ma,m as Da,n as fc,p as gc,q as bc,t as yc}from"./Czc1F9cO.js";import{p as Ko,b as qo}from"./gPxSWRc2.js";import{D as wi,E as Ga,F as oa,G as wc,H as kc,J as xc,K as _c,L as Sc,M as Ec,N as Tc,O as Nc,P as Or,Q as Ac,R as Pc,T as Cc,U as Mc,V as Lr,W as Dc,X as zc,Y as Fc,Z as Rc,_ as $s,$ as $r,a0 as Oc,j as Lc,b as za,k as $c,a1 as no,a2 as Ic,r as Hc,a3 as Bc}from"./tl22MKI_.js";import{r as ya,a as ki,b as Kc}from"./Wk6ntuYn.js";import{a as qc}from"./CXrxTZtd.js";import{c as ir,e as jc,i as xi,s as aa,p as Uc,a as Wc,b as Gc,d as Vc}from"./D_QNEt50.js";import{p as Yc,b as Ir,a as qs}from"./BNZGRkVZ.js";import{b as xo}from"./CqTX3hIV.js";import{f as Qc,C as Xc,e as Jc,L as Hr,s as Zc,b as tp,p as ep,i as np,j as sp,k as op,l as ap}from"./6qaJCXYw.js";import{S as rp,b as ip,d as lp,f as Br,a as _i,l as cp,e as pp,M as dp}from"./qyY91Cz4.js";import{b as js}from"./BoHH7kad.js";import{m as Kr,b as hp,a as lr,d as up,e as mp,f as qr,g as ca,D as Si,h as Ei,i as Ti,j as Ni,l as Bs,o as Va,p as Ai,q as Pi,r as jr,t as Ci,u as pa,v as Mi,w as Ya,x as vp,y as fp,z as gp,A as Fa,B as bp,C as yp,E as wp,S as kp,F as xp,G as _p,H as Sp,I as Ep,J as Tp,k as Np,K as Ap,L as Pp,M as Cp,N as Mp,O as Dp,P as zp,Q as Fp,R as Rp}from"./DuS82hhb.js";import{B as Op}from"./Bepj8j5b.js";function Di(n){return function(...e){var o=e[0];o.target===this&&(n==null||n.apply(this,e))}}function un(n){return function(...e){var o=e[0];return o.stopPropagation(),n==null?void 0:n.apply(this,e)}}function cr(n){return function(...e){var o=e[0];return o.preventDefault(),n==null?void 0:n.apply(this,e)}}const Lp=Symbol("NaN");function Ur(n,e,o){Nl&&Al();var r=new Op(n),a=!Pl();Cl(()=>{var i=e();i!==i&&(i=Lp),a&&i!==null&&typeof i=="object"&&(i={}),r.ensure(i,o)})}var Us,_o,Bo,va,zi;const fa=class fa{constructor(e){Do(this,va);Do(this,Us,new WeakMap);Do(this,_o);Do(this,Bo);Aa(this,Bo,e)}observe(e,o){var r=Fs(this,Us).get(e)||new Set;return r.add(o),Fs(this,Us).set(e,r),Er(this,va,zi).call(this).observe(e,Fs(this,Bo)),()=>{var a=Fs(this,Us).get(e);a.delete(o),a.size===0&&(Fs(this,Us).delete(e),Fs(this,_o).unobserve(e))}}};Us=new WeakMap,_o=new WeakMap,Bo=new WeakMap,va=new WeakSet,zi=function(){return Fs(this,_o)??Aa(this,_o,new ResizeObserver(e=>{for(var o of e){fa.entries.set(o.target,o);for(var r of Fs(this,Us).get(o.target)||[])r(o)}}))},Sr(fa,"entries",new WeakMap);let Qa=fa;var $p=new Qa({box:"border-box"});function yo(n,e,o){var r=$p.observe(n,()=>o(n[e]));ao(()=>(rt(()=>o(n[e])),r))}function Ip(n){return typeof n!="string"?"":n.replace(/\/+$/,"").split("/").pop()??""}const Hp=n=>!Number.isFinite(n)||n<=0?0:n>=1?1:n;function Bp(n,e){const o=Array.isArray(n)?n.filter(m=>!!m&&typeof m=="object"):[],r=No(o),a=r.length,i=typeof e=="string"?e:"",l=i?r.findIndex(m=>m.path===i):-1;if(l<0)return{index:-1,position:0,total:a,fraction:0,present:!1};const g=l+1;return{index:l,position:g,total:a,fraction:Hp(g/a),present:!0}}var Kp=S('<div class="copyright svelte-1ltucza"><span class="text svelte-1ltucza"> </span> <span class="hover-text svelte-1ltucza"><a target="_blank">Copyright <b> </b> </a></span></div>');function qp(n,e){Ue(e,!1);let o=v(e,"name",24,()=>Ba.copyright.name),r=v(e,"url",24,()=>Ba.copyright.url),a=v(e,"year",24,()=>new Date().getFullYear().toString());_n();var i=Kp(),l=h(i),g=h(l);p(l);var m=d(l,2),A=h(m),y=d(h(A)),G=h(y);p(y);var O=d(y);p(A),p(m),p(i),W(()=>{xt(g,`© ${o()??""} ${a()??""}`),H(A,"href",r()),xt(G,`${o()??""} <${r()??""}>`),xt(O,` ${a()??""}`)}),f(n,i),We()}const jp=/<(script|style)\b[\s\S]*?<\/\1>/gi,Up=/<!--[\s\S]*?-->/g,Wp=/\{[^{}]*\}/g,Gp=/<[^>]+>/g,Vp=/\s+/g,Yp={"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&#39;":"'","&nbsp;":" "};function Qp(n){if(typeof n!="string")return"";let e=n.replace(jp," ").replace(Up," ").replace(Wp," ").replace(Gp," ");for(const[o,r]of Object.entries(Yp))e=e.split(o).join(r);return e.replace(Vp," ").trim()}function Xp(n){const e={};for(const[o,r]of Object.entries(n??{})){if(typeof o!="string")continue;const a=o.match(/\/src\/routes\/(.+)\/([^/]+)\/\+page\.svelte$/);if(!a)continue;const i=a[2];if(!i||!i.endsWith(".html"))continue;const l=a[1].replace(/\/\([^/]+\)/g,"").replace(/^\([^/]+\)\//,"").replace(/\/{2,}/g,"/").replace(/^\/+|\/+$/g,"");if(!l||l.startsWith("_"))continue;const g=l.replace(/\//g,"-");(e[g]??(e[g]={}))[i]=Qp(r)}return e}function Jp(n,e,o=48){if(typeof n!="string"||!e)return"";const r=n.toLowerCase().indexOf(e.toLowerCase());if(r<0)return"";const a=Math.max(0,r-o),i=Math.min(n.length,r+e.length+o),l=a>0?"…":"",g=i<n.length?"…":"";return`${l}${n.slice(a,i).trim()}${g}`}function Zp(n){return typeof n!="string"?"":n.replace(/\.html?$/i,"")}function Fi(n,e){const o=(typeof e=="string"?e:"").trim().toLowerCase();if(!o)return[];const r=[];for(const a of n??[]){if(!a)continue;const i=typeof a.title=="string"?a.title:"",l=typeof a.text=="string"?a.text:"",g=Zp(a.path),m=Number.isFinite(a.number)?a.number:void 0;i.toLowerCase().includes(o)?r.push({path:a.path,title:i,snippet:"",where:"title",number:m}):g.toLowerCase().includes(o)?r.push({path:a.path,title:i,snippet:a.path,where:"path",number:m}):m!=null&&String(m).includes(o)?r.push({path:a.path,title:i,snippet:`#${m}`,where:"number",number:m}):l.toLowerCase().includes(o)&&r.push({path:a.path,title:i,snippet:Jp(l,o),where:"body",number:m})}return r}function Ri(n,e,o){const r=Number.isFinite(o)?Math.floor(o):0;if(r<=0)return-1;const a=Number.isFinite(e)?Math.floor(e):0,i=Number.isFinite(n)?Math.floor(n):-1;return i<0||i>=r?a<0?r-1:0:((i+a)%r+r)%r}const td=`<!-- Framework route — the code lives in $lib/framework (shipped in @geekpresent/core).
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
`,hd=`<!--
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
`,ud=`<!--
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
`,md=`<!--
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
`,fd=`<!--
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
`,Nd=`<!--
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
`,Ad=`<!--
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
`,Cd=`<!--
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
`,Md=`<!--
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
`,zd=`<!--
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
`,Fd=`<!--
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
`,Rd=`<!--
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
`,Od=`<!--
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
`,Ld=`<!--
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
`,jd=`<!-- 4 · check it: the two commands and the error of EP004's check slide (its terminal, still). -->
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
`,Ud=`<!-- 3 · the contract: ServerExample's server.vars, the long way, as on EP004's contract slide. -->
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
`,Gd=`<!-- 5 · run it: the command of EP004's run slide, and its reminder. -->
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
`,th=`<!--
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
`,eh=`<!--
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
`,nh=`<!--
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
`,sh=`<!--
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
`,oh=`<!--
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
`,ah=`<!--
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
`,rh=`<!--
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
`,ih=`<!--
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
`,lh=`<!-- 1 · elsewhere: the problem slide's question, as its Drake meme (../../ep005-portable-store/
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
`,ch=`<!-- 4 · export: the export slide's session, still (../../ep005-portable-store/export.html). -->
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
`,ph=`<!-- 6 · from: the from slide's session, still (../../ep005-portable-store/from.html). -->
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
`,dh=`<!-- 7 · get it: EP005's get-it slide, the release QR code and Homebrew. -->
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
`,hh=`<!-- 2 · idea: the whole idea, the deck's own picture (../../ep005-portable-store/Flow.svelte),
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
`,uh=`<!-- 3 · inside: what is in a .folio file, the deck's own picture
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
`,mh=`<!-- 5 · leaked: the leaked slide's session, still (../../ep005-portable-store/leaked.html). -->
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
`,vh=`<!--
  2 · alone — the problem: a job that runs while nobody is there needs its secrets when there is
  no one to type the store key's passphrase (MANUAL _Running unattended_: "a server kept running,
  a sync every hour, a backup at night"). Staying up to type it is no answer, and the easy way out
  puts the secrets in plain text again: the crontab line here is made up, with a fake password.
  Folio's answer: type it once, and Folio runs the job again (the next slide shows how).

  The slide builds: the three jobs are there as it opens; a Space brings the two ✗ ways; the next
  Space brings the ✓ answer. They are the Drake meme (no, no, yes), as on EP005's \`elsewhere\`:
  drake-no.png and drake-yes.png are copies of that slide's, the author's choice to use them.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import Fragment from '@geekpresent/core/components/Fragment.svelte';
	import drakeNo from './drake-no.png';
	import drakeYes from './drake-yes.png';
<\/script>

<Shot kicker="the problem" title="Nobody is there" size={116}>
	<Steps transition="fly" duration={0.5}>
		<div class="jobs">
			<div class="job">💥 a server crashes <span class="dim">at 3 in the morning</span></div>
			<div class="job">🔄 a sync <span class="dim">every hour</span></div>
			<div class="job">🌙 a backup <span class="dim">every night</span></div>
		</div>
		<div class="ask">Who types the passphrase?</div>
		<Fragment style="display: flex; flex-direction: column; gap: 22px">
			<div class="meme no">
				<img class="face" src={drakeNo} alt="Drake, turning it down" />
				<div class="pick">
					you stay up, and type it <br />
					<span class="sub">every hour, every night</span>
				</div>
			</div>
			<div class="meme no">
				<img class="face" src={drakeNo} alt="Drake, turning it down" />
				<div class="pick">
					the secrets in the crontab <br />
					<code class="line">30 2 * * * DB_PASSWORD=hunter2 …</code> <br />
					<span class="sub">plain text, again</span>
				</div>
			</div>
		</Fragment>
		<Fragment>
			<div class="meme yes">
				<img class="face" src={drakeYes} alt="Drake, pointing at it, pleased" />
				<div class="pick">
					you type it once <br />
					<span class="sub">and Folio runs it, again and again</span>
				</div>
			</div>
		</Fragment>
	</Steps>
</Shot>

<Note>
	<p>So far, you were there to type the passphrase.</p>
	<p>But some jobs need to run when nobody is around.</p>
	<p>A server crashes at three in the morning, and has to start again.</p>
	<p>A sync runs every hour.</p>
	<p>A backup runs every night.</p>
	<p>They all need their secrets to start.</p>
	<p><b>section 2</b></p>
	<p>So who will type the passphrase? Will you stay up all night waiting?</p>
	<p>And no, the secrets in the crontab would be exposed: it is plain text again.</p>
	<p><b>section 3</b></p>
	<p>Folio lets you type it once, and runs the job again and again.</p>
</Note>

<style>
	.jobs {
		display: flex;
		flex-direction: column;
		gap: 18px;
	}
	.job {
		padding: 24px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
		font-size: 46px;
	}
	.dim {
		color: var(--ep-dim);
	}
	.ask {
		font-size: 60px;
		font-weight: 700;
		text-align: center;
	}
	/* The "no, no, yes" meme's format: a reaction on the left, the choice on the right. */
	.meme {
		display: grid;
		grid-template-columns: 190px 1fr;
		overflow: hidden;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 14px;
	}
	.face {
		width: 190px;
		height: 100%;
		min-height: 180px;
		object-fit: cover;
	}
	.yes {
		border-color: #00b356;
	}
	.pick {
		align-self: center;
		padding: 20px 26px;
		font-size: 46px;
		line-height: 1.35;
	}
	.no .pick,
	.no .pick code,
	.sub {
		color: var(--ep-dim);
	}
	.sub {
		font-size: 38px;
	}
	.line {
		font-size: 32px;
		white-space: nowrap;
	}
</style>
`,fh=`<!--
  6 · detach — \`--detach --log <file>\` with any of the three: the passphrase is asked and the
  values read here, at the terminal, then Folio goes on in the background (MANUAL _In the
  background: --detach_: --log is needed; --pid-file; a process group of its own, so the closing
  terminal's hang-up does not reach it; \`kill <pid>\` stops it).

  Real output from demos/ep006/capture.sh. Folio's one line is broken to fit, and the end of the
  server's line ("— Ctrl-C stops it") is left out.

  The session plays as the slide opens. No steps.
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
	import type { TerminalInput } from '@geekpresent/core/utils/terminalCore';

	const lines: TerminalInput[] = [
		{ cmd: 'folio exec --secrets --vars server.vars \\\\' },
		{ cmd: '    --restart --detach \\\\', cont: true },
		{ cmd: '    --log ~/server.log \\\\', cont: true },
		{ cmd: '    --pid-file ~/server.pid \\\\', cont: true },
		{ cmd: '    -- python3 server.py', cont: true },
		'folio exec: runs in the background as pid 1610;',
		'  its output and notes go to ~/server.log.',
		'  To stop it: kill 1610',
		{ cmd: 'tail -n 1 ~/server.log' },
		'server: log level info; listening on :8080',
		{ cmd: 'kill "$(cat ~/server.pid)"' }
	];
<\/script>

<Shot kicker="in the background" title="<code>--detach</code>" size={110}>
	<div class="term">
		<StepTerminal
			{...pace}
			autoplay
			stopAt={[]}
			controls={false}
			title="🖥️ the server"
			style="font-size: 0.62em"
			{lines}
		/>
	</div>
	<ul class="points">
		<li>asks here, then gives the prompt back</li>
		<li>close the terminal: it goes on</li>
		<li>what it prints goes to the log</li>
	</ul>
</Shot>

<Note>
	<p>Until now, Folio stayed in your terminal, and the server with it.</p>
	<p>Close the terminal, and both are gone.</p>
	<p>
		So add \`--detach\`, and tell Folio where to write: a log file, and a file that holds its PID.
	</p>
	<p>
		Folio still asks for the passphrase here, in front of you, when you run it. Then it slips into
		the background, and gives you your prompt back.
	</p>
	<p>Now log out, and close the terminal. The server keeps running.</p>
	<p>Everything it prints lands in the log.</p>
	<p>And when you want to stop it, just \`kill\` it, with the PID saved in the file at the start.</p>
</Note>

<style>
	/* Tall enough for every line once the session has played (measured). */
	.term {
		height: 760px;
	}
	.term > :global(.terminal) {
		height: 100%;
	}
	.points {
		margin: 0;
		padding-left: 1.1em;
		font-size: 46px;
		line-height: 1.35;
	}
	.points li + li {
		margin-top: 14px;
	}
</style>
`,gh=`<!--
  8 · get-it — the call to action (as EP004's): the GitHub release, Homebrew or the install script (README
  _Install_); the article, which goes through every piece; then all episodes and the README. Laid
  out as EP003's get-it, with a second QR code beside the release one that opens the article on the
  published site (nawaman.github.io/EnvFolio). The last line links ServerExample, the app of the episode (EP004's).
  The closing line is EnvFolio's slogan, as on EP003.
-->
<script>
	import { base } from '$app/paths';
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import QRCode from '@geekpresent/core/components/QRCode.svelte';
<\/script>

<!-- The big mark takes the morph names, so the small one at the foot of limits grows into it. -->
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
			<QRCode value="https://nawaman.github.io/EnvFolio/ep006-keep-it-running-article" size={300} />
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
	<p>Get Folio today, from GitHub or Homebrew.</p>
	<p>We also have an article, with more examples: adding health checks, and starting at boot.</p>
	<p>Remember: keep your secrets out of plain sight.</p>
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
`,bh=`<!--
  3 · idea — the whole idea in one picture (../Once.svelte; the article has it too): the
  passphrase once, the values kept in Folio's memory, the command run again and again (MANUAL
  _Running unattended_). The next slides take each option in turn.

  The slide builds with the Note's sections: you, as it opens; a Space brings Folio and the
  values; the next brings the runs and the three options (the Fragments are in ../Once.svelte).
-->
<script>
	import Shot from '../Shot.svelte';
	import Once from '../Once.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
<\/script>

<Shot kicker="the whole idea" title="Ask once.<br />Run again." size={110}>
	<Steps transition="fly" duration={0.5}>
		<div class="pic"><Once /></div>
	</Steps>
</Shot>

<Note>
	<p>Here is the idea. You start the job yourself, and type the passphrase once.</p>
	<p><b>section 2</b></p>
	<p>
		Folio reads every value the job needs, and keeps those values in memory, and only there. It
		never keeps the passphrase.
	</p>
	<p><b>section 3</b></p>
	<p>Then it runs your command again and again, with the same values, and never asks you again.</p>
</Note>

<style>
	.pic {
		font-size: 48px;
	}
</style>
`,yh=`<!--
  7 · limits — what it does not do (MANUAL _What ends it_: "Whatever ends it — a reboot, an
  out-of-memory kill, kill <pid> — ends the job too, and someone has to start it again and type
  the passphrase"; "A changed value in the store does not reach the job until Folio is started
  again"; _What is exposed_: the values are in Folio's memory and the command's environment).
  Starting at boot is left out (the author's choice): nobody is there to type the passphrase.

  No steps.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
<\/script>

<Shot kicker="good to know" title="It lives in memory" size={104}>
	<div class="rows">
		<div class="row">
			<span class="icon">🔌</span>
			<div>a reboot ends it <br /><span class="dim">the values were only in memory</span></div>
		</div>
		<div class="row">
			<span class="icon">✏️</span>
			<div>
				a changed value <br /><span class="dim">does not reach a job already going</span>
			</div>
		</div>
	</div>
	<div class="safe">
		<b>Either way: start it again,</b> <br />and type the passphrase, once.
	</div>
</Shot>

<Note>
	<p>One thing to know: the values live in memory only.</p>
	<p>So a reboot ends the job, and its restarts as well.</p>
	<p>And a value you change in your store does not reach the job already running.</p>
	<p>Either way, start it again, and type the passphrase once more, and it will go on.</p>
</Note>

<style>
	.rows {
		display: flex;
		flex-direction: column;
		gap: 30px;
	}
	.row {
		display: flex;
		gap: 34px;
		align-items: center;
		padding: 34px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 18px;
		font-size: 50px;
		line-height: 1.3;
	}
	.icon {
		font-size: 84px;
		line-height: 1;
	}
	.dim {
		color: var(--ep-dim);
		font-size: 42px;
	}
	.safe {
		padding: 30px 34px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-accent);
		border-radius: 14px;
		font-size: 50px;
		line-height: 1.35;
	}
</style>
`,wh=`<!--
  4 · restart — \`folio exec --restart\` runs the command again whenever it exits, as a supervisor
  (MANUAL _Run it again: --restart_): a second later; after a run shorter than 10 s, twice as long
  as the last wait, up to a minute. \`--restart-on-failure\` is in the article.

  Real output from demos/ep006/capture.sh: ServerExample's server.py, killed from outside after
  13 s (status 137). Folio's notes are broken in two to fit. Left out: the server's two lines
  about its database and secrets, the end of its last line ("— Ctrl-C stops it"), and the line
  bash itself prints for a killed process ("line 5012: 760 Killed …").

  The session plays as the slide opens. No steps.
-->
<script lang="ts">
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import StepTerminal from '@geekpresent/core/components/StepTerminal.svelte';
	import { pace } from '$lib/pace';
	import type { TerminalInput } from '@geekpresent/core/utils/terminalCore';

	const lines: TerminalInput[] = [
		{ cmd: 'folio exec --secrets --vars server.vars \\\\' },
		{ cmd: '    --restart -- python3 server.py', cont: true },
		{ out: 'folio exec: 2026-12-15 14:19:22', tone: 'muted' },
		{ out: '  started python3 (pid 760)', tone: 'muted' },
		'server: log level info; listening on :8080',
		{ out: 'folio exec: 2026-12-15 14:19:35', tone: 'error' },
		{ out: '  python3 exited with status 137', tone: 'error' },
		{ out: '  after 13s; again in 1s', tone: 'error' },
		{ out: 'folio exec: 2026-12-15 14:19:36', tone: 'muted' },
		{ out: '  started python3 (pid 787)', tone: 'muted' },
		'server: log level info; listening on :8080'
	];
<\/script>

<Shot kicker="when it exits" title="<code>--restart</code>" size={110}>
	<div class="term">
		<StepTerminal
			{...pace}
			autoplay
			stopAt={[]}
			controls={false}
			title="🖥️ the server"
			style="font-size: 0.62em"
			{lines}
		/>
	</div>
	<ul class="points">
		<li>it crashes; Folio starts it again <br /><span class="dim">nothing is asked</span></li>
		<li>
			it keeps failing at once? <br /><span class="dim">each wait is longer, up to a minute</span>
		</li>
	</ul>
</Shot>

<Note>
	<p>For a server, add \`--restart\`.</p>
	<p>When the server crashes, Folio starts it again a second later. Nobody types anything.</p>
	<p>If it keeps failing, Folio waits longer each time, up to a minute.</p>
</Note>

<style>
	/* Tall enough for every line once the session has played (measured). */
	.term {
		height: 700px;
	}
	.term > :global(.terminal) {
		height: 100%;
	}
	.points {
		margin: 0;
		padding-left: 1.1em;
		font-size: 46px;
		line-height: 1.35;
	}
	.points li + li {
		margin-top: 14px;
	}
	.dim {
		color: var(--ep-dim);
		font-size: 40px;
	}
</style>
`,kh=`<!--
  5 · schedule — \`--every\` and \`--cron\` (MANUAL _Run it every so often: --every_: the first run at
  once, the wait starts when a run ends; _Run it at set times: --cron_: five fields, local time, a
  time that comes while a run is still going is skipped). Both commands are run in
  demos/ep006/capture.sh, with tiny stand-ins for sync.sh and backup.sh; the article shows their
  output.

  The slide builds with the Note's sections: --every as it opens; a Space brings --cron; the next
  brings what they share.
-->
<script>
	import Shot from '../Shot.svelte';
	import Note from '@geekpresent/core/components/Note.svelte';
	import Steps from '@geekpresent/core/components/Steps.svelte';
	import Fragment from '@geekpresent/core/components/Fragment.svelte';
<\/script>

<Shot kicker="on a schedule" title="<code>--every</code> <code>--cron</code>" size={92}>
	<Steps transition="fly" duration={0.5}>
		<div class="card">
			<div class="head">🔄 every so often</div>
			<pre>folio exec --secrets --vars sync.vars \\
    <b>--every 1h</b> -- ./sync.sh</pre>
			<div class="dim">now, then an hour after each run <i>ends</i></div>
		</div>
		<Fragment>
			<div class="card">
				<div class="head">🌙 at set times</div>
				<pre>folio exec --secrets --vars backup.vars \\
    <b>--cron '30 2 * * *'</b> -- ./backup.sh</pre>
				<div class="dim">every night at 2:30, written as in a crontab</div>
			</div>
		</Fragment>
		<Fragment>
			<div class="safe">
				<b>One run at a time.</b> <br />
				<span class="dim">And no secret in a crontab.</span>
			</div>
		</Fragment>
	</Steps>
</Shot>

<Note>
	<p>For a job that runs every so often, use \`--every\`.</p>
	<p>This one runs now, then an hour after each run ends.</p>
	<p><b>section 2</b></p>
	<p>For set times, use \`--cron\`, written as in a crontab.</p>
	<p>This one is every night at two thirty.</p>
	<p><b>section 3</b></p>
	<p>Either way, there is one run at a time, and no secret in the crontab.</p>
</Note>

<style>
	.card {
		margin-bottom: 40px;
		padding: 30px 34px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-radius: 18px;
	}
	.head {
		font-size: 52px;
		font-weight: 700;
	}
	pre {
		margin: 22px 0;
		font-family: 'Fira Code', monospace;
		font-size: 33px;
		line-height: 1.5;
	}
	pre b {
		color: var(--ep-accent);
	}
	.dim {
		color: var(--ep-dim);
		font-size: 40px;
	}
	.safe {
		padding: 26px 30px;
		background: var(--ep-panel);
		border: 2px solid var(--ep-line);
		border-left: 10px solid var(--ep-accent);
		border-radius: 14px;
		font-size: 46px;
		line-height: 1.35;
	}
</style>
`,xh=`<!--
  1 · title — the Folio mark, big, alone on the slide, as EP002 to EP005 open. The
  narration is the bridge from them: until now Folio ran a command once; now it runs it again.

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
		<div class="sub">keep it running</div>
	</div>
</EmptyPage>
<Note>
	<p>
		In the previous episodes, Folio gave an application the item values it needed, and ran it once.
	</p>
	<p>Now, let's keep the application running.</p>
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
`,_h=`<!-- 1 · alone: the problem slide's question, as its Drake meme (../../ep006-keep-it-running/
     alone.html: the author's choice of the meme's two frames). -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import drakeNo from '../../ep006-keep-it-running/alone.html/drake-no.png';
	import drakeYes from '../../ep006-keep-it-running/alone.html/drake-yes.png';
<\/script>

<SlideCard
	n={1}
	title="Nobody is there"
	kind="a crash at 3 am, a sync, a backup"
	caption="Who types the passphrase?"
>
	<div class="meme no">
		<img class="face" src={drakeNo} alt="Drake, turning it down" />
		<div class="pick">
			you stay up, and type it<br /><span class="sub">every hour, every night</span>
		</div>
	</div>
	<div class="meme no">
		<img class="face" src={drakeNo} alt="Drake, turning it down" />
		<div class="pick">
			the secrets in the crontab<br /><span class="sub">plain text, again</span>
		</div>
	</div>
	<div class="meme yes">
		<img class="face" src={drakeYes} alt="Drake, pointing at it, pleased" />
		<div class="pick">
			you type it once<br /><span class="sub">and Folio runs it, again and again</span>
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
`,Sh=`<!-- 5 · detach: the detach slide's session, still (../../ep006-keep-it-running/detach.html). -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import Session from '../Session.svelte';

	const lines = [
		{ cmd: 'folio exec --secrets --vars server.vars \\\\' },
		{ cmd: '    --restart --detach \\\\', cont: true },
		{ cmd: '    --log ~/server.log \\\\', cont: true },
		{ cmd: '    --pid-file ~/server.pid \\\\', cont: true },
		{ cmd: '    -- python3 server.py', cont: true },
		'folio exec: runs in the background as pid 1610;',
		'  its output and notes go to ~/server.log.',
		'  To stop it: kill 1610',
		{ cmd: 'tail -n 1 ~/server.log' },
		'server: log level info; listening on :8080',
		{ cmd: 'kill "$(cat ~/server.pid)"' }
	];
<\/script>

<SlideCard
	n={5}
	title="<code>--detach</code>"
	size={64}
	kind="in the background"
	caption="Asks here, gives the prompt back.<br />Close the terminal: it goes on."
	captionSize={34}
>
	<Session title="🖥️ the server" size={25} {lines} />
</SlideCard>
`,Eh=`<!-- 7 · get it: EP006's get-it slide, the release QR code and Homebrew. -->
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
`,Th=`<!-- 2 · idea: the whole idea, the deck's own picture (../../ep006-keep-it-running/Once.svelte),
     all of it at once (its Fragments show outside a <Steps>). -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import Once from '../../ep006-keep-it-running/Once.svelte';
<\/script>

<SlideCard
	n={2}
	title="Ask once. Run again."
	size={60}
	kind="the whole idea"
	caption="The values stay in memory.<br />The passphrase is never kept."
	captionSize={34}
>
	<div class="pic"><Once /></div>
</SlideCard>

<style>
	.pic {
		width: 860px;
		margin: 0 auto;
		font-size: 27px;
	}
</style>
`,Nh=`<!-- 6 · limits: the limits slide (../../ep006-keep-it-running/limits.html). -->
<script>
	import SlideCard from '../SlideCard.svelte';
<\/script>

<SlideCard
	n={6}
	title="It lives in memory"
	size={64}
	kind="good to know"
	caption="Either way: start it again,<br />and type the passphrase, once."
	captionSize={38}
>
	<div class="row">
		<span class="icon">🔌</span>
		<div>a reboot ends it<br /><span class="dim">the values were only in memory</span></div>
	</div>
	<div class="row">
		<span class="icon">✏️</span>
		<div>a changed value<br /><span class="dim">does not reach a job already going</span></div>
	</div>
</SlideCard>

<style>
	.row {
		display: flex;
		align-items: center;
		gap: 30px;
		padding: 26px 32px;
		border: 2px solid var(--ep-line);
		border-radius: 16px;
		background: var(--ep-panel);
		font-size: 44px;
		font-weight: 700;
		line-height: 1.3;
	}
	.icon {
		font-size: 72px;
		line-height: 1;
	}
	.dim {
		color: var(--ep-dim);
		font-size: 34px;
		font-weight: 400;
	}
</style>
`,Ah=`<!-- 3 · restart: the restart slide's session, still (../../ep006-keep-it-running/restart.html). -->
<script>
	import SlideCard from '../SlideCard.svelte';
	import Session from '../Session.svelte';

	const lines = [
		{ cmd: 'folio exec --secrets --vars server.vars \\\\' },
		{ cmd: '    --restart -- python3 server.py', cont: true },
		{ out: 'folio exec: 2026-12-15 14:19:22', tone: 'muted' },
		{ out: '  started python3 (pid 760)', tone: 'muted' },
		'server: log level info; listening on :8080',
		{ out: 'folio exec: 2026-12-15 14:19:35', tone: 'error' },
		{ out: '  python3 exited with status 137', tone: 'error' },
		{ out: '  after 13s; again in 1s', tone: 'error' },
		{ out: 'folio exec: 2026-12-15 14:19:36', tone: 'muted' },
		{ out: '  started python3 (pid 787)', tone: 'muted' },
		'server: log level info; listening on :8080'
	];
<\/script>

<SlideCard
	n={3}
	title="<code>--restart</code>"
	size={64}
	kind="when it exits"
	caption="It crashes; Folio starts it again.<br />Nothing is asked."
	captionSize={34}
>
	<Session title="🖥️ the server" size={25} {lines} />
</SlideCard>
`,Ph=`<!-- 4 · schedule: the schedule slide's two commands (../../ep006-keep-it-running/schedule.html). -->
<script>
	import SlideCard from '../SlideCard.svelte';
<\/script>

<SlideCard
	n={4}
	title="<code>--every</code> <code>--cron</code>"
	size={60}
	kind="on a schedule"
	caption="One run at a time.<br />And no secret in a crontab."
	captionSize={36}
>
	<div class="card">
		<div class="head">🔄 every so often</div>
		<pre>folio exec --secrets --vars sync.vars \\
    <b>--every 1h</b> -- ./sync.sh</pre>
		<div class="dim">now, then an hour after each run <i>ends</i></div>
	</div>
	<div class="card">
		<div class="head">🌙 at set times</div>
		<pre>folio exec --secrets --vars backup.vars \\
    <b>--cron '30 2 * * *'</b> -- ./backup.sh</pre>
		<div class="dim">every night at 2:30, written as in a crontab</div>
	</div>
</SlideCard>

<style>
	.card {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 22px 26px;
		border: 2px solid var(--ep-line);
		border-radius: 16px;
		background: var(--ep-panel);
	}
	.head {
		font-size: 32px;
		font-weight: 700;
	}
	pre {
		margin: 0;
		color: var(--ep-fg);
		font:
			24px 'Fira Code',
			monospace;
		white-space: pre;
	}
	pre b {
		color: var(--ep-accent);
	}
	.dim {
		color: var(--ep-dim);
		font-size: 26px;
	}
</style>
`,Ch=Object.assign({"/src/routes/_handout/[deck].html/+page.svelte":td,"/src/routes/ep001-envfolio-intro/anywhere.html/+page.svelte":ed,"/src/routes/ep001-envfolio-intro/exec-multiple.html/+page.svelte":nd,"/src/routes/ep001-envfolio-intro/exec.html/+page.svelte":sd,"/src/routes/ep001-envfolio-intro/get-it.html/+page.svelte":od,"/src/routes/ep001-envfolio-intro/meet.html/+page.svelte":ad,"/src/routes/ep001-envfolio-intro/problem.html/+page.svelte":rd,"/src/routes/ep001-envfolio-intro/spread.html/+page.svelte":id,"/src/routes/ep001-envfolio-intro/texts-and-secrets.html/+page.svelte":ld,"/src/routes/ep001-envfolio-intro/trust.html/+page.svelte":cd,"/src/routes/ep001-envfolio-intro/vars.html/+page.svelte":pd,"/src/routes/ep002-by-design/clipboard.html/+page.svelte":dd,"/src/routes/ep002-by-design/get-it.html/+page.svelte":hd,"/src/routes/ep002-by-design/key.html/+page.svelte":ud,"/src/routes/ep002-by-design/names.html/+page.svelte":md,"/src/routes/ep002-by-design/portable.html/+page.svelte":vd,"/src/routes/ep002-by-design/readable.html/+page.svelte":fd,"/src/routes/ep002-by-design/script.html/+page.svelte":gd,"/src/routes/ep002-by-design/secure.html/+page.svelte":bd,"/src/routes/ep002-by-design/start.html/+page.svelte":yd,"/src/routes/ep002-by-design/store.html/+page.svelte":wd,"/src/routes/ep002-by-design/three-ways.html/+page.svelte":kd,"/src/routes/ep002-by-design/title.html/+page.svelte":xd,"/src/routes/ep002-by-design/vars.html/+page.svelte":_d,"/src/routes/ep003-get-started/exec.html/+page.svelte":Sd,"/src/routes/ep003-get-started/get-it.html/+page.svelte":Ed,"/src/routes/ep003-get-started/init.html/+page.svelte":Td,"/src/routes/ep003-get-started/insert.html/+page.svelte":Nd,"/src/routes/ep003-get-started/install.html/+page.svelte":Ad,"/src/routes/ep003-get-started/ls.html/+page.svelte":Pd,"/src/routes/ep003-get-started/more.html/+page.svelte":Cd,"/src/routes/ep003-get-started/shell.html/+page.svelte":Md,"/src/routes/ep003-get-started/start.html/+page.svelte":Dd,"/src/routes/ep003-get-started/title.html/+page.svelte":zd,"/src/routes/ep004-app-config/check.html/+page.svelte":Fd,"/src/routes/ep004-app-config/contract.html/+page.svelte":Rd,"/src/routes/ep004-app-config/env.html/+page.svelte":Od,"/src/routes/ep004-app-config/examples.html/+page.svelte":Ld,"/src/routes/ep004-app-config/get-it.html/+page.svelte":$d,"/src/routes/ep004-app-config/run.html/+page.svelte":Id,"/src/routes/ep004-app-config/title.html/+page.svelte":Hd,"/src/routes/ep004-app-config/where.html/+page.svelte":Bd,"/src/routes/ep004-slide-cards/after.html/+page.svelte":Kd,"/src/routes/ep004-slide-cards/before.html/+page.svelte":qd,"/src/routes/ep004-slide-cards/check.html/+page.svelte":jd,"/src/routes/ep004-slide-cards/contract.html/+page.svelte":Ud,"/src/routes/ep004-slide-cards/get-it.html/+page.svelte":Wd,"/src/routes/ep004-slide-cards/run.html/+page.svelte":Gd,"/src/routes/ep004-vars-cards/constant.html/+page.svelte":Vd,"/src/routes/ep004-vars-cards/env.html/+page.svelte":Yd,"/src/routes/ep004-vars-cards/first.html/+page.svelte":Qd,"/src/routes/ep004-vars-cards/folder.html/+page.svelte":Xd,"/src/routes/ep004-vars-cards/item.html/+page.svelte":Jd,"/src/routes/ep004-vars-cards/name.html/+page.svelte":Zd,"/src/routes/ep005-portable-store/elsewhere.html/+page.svelte":th,"/src/routes/ep005-portable-store/export.html/+page.svelte":eh,"/src/routes/ep005-portable-store/from.html/+page.svelte":nh,"/src/routes/ep005-portable-store/get-it.html/+page.svelte":sh,"/src/routes/ep005-portable-store/idea.html/+page.svelte":oh,"/src/routes/ep005-portable-store/inside.html/+page.svelte":ah,"/src/routes/ep005-portable-store/leaked.html/+page.svelte":rh,"/src/routes/ep005-portable-store/title.html/+page.svelte":ih,"/src/routes/ep005-slide-cards/elsewhere.html/+page.svelte":lh,"/src/routes/ep005-slide-cards/export.html/+page.svelte":ch,"/src/routes/ep005-slide-cards/from.html/+page.svelte":ph,"/src/routes/ep005-slide-cards/get-it.html/+page.svelte":dh,"/src/routes/ep005-slide-cards/idea.html/+page.svelte":hh,"/src/routes/ep005-slide-cards/inside.html/+page.svelte":uh,"/src/routes/ep005-slide-cards/leaked.html/+page.svelte":mh,"/src/routes/ep006-keep-it-running/alone.html/+page.svelte":vh,"/src/routes/ep006-keep-it-running/detach.html/+page.svelte":fh,"/src/routes/ep006-keep-it-running/get-it.html/+page.svelte":gh,"/src/routes/ep006-keep-it-running/idea.html/+page.svelte":bh,"/src/routes/ep006-keep-it-running/limits.html/+page.svelte":yh,"/src/routes/ep006-keep-it-running/restart.html/+page.svelte":wh,"/src/routes/ep006-keep-it-running/schedule.html/+page.svelte":kh,"/src/routes/ep006-keep-it-running/title.html/+page.svelte":xh,"/src/routes/ep006-slide-cards/alone.html/+page.svelte":_h,"/src/routes/ep006-slide-cards/detach.html/+page.svelte":Sh,"/src/routes/ep006-slide-cards/get-it.html/+page.svelte":Eh,"/src/routes/ep006-slide-cards/idea.html/+page.svelte":Th,"/src/routes/ep006-slide-cards/limits.html/+page.svelte":Nh,"/src/routes/ep006-slide-cards/restart.html/+page.svelte":Ah,"/src/routes/ep006-slide-cards/schedule.html/+page.svelte":Ph}),Mh=Xp(Ch);function Dh(n,e){var o;return((o=Mh[n])==null?void 0:o[e])??""}function Oi(n,e){return(e??[]).map((o,r)=>({path:o.path,title:o.title,text:Dh(n,o.path),number:r+1}))}const Gs=$e(!1),Vs=$e(!1),Li=$e(0),$i=$e(0);let oo;const Ii=5e3;function wa(n=Ii){Gs.set(!0),oo&&clearTimeout(oo),oo=setTimeout(()=>{Gs.set(!1),oo=void 0},n)}function Hi(){Gs.set(!1),Vs.set(!1),oo&&(clearTimeout(oo),oo=void 0)}function Wr(){Vs.set(!0)}function os(){Vs.set(!1)}function Bi(){const n=!ve(Vs);return Vs.set(n),n}function $n(n=Ii){ve(Gs)&&wa(n)}function zh(){Li.update(n=>n+1),wa()}function Fh(){$i.update(n=>n+1),wa()}const Xa="return",Ki=",",Rh=/^[A-Za-z0-9][A-Za-z0-9._-]*$/;function To(n){return typeof n!="string"||n.length===0||n.length>128||n.includes("..")?!1:Rh.test(n)}function pr(n){if(typeof n!="string"||!n.trim())return[];let e=n.trim();try{e.includes("%")&&(e=decodeURIComponent(e))}catch{}return e.split(Ki).map(o=>o.trim()).filter(To)}function qi(n){return!Array.isArray(n)||!n.length?"":n.filter(To).join(Ki)}function ji(n){return n?pr(n.get(Xa)):[]}function Ui(n){const e=typeof n=="string"?n.trim():"";return e?`gp-catalog-return:${e}`:"gp-catalog-return"}function Gr(n,e){return!n||!To(n)?!1:!(Array.isArray(e)?e:[]).some(r=>r&&r.path===n)}function Oh(n,e,o,r=null){const a=ji(n);if(!o)return a;try{const i=pr(o.getItem(Ui(e)));return a.length?i.length?Wi(i,a,r):a:i}catch{return a}}function Wi(n,e,o=null){const r=Array.isArray(n)?n.filter(To):[],a=Array.isArray(e)?e.filter(To):[];if(!a.length)return r;if(!r.length||a.length>=r.length&&r.every((i,l)=>a[l]===i))return a;if(r.length>a.length){const i=r.length-a.length;if(a.every((l,g)=>r[i+g]===l))return r}if(o){const i=[];for(const l of r)if(Gr(l,o))i.push(l);else break;if(i.length&&a.every(l=>!Gr(l,o))&&!i.every((l,g)=>a[g]===l))return[...i,...a]}return a}function Lh(n,e,o,r=null){var i;if(!o)return;const a=ji(n);if(a.length)try{const l=Ui(e);let g=[];try{g=pr(((i=o.getItem)==null?void 0:i.call(o,l))??null)}catch{g=[]}const m=Wi(g,a,r);o.setItem(l,qi(m))}catch{}}function Gi(n,e){if(!n||n.includes(`${Xa}=`))return n;const o=Array.isArray(e)?qi(e):e&&To(e)?e:"";if(!o)return n;const r=n.includes("?")?"&":"?";return`${n}${r}${Xa}=${encodeURIComponent(o)}`}function $h(n,e){const o=r=>r?Gi(r,e):void 0;return{first:o(n.first),last:o(n.last),prev:o(n.prev),next:o(n.next)}}var Ih=S('<div id="article" class="svelte-1y00a4v"><a class="svelte-1y00a4v"> </a></div>'),Hh=S('<span class="snippet svelte-1y00a4v"> </span>'),Bh=S('<li><a class="svelte-1y00a4v"><span class="hit-title svelte-1y00a4v"> </span> <!></a></li>'),Kh=S('<ol class="results svelte-1y00a4v" aria-label="Search results"></ol>'),qh=S('<p class="no-matches svelte-1y00a4v" role="status"> </p>'),jh=S('<li><a class="svelte-1y00a4v"> </a></li>'),Uh=S('<ol class="svelte-1y00a4v"></ol>'),Wh=S('<div class="content svelte-1y00a4v"><div class="head svelte-1y00a4v"><!> <input class="search svelte-1y00a4v" type="search" placeholder="Search slides…" aria-label="Search slides"/></div> <div class="scroll svelte-1y00a4v"><!></div></div>'),Gh=S("<div><!> <!></div>");function Vh(n,e){Ue(e,!1);const o=()=>mt(rr,"$page",a),r=()=>mt(q,"$isContentVisible",a),[a,i]=Hn(),l=c(),g=c(),m=c(),A=c(),y=c(),G=c(),O=c();let F=v(e,"pages",24,()=>[]),E=v(e,"deck",8,""),M=v(e,"docs",8,null),B=v(e,"returnTo",8,null);function I($){return Gi(`./${$}`,B())}let D=c(""),z=c(-1),nt=c("");function X($){s(z,Ri(t(z)<0?t(O):t(z),$,t(G).length))}function at(){var ot;const $=t(z)<0&&t(y)?0:t(z),L=(ot=t(j))==null?void 0:ot.querySelectorAll(".scroll ol li a"),Y=L==null?void 0:L[$];return Y?(Y.click(),_(),!0):!1}function st($){return $.key==="ArrowDown"?(X(1),!0):$.key==="ArrowUp"?(X(-1),!0):$.key==="Enter"?at():!1}let kt=v(e,"article",8,!1),tt=v(e,"bar",8,!1),C=v(e,"articleText",8,"View as article"),U=v(e,"articleHref",8,"../text.html"),j=c(),q=$e(!1);const w=Li.subscribe($=>{$>0&&q.set(!0)});function k(){q.update($=>!$)}function _(){q.update($=>!1)}function T(){t(y)?s(D,""):_()}function ft($){if(r()){if($.key==="Escape"){$.preventDefault(),T();return}st($)&&$.preventDefault()}}function _t($){if($.stopPropagation(),$.key==="Escape"){$.preventDefault(),T();return}st($)&&$.preventDefault()}function et($){$.focus()}function gt($,L){const Y=ot=>{ot&&typeof $.scrollIntoView=="function"&&$.scrollIntoView({block:"nearest"})};return Y(L),{update:Y}}function R($){t(j)&&!t(j).contains($.target)&&_()}Jn(()=>{window.addEventListener("keydown",ft),document.addEventListener("click",R)}),is(()=>{w(),window.removeEventListener("keydown",ft),document.removeEventListener("click",R)}),x(()=>Z(F()),()=>{s(l,No(F()))}),x(()=>o(),()=>{s(g,Ip(o().url.pathname))}),x(()=>(Z(M()),Z(E()),t(l)),()=>{s(m,M()??Oi(E(),t(l)))}),x(()=>(t(m),t(D)),()=>{s(A,Fi(t(m),t(D)))}),x(()=>t(D),()=>{s(y,t(D).trim().length>0)}),x(()=>(t(y),t(A),t(l)),()=>{s(G,t(y)?t(A):t(l))}),x(()=>(t(D),t(nt)),()=>{t(D)!==t(nt)&&(s(nt,t(D)),s(z,-1))}),x(()=>(t(y),t(l),t(g)),()=>{s(O,t(y)?-1:t(l).findIndex($=>$.path===t(g)))}),zn(),_n();var pt=Gh();let vt;var ht=h(pt);jn(ht,{chrome:!0,text:"Table of Contents",hoverText:"Table of Contents",mnemonic:"T",get isSelected(){return r()},$$events:{click:k}});var lt=d(ht,2);{var dt=$=>{var L=Wh(),Y=h(L),ot=h(Y);{var At=bt=>{var yt=Ih(),$t=h(yt),Qt=h($t,!0);p($t),p(yt),W(()=>{H($t,"href",U()),xt(Qt,C())}),f(bt,yt)};K(ot,bt=>{kt()&&bt(At)})}var Dt=d(ot,2);rs(Dt),ao(()=>Ns(Dt,()=>t(D),bt=>s(D,bt))),ao(()=>Q("keydown",Dt,_t)),wo(Dt,bt=>et==null?void 0:et(bt)),p(Y);var se=d(Y,2),Ht=h(se);{var St=bt=>{var yt=mn(),$t=Ut(yt);{var Qt=Rt=>{var pe=Kh();In(pe,5,()=>t(A),ys,(de,re,fe)=>{let ke=()=>t(re).path,en=()=>t(re).title,vn=()=>t(re).snippet;var zt=Bh();let Ye;var Ie=h(zt),Sn=h(Ie),cs=h(Sn,!0);p(Sn);var ge=d(Sn,2);{var xe=En=>{var Pn=Hh(),fn=h(Pn,!0);p(Pn),W(()=>xt(fn,vn())),f(En,Pn)};K(ge,En=>{vn()&&En(xe)})}p(Ie),wo(Ie,(En,Pn)=>gt==null?void 0:gt(En,Pn),()=>fe===t(z)),p(zt),W(En=>{Ye=Pt(zt,1,"svelte-1y00a4v",null,Ye,{current:ke()===t(g),selected:fe===t(z)}),H(Ie,"href",En),H(Ie,"aria-current",ke()===t(g)?"page":void 0),xt(cs,en())},[()=>(ke(),rt(()=>I(ke())))]),f(de,zt)}),p(pe),f(Rt,pe)},Vt=Rt=>{var pe=qh(),de=h(pe);p(pe),W(re=>xt(de,`No slides match “${re??""}”.`),[()=>(t(D),rt(()=>t(D).trim()))]),f(Rt,pe)};K($t,Rt=>{t(A),rt(()=>t(A).length)?Rt(Qt):Rt(Vt,-1)})}f(bt,yt)},Et=bt=>{var yt=Uh();In(yt,5,()=>t(l),ys,($t,Qt,Vt)=>{let Rt=()=>t(Qt).path,pe=()=>t(Qt).title;var de=jh();let re;var fe=h(de),ke=h(fe,!0);p(fe),wo(fe,(en,vn)=>gt==null?void 0:gt(en,vn),()=>t(z)<0?Rt()===t(g):Vt===t(z)),p(de),W(en=>{re=Pt(de,1,"svelte-1y00a4v",null,re,{current:Rt()===t(g),selected:Vt===t(z)}),H(fe,"href",en),H(fe,"aria-current",Rt()===t(g)?"page":void 0),xt(ke,pe())},[()=>(Rt(),rt(()=>I(Rt())))]),f($t,de)}),p(yt),f(bt,yt)};K(Ht,bt=>{t(y)?bt(St):bt(Et,-1)})}p(se),p(L),f($,L)};K(lt,$=>{r()&&$(dt)})}p(pt),Ne(pt,$=>s(j,$),()=>t(j)),W(()=>vt=Pt(pt,1,"toc gp-chrome no-print svelte-1y00a4v",null,vt,{expanded:r(),bar:tt()})),f(n,pt),We(),i()}const Ts=$e(!1),Yh=$e(!1),Is=$e(!1),Qh="/__geekpresent/page-add",Xh="/__geekpresent/page-remove",Jh="/__geekpresent/page-duplicate",Zh="/__geekpresent/page-rename",tu="/__geekpresent/page-refs";async function ka(n,e){let o;try{o=await fetch(n,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(e)})}catch{return{error:"network error — is the dev server running?"}}let r={};try{r=await o.json()}catch{r={error:o.ok?"empty response":`HTTP ${o.status}`}}return o.ok?{ok:!0,...r}:{error:r.error||`HTTP ${o.status}`}}async function eu(n){return ka(Qh,{deck:n.deck,path:n.path,title:n.title,template:n.template,after:n.after??null})}async function nu(n){return ka(Xh,{deck:n.deck,path:n.path,deleteFiles:!!n.deleteFiles})}async function su(n){return ka(Jh,n)}async function ou(n){return ka(Zh,n)}async function au(n,e){try{const o=await fetch(`${tu}?deck=${encodeURIComponent(n)}&path=${encodeURIComponent(e)}`);if(!o.ok)return[];const r=await o.json();return Array.isArray(r.refs)?r.refs:[]}catch{return[]}}const Vi=/^[a-z0-9][a-z0-9-]*$/;function Ra(n){const e=String(n??"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").replace(/-+/g,"-");return!e||!Vi.test(e)?"slide":e.length>48?e.slice(0,48).replace(/-+$/,"")||"slide":e}function ru(n){let e=String(n??"").trim().toLowerCase();if(!e||e.includes("/")||e.includes("\\")||e.includes(".."))return null;e=e.replace(/^\.+/,""),e.endsWith(".html")||(e=e.replace(/\.html?$/i,""),e=`${e}.html`);const o=e.replace(/\.html$/i,"");return Vi.test(o)?`${o}.html`:null}function Jo(n,e=0){return Number.isFinite(n)?n:e}function Vr(n,e,o,r){const a=Jo(n),i=Jo(e),l=Jo(o),g=Jo(r);return a<=0||i<=0||l<=0||g<=0?0:Math.min(a/l,i/g)}function iu(n,e){return No(Array.isArray(n)?n:[]).map((r,a)=>({number:a+1,path:r.path,title:r.title,src:`./${r.path}?clean`,isCurrent:r.path===e}))}function lu(n,e){const o=Array.isArray(n)?n:[],r=(typeof e=="string"?e:"").trim().toLowerCase();return r?o.filter(a=>{if(!a)return!1;const i=typeof a.title=="string"?a.title:"",l=typeof a.path=="string"?a.path:"",g=l.replace(/\.html$/i,""),m=String(a.number??"");return i.toLowerCase().includes(r)||l.toLowerCase().includes(r)||g.toLowerCase().includes(r)||m.includes(r)}):o}function dr(n){const e=n;return e?e.isContentEditable?!0:/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName??""):!1}function cu(n,e){return n.ctrlKey||n.metaKey||n.altKey||dr(n.target)?"ignore":n.key==="Escape"?e?"close":"ignore":n.defaultPrevented?"ignore":n.key==="o"||n.key==="O"?e?"close":"open":"ignore"}function pu(n,e){const o=new Set;for(const r of n)Number.isFinite(r)&&o.add(r);return Number.isFinite(e)&&e>0&&o.add(e),o}function du(n,e){return e?e.bottom<n.top?"above":e.top>n.bottom?"below":"visible":"unknown"}function hu(n,e=1){if(n.length===0)return 1;const o=n[0];let r=0;for(const a of n){if(Math.abs(a-o)>e)break;r++}return Math.max(1,r)}function uu(n,e){return!Number.isFinite(n)||!Number.isFinite(e)||e<=0?1:Math.max(1,Math.floor(n/e))}function mu(n,e,o,r,a){if(e<=0)return 0;const i=Math.max(1,o),l=Math.max(1,r);switch(a){case"left":return Math.min(e,Math.max(1,n-1));case"right":return Math.min(e,Math.max(1,n+1));case"up":return Math.min(e,Math.max(1,n-i));case"down":return Math.min(e,Math.max(1,n+i));case"pageUp":return Math.min(e,Math.max(1,n-i*l));case"pageDown":return Math.min(e,Math.max(1,n+i*l));case"first":return 1;case"last":return e}}function vu(n){if(n.ctrlKey||n.metaKey||n.altKey||dr(n.target))return"ignore";switch(n.key){case"ArrowLeft":return"left";case"ArrowRight":return"right";case"ArrowUp":return"up";case"ArrowDown":return"down";case"Home":return"first";case"End":return"last";case"PageUp":return"pageUp";case"PageDown":return"pageDown";case"Enter":return"commit";case" ":case"Spacebar":return"toCurrent";default:return"ignore"}}var fu=S('<button type="button" class="status-open svelte-1le0vsx">Open</button>'),gu=S("<span> <!></span>"),bu=S('<span class="current-arrow svelte-1le0vsx" aria-hidden="true">▲</span>'),yu=S('<span class="current-arrow svelte-1le0vsx" aria-hidden="true">▼</span>'),wu=S(`<button type="button" title="Scroll to the slide you're on"><!>CURRENT</button>`),ku=S('<button type="button" class="edit-btn add-head-btn svelte-1le0vsx" title="Add a slide at the end of the deck">ADD</button>'),xu=S('<kbd class="edit-kbd svelte-1le0vsx">E</kbd>'),_u=S('ADD · + between · ✎ rename · ⧉ duplicate · × remove · <kbd class="svelte-1le0vsx">E</kbd> done · <kbd class="svelte-1le0vsx">Esc</kbd>',1),Su=S('arrows move · <kbd class="svelte-1le0vsx">Tab</kbd> filter · <kbd class="svelte-1le0vsx">↵</kbd> select · <kbd class="svelte-1le0vsx">Space</kbd> current · <kbd class="svelte-1le0vsx">Esc</kbd>',1),Eu=S('<option class="svelte-1le0vsx"> </option>'),Tu=S('<label class="svelte-1le0vsx"><span class="svelte-1le0vsx">Template</span> <select class="svelte-1le0vsx"><option class="svelte-1le0vsx">ContentPage</option><option class="svelte-1le0vsx">TitlePage</option></select></label> <label class="svelte-1le0vsx"><span class="svelte-1le0vsx">After</span> <select class="svelte-1le0vsx"><option class="svelte-1le0vsx">(end of deck)</option><!></select></label>',1),Nu=S('<p class="add-form-note svelte-1le0vsx">A new path moves the folder and rewrites links to it under <code class="svelte-1le0vsx">src/routes</code>.</p>'),Au=S('<label class="add-form-check svelte-1le0vsx"><input type="checkbox" class="svelte-1le0vsx"/> <span class="svelte-1le0vsx"> </span></label>'),Pu=S('<div class="add-form-wrap svelte-1le0vsx"><form class="add-form svelte-1le0vsx"><div class="add-form-title svelte-1le0vsx"><!></div> <label class="svelte-1le0vsx"><span class="svelte-1le0vsx">Title</span> <input type="text" placeholder="My new slide" class="svelte-1le0vsx"/></label> <label class="svelte-1le0vsx"><span class="svelte-1le0vsx">Path</span> <input type="text" placeholder="my-new-slide.html" spellcheck="false" class="svelte-1le0vsx"/></label> <!> <!> <div class="add-form-actions svelte-1le0vsx"><button type="button" class="form-btn ghost svelte-1le0vsx">Cancel</button> <button type="submit" class="form-btn svelte-1le0vsx"> </button></div></form></div>'),Cu=S(' <code class="svelte-1le0vsx"> </code>',1),Mu=S("Still linked from: <!> — those links will break.",1),Du=S(`<div class="add-form-wrap svelte-1le0vsx"><div class="add-form remove-dialog svelte-1le0vsx" role="alertdialog"><div class="add-form-title svelte-1le0vsx"> </div> <p class="add-form-note svelte-1le0vsx"><b class="svelte-1le0vsx">Unlist</b> drops it from <code class="svelte-1le0vsx">pages.ts</code> and keeps the folder. <b class="svelte-1le0vsx">Delete files</b> also removes the folder and everything in it — files git
					does not track cannot be recovered.</p> <p class="add-form-note refs svelte-1le0vsx"><!></p> <div class="add-form-actions svelte-1le0vsx"><button type="button" class="form-btn ghost svelte-1le0vsx">Cancel</button> <button type="button" class="form-btn svelte-1le0vsx">Unlist</button> <button type="button" class="form-btn danger svelte-1le0vsx">Delete files</button></div></div></div>`),zu=S('<p class="no-matches svelte-1le0vsx" role="status"> </p>'),Fu=S('<iframe class="frame svelte-1le0vsx" tabindex="-1" loading="lazy"></iframe>'),Ru=S('<span class="card svelte-1le0vsx"> </span>'),Ou=S('<span class="path-line svelte-1le0vsx"> </span>'),Lu=S('<span class="tile-tools svelte-1le0vsx"><button type="button" class="tile-tool tile-rename svelte-1le0vsx" title="Rename (title and/or path)">✎</button> <button type="button" class="tile-tool tile-duplicate svelte-1le0vsx" title="Duplicate">⧉</button> <button type="button" class="tile-tool tile-remove svelte-1le0vsx" title="Remove (unlist or delete)">×</button></span> <button type="button" class="gutter-add svelte-1le0vsx" title="Add slide after this one">+</button>',1),$u=S('<div class="tile-wrap svelte-1le0vsx"><button type="button"><span class="shot svelte-1le0vsx"><!></span> <span class="label svelte-1le0vsx"><span class="num svelte-1le0vsx"> </span> <span class="name svelte-1le0vsx"> </span></span> <!></button> <!></div>'),Iu=S("<div></div>"),Hu=S('<div role="presentation"><div class="head svelte-1le0vsx"><span class="head-title svelte-1le0vsx"> </span> <span class="head-count svelte-1le0vsx"><!></span> <input class="search svelte-1le0vsx" type="search" placeholder="Filter title, file, #…" aria-label="Filter overview by title, file name, or page number"/> <!> <span class="head-actions svelte-1le0vsx"><!> <!> <button type="button" aria-keyshortcuts="e"> <!></button> <span class="head-hint svelte-1le0vsx"><!></span></span></div> <!> <!> <!></div>');function Yr(n,e){Ue(e,!1);const o=()=>mt(Is,"$overviewEditMode",i),r=()=>mt(Yh,"$canEditDeck",i),a=()=>mt(Ts,"$overviewOpen",i),[i,l]=Hn(),g=c(),m=c(),A=c(),y=c(),G=c();let O=v(e,"pages",24,()=>[]),F=v(e,"width",8,1920),E=v(e,"height",8,1080),M=v(e,"currentPath",8,""),B=v(e,"deck",8,""),I=v(e,"present",8,!1);const D=ga();let z=c(""),nt=c(),X=c(new Set),at=c(!1),st=c([]),kt=c([]),tt=c(),C=c();const U=new Map;let j=c("unknown");function q(){if(!t(tt)){s(j,"unknown");return}const N=U.get(t(y));s(j,du(t(tt).getBoundingClientRect(),N?N.getBoundingClientRect():null))}let w;function k(){w==null&&(w=requestAnimationFrame(()=>{w=void 0,q()}))}function _(){var N;(N=U.get(t(y)))==null||N.scrollIntoView({block:"center",behavior:"smooth"})}let T=c(0);function ft(N){var it;(it=U.get(N))==null||it.focus()}function _t(N=t(T)){var it;return N>0&&t(m).some(Ft=>Ft.number===N)?N:t(y)>0&&t(m).some(Ft=>Ft.number===t(y))?t(y):((it=t(m)[0])==null?void 0:it.number)??0}function et(){var N,it,Ft;(N=t(nt))==null||N.focus(),(Ft=(it=t(nt))==null?void 0:it.select)==null||Ft.call(it)}function gt(N){if(N.stopPropagation(),N.key==="Tab"){N.preventDefault();const it=_t();it>0&&(s(T,it),So().then(()=>ft(it)));return}if(N.key==="Escape"){if(N.preventDefault(),t(A)){s(z,"");return}if(t(ht)){xe();return}if(o()){fe();return}re()}}function R(){return hu(t(m).map(N=>{var it;return((it=U.get(N.number))==null?void 0:it.getBoundingClientRect().top)??0}))}function pt(N){var Xe,Je;if(!t(tt)||t(m).length===0)return 1;const it=(Xe=U.get(t(m)[0].number))==null?void 0:Xe.getBoundingClientRect().top,Ft=t(m)[N],Gt=Ft?(Je=U.get(Ft.number))==null?void 0:Je.getBoundingClientRect().top:void 0,he=it!=null&&Gt!=null?Gt-it:0;return uu(t(tt).getBoundingClientRect().height,he)}function vt(N){var Je;if(N.key==="Tab"){N.preventDefault(),N.stopPropagation(),et();return}const it=vu(N);if(it==="ignore"||t(m).length===0)return;if(N.preventDefault(),N.stopPropagation(),it==="commit"){const ln=t(m).find(ts=>ts.number===t(T))??t(m)[0];ln&&Un(ln.path,ln.number);return}if(it==="toCurrent"){t(y)>0&&t(m).some(ln=>ln.number===t(y))&&(s(T,t(y)),ft(t(T)));return}const Ft=t(m).findIndex(ln=>ln.number===t(T)),Gt=Ft>=0?Ft+1:1,he=R(),Xe=mu(Gt,t(m).length,he,pt(he),it);s(T,((Je=t(m)[Xe-1])==null?void 0:Je.number)??0),ft(t(T))}let ht=c(!1),lt=c("add"),dt=c(""),$=c(null),L=c([]),Y=c(!1),ot=c(""),At=c(""),Dt=c("content"),se=c(""),Ht=c(!1),St=c(!1),Et=c(""),bt=c("info"),yt=c(""),$t=c(!0),Qt=c(""),Vt=c(""),Rt;function pe(N,it){var Ft;return N.dataset.tile=String(it),U.set(it,N),(Ft=t(C))==null||Ft.observe(N),{destroy(){var Gt;U.delete(it),(Gt=t(C))==null||Gt.unobserve(N)}}}function de(){if(!(typeof IntersectionObserver>"u"||t(C))){s(C,new IntersectionObserver(N=>{var Ft;let it=!1;for(const Gt of N){if(!Gt.isIntersecting)continue;const he=Number(Gt.target.dataset.tile);Number.isFinite(he)&&!t(X).has(he)&&(t(X).add(he),it=!0),(Ft=t(C))==null||Ft.unobserve(Gt.target)}it&&s(X,new Set(t(X)))},{root:t(tt)??null,rootMargin:"400px 0px"}));for(const N of U.values())t(C).observe(N)}}function re(){s(ht,!1),s($,null),Is.set(!1),s(Et,""),s(yt,""),s(z,""),Ts.set(!1)}function fe(){s(ht,!1),s($,null),s(Et,""),s(yt,""),Is.set(!1)}function ke(){s(Qt,"NOT ALLOWED"),s(Vt,"Edit deck only works in vite dev — a static host has no source tree."),Rt&&clearTimeout(Rt),Rt=setTimeout(()=>{s(Qt,""),s(Vt,"")},2600)}function en(){if(!r()){ke();return}o()?fe():(Is.set(!0),s(Et,""))}function vn(N=""){if(!r()){ke();return}o()||Is.set(!0),s(lt,"add"),s(dt,""),s($,null),s(ot,""),s(At,"slide.html"),s(Dt,"content"),s(se,N),s(Ht,!1),s($t,!0),s(yt,""),s(ht,!0),s(Et,"")}function zt(N,it){if(!r()){ke();return}s(lt,"rename"),s(dt,N),s($,null),s(ot,it),s(At,N),s(Ht,!0),s(yt,""),s(ht,!0),s(Et,"")}function Ye(N,it){if(!r()){ke();return}s(lt,"duplicate"),s(dt,N),s($,null),s(ot,`${it} (copy)`),s(At,`${Ra(t(ot))}.html`),s(Ht,!1),s($t,!0),s(yt,""),s(ht,!0),s(Et,"")}function Ie(){t(lt)==="rename"?cs():t(lt)==="duplicate"?ge():En()}function Sn(){if(!r())return ke(),null;if(!B())return s(bt,"error"),s(Et,"No deck name — cannot write pages.ts."),null;const N=ru(t(At));if(!N)return s(bt,"error"),s(Et,"Path must look like my-slide.html (lowercase, hyphens)."),null;const it=t(ot).trim();return it?{path:N,title:it}:(s(bt,"error"),s(Et,"Title is required."),null)}async function cs(){var he;const N=Sn();if(!N)return;const it=t(dt);s(St,!0),s(bt,"info"),s(Et,"Renaming…");const Ft=await ou({deck:B(),path:it,newPath:N.path,title:N.title});if(s(St,!1),Ft.error){s(bt,"error"),s(Et,Ft.error);return}if(s(ht,!1),N.path!==it&&it===M()){Un(N.path,t(y));return}const Gt=((he=Ft.updated)==null?void 0:he.length)??0;s(bt,"ok"),s(Et,N.path===it?`Renamed ${it}`:`Renamed ${it} → ${N.path}${Gt?` · links updated in ${Gt} file${Gt===1?"":"s"}`:""}`)}async function ge(){var Xe;const N=Sn();if(!N)return;const it=t($t),Ft=t(dt);s(St,!0),s(bt,"info"),s(Et,"Duplicating…");const Gt=await su({deck:B(),path:Ft,newPath:N.path,title:N.title});if(s(St,!1),Gt.error){s(bt,"error"),s(Et,Gt.error);return}s(ht,!1);const he=(((Xe=t(g).find(Je=>Je.path===Ft))==null?void 0:Xe.number)??t(y))+1;if(it){Un(N.path,he);return}s(bt,"ok"),s(Et,`Duplicated ${Ft} → ${N.path}`),s(yt,N.path)}function xe(){s(ht,!1),s(Et,"")}async function En(){const N=Sn();if(!N)return;const{path:it,title:Ft}=N,Gt=t($t);s(St,!0),s(bt,"info"),s(Et,"Adding…");const he=await eu({deck:B(),path:it,title:Ft,template:t(Dt),after:t(se)||null});if(s(St,!1),he.error){s(bt,"error"),s(Et,he.error);return}if(s(ht,!1),Gt){Un(it,t(y)+1);return}s(bt,"ok"),s(Et,`Added ${it}`),s(yt,it)}function Pn(){if(!t(yt))return;const N=t(yt);s(yt,""),Un(N,t(y)+1)}async function fn(N,it){var Gt;if(!r()){ke();return}if(!B()){s(bt,"error"),s(Et,"No deck name — cannot write pages.ts.");return}s(ht,!1),s(Et,""),s($,{path:N,title:it}),s(L,[]),s(Y,!0);const Ft=await au(B(),N);((Gt=t($))==null?void 0:Gt.path)===N&&(s(L,Ft),s(Y,!1))}function Qe(){s($,null)}async function ps(N){if(!t($))return;const{path:it}=t($);s(St,!0),s(bt,"info"),s(Et,N?"Deleting…":"Removing…");const Ft=await nu({deck:B(),path:it,deleteFiles:N});if(s(St,!1),Ft.error){s(bt,"error"),s(Et,Ft.error);return}if(s($,null),N&&it===M()){const Gt=t(g).findIndex(Xe=>Xe.path===it),he=t(g)[Gt+1]??t(g)[Gt-1];if(he){Un(he.path,he.number);return}}s(bt,"ok"),s(Et,N?`Deleted ${it} — waiting for reload…`:`Removed ${it} from the deck — waiting for reload…`)}function Un(N,it){Ts.set(!1),Is.set(!1),s(ht,!1),s($,null);const Ft=t(y)>0&&it<t(y)?"back":"forward";Eo(`./${N}${I()?"?present":""}`,{viewTransitions:D,kind:"slide",direction:Ft})}function As(N){if(N.key==="Escape"&&a()&&!N.ctrlKey&&!N.metaKey&&!N.altKey){if(t(ht)){N.preventDefault(),xe();return}if(t($)){N.preventDefault(),Qe();return}if(o()){N.preventDefault(),fe();return}if(t(A)){N.preventDefault(),s(z,"");return}}if(a()&&!N.ctrlKey&&!N.metaKey&&!N.altKey&&!N.defaultPrevented&&(N.key==="e"||N.key==="E")){const Ft=N.target,Gt=(Ft==null?void 0:Ft.tagName)??"";if(Ft!=null&&Ft.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(Gt))return;N.preventDefault(),en();return}const it=cu(N,a());it!=="ignore"&&(N.preventDefault(),it==="close"?re():Ts.set(!0))}Jn(()=>{window.addEventListener("keydown",As),window.addEventListener("resize",q),typeof IntersectionObserver>"u"&&s(at,!0)}),is(()=>{var N;window.removeEventListener("keydown",As),window.removeEventListener("resize",q),w!=null&&cancelAnimationFrame(w),(N=t(C))==null||N.disconnect(),s(C,void 0),Rt&&clearTimeout(Rt)});function Zn(){var it;const N=document.activeElement;return N?!(dr(N)||t(nt)&&(N===t(nt)||t(nt).contains(N))||(it=N.closest)!=null&&it.call(N,".add-form-wrap")):!0}x(()=>(Z(O()),Z(M())),()=>{s(g,iu(O(),M()))}),x(()=>(a(),Is),()=>{a()||(Is.set(!1),s(ht,!1),s($,null),s(T,0),s(z,""))}),x(()=>(t(g),t(z)),()=>{s(m,lu(t(g),t(z)))}),x(()=>t(z),()=>{s(A,t(z).trim().length>0)}),x(()=>t(g),()=>{var N;s(y,((N=t(g).find(it=>it.isCurrent))==null?void 0:N.number)??0)}),x(()=>(t(at),t(m),t(X),t(y)),()=>{s(G,t(at)?new Set(t(m).map(N=>N.number)):pu(t(X),t(y)))}),x(()=>(t(Ht),t(ot),Ra),()=>{!t(Ht)&&t(ot)&&s(At,`${Ra(t(ot))}.html`)}),x(()=>(a(),t(m),t(T)),()=>{a()&&t(m).length>0&&(!t(T)||!t(m).some(N=>N.number===t(T)))&&s(T,_t(0))}),x(()=>(a(),t(tt),t(C)),()=>{a()&&t(tt)&&de(),!a()&&t(C)&&(t(C).disconnect(),s(C,void 0))}),x(()=>(a(),t(tt),t(y),t(T),t(m)),()=>{a()&&t(tt)&&(t(y),So().then(()=>{q(),(!t(T)||!t(m).some(N=>N.number===t(T)))&&s(T,_t(t(y))),t(T)&&Zn()&&ft(t(T))}))}),zn(),_n();var Ps=mn(),Wn=Ut(Ps);{var gn=N=>{var it=Hu();let Ft;var Gt=h(it),he=h(Gt),Xe=h(he,!0);p(he);var Je=d(he,2),ln=h(Je);{var ts=Tt=>{var Nt=as();W(()=>xt(Nt,`${t(m),rt(()=>t(m).length)??""} of ${t(g),rt(()=>t(g).length)??""}`)),f(Tt,Nt)},Os=Tt=>{var Nt=as();W(()=>xt(Nt,`${t(g),rt(()=>t(g).length)??""} slides`)),f(Tt,Nt)};K(ln,Tt=>{t(A)?Tt(ts):Tt(Os,-1)})}p(Je);var Fn=d(Je,2);rs(Fn),Ne(Fn,Tt=>s(nt,Tt),()=>t(nt));var P=d(Fn,2);{var J=Tt=>{var Nt=gu();let Re;var ye=h(Nt),Ct=d(ye);{var nn=ie=>{var Tn=fu();Q("click",Tn,un(Pn)),f(ie,Tn)};K(Ct,ie=>{t(yt)&&ie(nn)})}p(Nt),W(()=>{Re=Pt(Nt,1,"head-status svelte-1le0vsx",null,Re,{err:t(bt)==="error",ok:t(bt)==="ok"}),xt(ye,`${t(Et)??""} `)}),f(Tt,Nt)};K(P,Tt=>{(t(Et)||t(yt))&&Tt(J)})}var ct=d(P,2),qt=h(ct);{var Zt=Tt=>{var Nt=wu();let Re;var ye=h(Nt);{var Ct=ie=>{var Tn=bu();f(ie,Tn)},nn=ie=>{var Tn=yu();f(ie,Tn)};K(ye,ie=>{t(j)==="above"?ie(Ct):t(j)==="below"&&ie(nn,1)})}Le(),p(Nt),W(()=>Re=Pt(Nt,1,"current-btn svelte-1le0vsx",null,Re,{pending:t(j)==="above"||t(j)==="below"})),Q("click",Nt,un(_)),f(Tt,Nt)};K(qt,Tt=>{t(y)>0&&Tt(Zt)})}var ue=d(qt,2);{var He=Tt=>{var Nt=ku();W(()=>Nt.disabled=t(St)),Q("click",Nt,un(()=>vn(""))),f(Tt,Nt)};K(ue,Tt=>{o()&&Tt(He)})}var Ce=d(ue,2);let Ge;var te=h(Ce),Bt=d(te);{var Xt=Tt=>{var Nt=xu();f(Tt,Nt)};K(Bt,Tt=>{t(Qt)||Tt(Xt)})}p(Ce);var oe=d(Ce,2),Me=h(oe);{var Be=Tt=>{var Nt=_u();Le(3),f(Tt,Nt)},jt=Tt=>{var Nt=Su();Le(7),f(Tt,Nt)};K(Me,Tt=>{o()?Tt(Be):Tt(jt,-1)})}p(oe),p(ct),p(Gt);var Mt=d(Gt,2);{var Jt=Tt=>{var Nt=Pu(),Re=h(Nt),ye=h(Re),Ct=h(ye);{var nn=Ot=>{var Kt=as();W(()=>xt(Kt,`Rename ${t(dt)??""}`)),f(Ot,Kt)},ie=Ot=>{var Kt=as();W(()=>xt(Kt,`Duplicate ${t(dt)??""}`)),f(Ot,Kt)},Tn=Ot=>{var Kt=as("Add slide");f(Ot,Kt)};K(Ct,Ot=>{t(lt)==="rename"?Ot(nn):t(lt)==="duplicate"?Ot(ie,1):Ot(Tn,-1)})}p(ye);var Ze=d(ye,2),cn=d(h(Ze),2);rs(cn),p(Ze);var sn=d(Ze,2),Nn=d(h(sn),2);rs(Nn),p(sn);var Gn=d(sn,2);{var we=Ot=>{var Kt=Tu(),le=Ut(Kt),De=d(h(le),2),on=h(De);on.value=on.__value="content";var yn=d(on);yn.value=yn.__value="title",p(De),p(le);var Bn=d(le,2),Kn=d(h(Bn),2),Cs=h(Kn);Cs.value=Cs.__value="";var ks=d(Cs);In(ks,1,()=>t(g),ys,(hs,Yn)=>{var xs=Eu(),Ys=h(xs);p(xs);var Qs={};W(()=>{xt(Ys,`${t(Yn),rt(()=>t(Yn).number)??""}. ${t(Yn),rt(()=>t(Yn).title)??""}`),Qs!==(Qs=(t(Yn),rt(()=>t(Yn).path)))&&(xs.value=(xs.__value=(t(Yn),rt(()=>t(Yn).path)))??"")}),f(hs,xs)}),p(Kn),p(Bn),W(()=>{De.disabled=t(St),Kn.disabled=t(St)}),Tr(De,()=>t(Dt),hs=>s(Dt,hs)),Tr(Kn,()=>t(se),hs=>s(se,hs)),f(Ot,Kt)};K(Gn,Ot=>{t(lt)==="add"&&Ot(we)})}var Pe=d(Gn,2);{var Ke=Ot=>{var Kt=Nu();f(Ot,Kt)},ws=Ot=>{var Kt=Au(),le=h(Kt);rs(le);var De=d(le,2),on=h(De);p(De),p(Kt),W(()=>{le.disabled=t(St),xt(on,`Open after ${t(lt)==="duplicate"?"duplicating":"adding"}`)}),bi(le,()=>t($t),yn=>s($t,yn)),f(Ot,Kt)};K(Pe,Ot=>{t(lt)==="rename"?Ot(Ke):Ot(ws,-1)})}var qe=d(Pe,2),Vn=h(qe),es=d(Vn,2),ds=h(es,!0);p(es),p(qe),p(Re),p(Nt),W(()=>{cn.disabled=t(St),Fl(Nn,t(At)),Nn.disabled=t(St),Vn.disabled=t(St),es.disabled=t(St),xt(ds,t(lt)==="rename"?"Rename":t(lt)==="duplicate"?"Duplicate":"Add")}),Ns(cn,()=>t(ot),Ot=>s(ot,Ot)),Q("input",Nn,Ot=>{s(Ht,!0),s(At,Ot.currentTarget.value)}),Q("click",Vn,xe),Q("submit",Re,cr(Ie)),Q("click",Nt,un(function(Ot){go.call(this,e,Ot)})),Q("keydown",Nt,un(function(Ot){go.call(this,e,Ot)})),f(Tt,Nt)};K(Mt,Tt=>{t(ht)&&Tt(Jt)})}var Ae=d(Mt,2);{var be=Tt=>{var Nt=Du(),Re=h(Nt),ye=h(Re),Ct=h(ye);p(ye);var nn=d(ye,4),ie=h(nn);{var Tn=Pe=>{var Ke=as("Checking for links to it…");f(Pe,Ke)},Ze=Pe=>{var Ke=Mu(),ws=d(Ut(Ke));In(ws,1,()=>t(L),ys,(qe,Vn,es)=>{Le();var ds=Cu(),Ot=Ut(ds,!0);Ot.nodeValue=es?", ":" ";var Kt=d(Ot),le=h(Kt,!0);p(Kt),W(()=>xt(le,(t(Vn),rt(()=>t(Vn).file)))),f(qe,ds)}),Le(),f(Pe,Ke)},cn=Pe=>{var Ke=as("No other slide links to it.");f(Pe,Ke)};K(ie,Pe=>{t(Y)?Pe(Tn):(t(L),rt(()=>t(L).length)?Pe(Ze,1):Pe(cn,-1))})}p(nn);var sn=d(nn,2),Nn=h(sn),Gn=d(Nn,2),we=d(Gn,2);p(sn),p(Re),p(Nt),W(()=>{H(Re,"aria-label",`Remove ${t($),rt(()=>t($).title)??""}`),xt(Ct,`Remove “${t($),rt(()=>t($).title)??""}” (${t($),rt(()=>t($).path)??""})?`),Nn.disabled=t(St),Gn.disabled=t(St),we.disabled=t(St)}),Q("click",Nn,Qe),Q("click",Gn,()=>ps(!1)),Q("click",we,()=>ps(!0)),Q("click",Nt,un(function(Pe){go.call(this,e,Pe)})),Q("keydown",Nt,un(function(Pe){go.call(this,e,Pe)})),f(Tt,Nt)};K(Ae,Tt=>{t($)&&Tt(be)})}var ee=d(Ae,2);{var ae=Tt=>{var Nt=zu(),Re=h(Nt);p(Nt),W(ye=>xt(Re,`No slides match “${ye??""}”.`),[()=>(t(z),rt(()=>t(z).trim()))]),f(Tt,Nt)},bn=Tt=>{var Nt=Iu();let Re;In(Nt,5,()=>t(m),ye=>ye.path,(ye,Ct)=>{var nn=$u(),ie=h(nn);let Tn;var Ze=h(ie),cn=h(Ze);{var sn=Kt=>{var le=Fu();W(De=>{H(le,"title",(t(Ct),rt(()=>t(Ct).title))),H(le,"src",(t(Ct),rt(()=>t(Ct).src))),ne(le,`width:${F()??""}px; height:${E()??""}px; transform: translate(-50%, -50%) scale(${De??""});`)},[()=>(Z(Vr),t(st),t(Ct),t(kt),Z(F()),Z(E()),rt(()=>Vr(t(st)[t(Ct).number]??0,t(kt)[t(Ct).number]??0,F(),E())))]),f(Kt,le)},Nn=Oe(()=>(t(G),t(Ct),rt(()=>t(G).has(t(Ct).number)))),Gn=Kt=>{var le=Ru(),De=h(le,!0);p(le),W(()=>xt(De,(t(Ct),rt(()=>t(Ct).title)))),f(Kt,le)};K(cn,Kt=>{t(Nn)?Kt(sn):Kt(Gn,-1)})}p(Ze);var we=d(Ze,2),Pe=h(we),Ke=h(Pe,!0);p(Pe);var ws=d(Pe,2),qe=h(ws,!0);p(ws),p(we);var Vn=d(we,2);{var es=Kt=>{var le=Ou(),De=h(le,!0);p(le),W(()=>xt(De,(t(Ct),rt(()=>t(Ct).path)))),f(Kt,le)};K(Vn,Kt=>{o()&&Kt(es)})}p(ie),wo(ie,(Kt,le)=>pe==null?void 0:pe(Kt,le),()=>t(Ct).number),ao(()=>Q("click",ie,()=>Un(t(Ct).path,t(Ct).number)));var ds=d(ie,2);{var Ot=Kt=>{var le=Lu(),De=Ut(le),on=h(De),yn=d(on,2),Bn=d(yn,2);p(De);var Kn=d(De,2);W(()=>{H(on,"aria-label",`Rename ${t(Ct),rt(()=>t(Ct).title)??""}`),on.disabled=t(St),H(yn,"aria-label",`Duplicate ${t(Ct),rt(()=>t(Ct).title)??""}`),yn.disabled=t(St),H(Bn,"aria-label",`Remove ${t(Ct),rt(()=>t(Ct).title)??""} from deck`),Bn.disabled=t(St),H(Kn,"aria-label",`Add slide after ${t(Ct),rt(()=>t(Ct).title)??""}`),Kn.disabled=t(St)}),Q("click",on,un(()=>zt(t(Ct).path,t(Ct).title))),Q("click",yn,un(()=>Ye(t(Ct).path,t(Ct).title))),Q("click",Bn,un(()=>fn(t(Ct).path,t(Ct).title))),Q("click",Kn,un(()=>vn(t(Ct).path))),f(Kt,le)};K(ds,Kt=>{o()&&Kt(Ot)})}p(nn),W(()=>{Tn=Pt(ie,1,"tile svelte-1le0vsx",null,Tn,{current:t(Ct).isCurrent}),H(ie,"aria-current",(t(Ct),rt(()=>t(Ct).isCurrent?"page":void 0))),ne(Ze,`aspect-ratio: ${F()??""} / ${E()??""};`),xt(Ke,(t(Ct),rt(()=>t(Ct).number))),xt(qe,(t(Ct),rt(()=>t(Ct).title)))}),yo(Ze,"clientWidth",Kt=>Ve(st,t(st)[t(Ct).number]=Kt)),yo(Ze,"clientHeight",Kt=>Ve(kt,t(kt)[t(Ct).number]=Kt)),f(ye,nn)}),p(Nt),Ne(Nt,ye=>s(tt,ye),()=>t(tt)),W(()=>Re=Pt(Nt,1,"grid svelte-1le0vsx",null,Re,{editing:o()})),Q("scroll",Nt,k),Q("keydown",Nt,vt),f(Tt,Nt)};K(ee,Tt=>{t(A),t(m),rt(()=>t(A)&&t(m).length===0)?Tt(ae):Tt(bn,-1)})}p(it),W(()=>{Ft=Pt(it,1,"scrim no-print svelte-1le0vsx",null,Ft,{editing:o(),present:I()}),ne(it,`--canvas-w:${F()??""}px; --canvas-h:${E()??""}px;`),xt(Xe,o()?"EDIT DECK":"OVERVIEW PAGE"),Ge=Pt(Ce,1,"edit-btn svelte-1le0vsx",null,Ge,{on:o(),flash:!!t(Qt)}),H(Ce,"title",t(Vt)||(r()?o()?"Leave edit mode (E)":"Add, rename, duplicate or remove slides (E)":"Edit deck only works in vite dev")),H(Ce,"aria-pressed",o()),xt(te,`${(t(Qt)||(o()?"DONE":"EDIT"))??""} `)}),Ns(Fn,()=>t(z),Tt=>s(z,Tt)),Q("keydown",Fn,gt),Q("click",Fn,un(function(Tt){go.call(this,e,Tt)})),Q("click",Ce,un(en)),Q("click",it,Di(re)),f(N,it)};K(Wn,N=>{a()&&N(gn)})}f(n,Ps),We(),l()}const Bu="toolBarPinned",Ku="controlBarPinned",qu="chromePinned";function Yi(){try{return localStorage.getItem(qu)==="true"}catch{return!1}}const Qr=Ko(Bu,Yi(),{codec:qo(),sync:!1}),Xr=Ko(Ku,Yi(),{codec:qo(),sync:!1}),hr="chromeBare";function ju(n){if(!n||!n.has("bare"))return null;const e=(n.get("bare")??"").trim().toLowerCase();return e!=="off"&&e!=="false"&&e!=="0"}function Qi(n,e,o){return n===!0||n===!1?n:e===!0||o===!0}function Xi(){try{return ya(localStorage.getItem(hr))}catch{return null}}const xa=$e(Xi()),ur=$e(!1),_a=ro([xa,sa,ur,wi],([n,e,o,r])=>r||Qi(n,e,o)),Uu=ro([xa,ur],([n,e])=>Qi(n,!0,e));function da(n){try{localStorage.setItem(hr,String(n))}catch{}xa.set(n)}window.addEventListener("storage",n=>{(n.key===hr||n.key===null)&&xa.set(Xi())});const Ho=$e(!1);Gs.subscribe(n=>{n&&Ho.set(!1)});function Zo(){if(ve(_a)){da(!1),Ho.set(!1);return}da(!0),Hi(),Ho.set(!0),document.activeElement instanceof HTMLElement&&document.activeElement.closest(".annot-tools, .ctrl-bar")&&document.activeElement.blur()}function Wu(n){ur.set(n===!0)}function Gu(n){const e=ju(n.searchParams);e!==null&&da(e)}function io(n){const e=n;return e?e.isContentEditable?!0:/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName??""):!1}function Vu(n,e){return!e||n.altKey||n.shiftKey||!(n.ctrlKey||n.metaKey)?!1:n.key==="s"||n.key==="S"||n.code==="KeyS"}function Ji(n){const e=(n.key??"").toLowerCase();if(/^[a-z]$/.test(e))return e;const o=n.code??"";return/^Key[A-Z]$/.test(o)?o.slice(3).toLowerCase():""}function Yu(n,e,o){if(!e&&!o||io(n.target)||n.ctrlKey||n.metaKey||n.altKey||n.defaultPrevented)return"ignore";switch(Ji(n)){case"o":return"overview";case"k":return"kiosk";case"b":return"bars";case"i":return"pointer";case"c":return"capture";case"r":return"print";case"s":return"source";case"e":return"edit";default:return"ignore"}}function Qu(n,e){if(io(n.target))return"ignore";if(n.altKey&&!n.ctrlKey&&!n.metaKey&&(n.code==="Period"||n.key==="."))return"arm";if(n.key==="Escape"&&!n.ctrlKey&&!n.metaKey&&!n.altKey&&!n.defaultPrevented)return"disarm";if(!e||n.ctrlKey||n.metaKey||n.altKey||n.defaultPrevented)return"ignore";switch(Ji(n)){case"a":return"annotate";case"j":return"adjust";case"z":return"display";case"p":return"present";case"m":return"more";case"t":return"toc";case"u":return"kiosk-pause";case"h":return"step-hold";default:return"ignore"}}const Zi=[2,1.5,1.25,1,.75,.5,.25],tl=[{factor:1600/1920,name:"HD+"},{factor:1280/1920,name:"720p"},{factor:960/1920,name:"qHD"},{factor:854/1920,name:"480p"},{factor:640/1920,name:"nHD"}],Xu=.005;function Lo(n,e){return Math.abs(n-e)<Xu}function Jr(n){const e=[{id:"fitted",kind:"fitted"}];for(const o of Zi)e.push({id:`s-${o}`,kind:"factor",factor:o});if(n)for(const o of tl)e.push({id:`r-${o.name}`,kind:"factor",factor:o.factor});return e}function Ju(n,e,o){if(!n.length)return 0;if(e){const a=n.findIndex(i=>i.kind==="fitted");return a>=0?a:0}const r=n.findIndex(a=>a.kind==="factor"&&Lo(a.factor,o));return r>=0?r:0}function Oa(n,e,o){if(o<=0)return 0;const r=Number.isFinite(n)?Math.trunc(n):0,a=Number.isFinite(e)?Math.trunc(e):0;return((r+a)%o+o)%o}var Zu=S('<button type="button" role="menuitem" tabindex="-1"><span class="k"> </span> <span class="v svelte-7qyuzv"> <!></span></button>'),tm=S('<button type="button" role="menuitem" tabindex="-1"><span class="k"> </span><span class="v svelte-7qyuzv"> </span></button>'),em=S('<div class="sep svelte-7qyuzv">RESOLUTION</div> <!>',1),nm=S('<div class="menu svelte-7qyuzv" role="menu" aria-label="Display zoom"><button type="button" role="menuitem" data-choice="fitted" tabindex="-1"><span class="k">FITTED</span><span class="v svelte-7qyuzv">fit to window</span></button> <div class="sep svelte-7qyuzv">SCALE</div> <!> <!> <div class="sep svelte-7qyuzv"><span class="tool-mn">C</span>USTOM</div> <form class="row custom svelte-7qyuzv"><input type="number" step="1" placeholder="%" aria-label="Custom zoom percent" class="svelte-7qyuzv"/> <button type="submit" class="svelte-7qyuzv">Set</button></form></div>'),sm=S("<div><!> <!></div>");function om(n,e){Ue(e,!1);const o=()=>mt(so,"$displayMode",a),r=()=>mt(la,"$displayFactor",a),[a,i]=Hn(),l=c(),g=c(),m=c(),A=c(),y=c();let G=v(e,"width",8,1920),O=v(e,"height",8,1080),F=v(e,"inline",8,!1),E=c(!1),M=c(),B=c(),I=c(),D=c(""),z=0;const nt=G()===1920&&O()===1080,X=R=>`${Math.round(R*100)}%`,at=R=>`${Math.round(G()*R)}×${Math.round(O()*R)}`,st=R=>Lo(R,2)?"4K":Lo(R,1)?"1:1":"";function kt(){so.set("FITTED"),s(E,!1)}function tt(R){la.set(Ka(R)),so.set("SCALED"),s(E,!1)}function C(){const R=parseFloat(t(D));Number.isFinite(R)&&R>0&&tt(R/100)}function U(R){var ht,lt;z=Oa(R,0,t(l).length);const pt=(ht=t(l)[z])==null?void 0:ht.id;if(!pt||!t(B))return;const vt=t(B).querySelector(`[data-choice="${pt}"]`);vt==null||vt.focus(),(lt=vt==null?void 0:vt.scrollIntoView)==null||lt.call(vt,{block:"nearest"})}function j(){var R,pt,vt,ht;t(I)&&(t(I).focus(),(pt=(R=t(I)).select)==null||pt.call(R),(ht=(vt=t(I)).scrollIntoView)==null||ht.call(vt,{block:"nearest"}))}async function q(R){s(E,R),R&&(z=Ju(t(l),t(g),t(m)),await So(),await So(),U(z))}const w=$i.subscribe(R=>{R>0&&q(!t(E))});function k(R){if(t(E)){if(io(R.target)){R.key==="Escape"&&(R.preventDefault(),s(E,!1));return}if(!R.ctrlKey&&!R.metaKey&&!R.altKey&&(R.key==="c"||R.key==="C"||R.code==="KeyC")){R.preventDefault(),j();return}switch(R.key){case"Escape":R.preventDefault(),s(E,!1);return;case"ArrowDown":R.preventDefault(),U(Oa(z,1,t(l).length));return;case"ArrowUp":R.preventDefault(),U(Oa(z,-1,t(l).length));return;case"Home":R.preventDefault(),U(0);return;case"End":R.preventDefault(),U(t(l).length-1);return;default:return}}}function _(R){t(M)&&!t(M).contains(R.target)&&s(E,!1)}Jn(()=>{window.addEventListener("keydown",k),document.addEventListener("click",_)}),is(()=>{w(),window.removeEventListener("keydown",k),document.removeEventListener("click",_)}),x(()=>Jr,()=>{s(l,Jr(nt))}),x(()=>o(),()=>{s(g,o()==="FITTED")}),x(()=>r(),()=>{s(m,r())}),x(()=>(t(g),t(m)),()=>{s(A,t(g)?"FITTED":X(t(m)))}),x(()=>(Z(F()),t(A)),()=>{s(y,F()?`${t(A)} (Z)`:t(A))}),zn(),_n();var T=sm();let ft;var _t=h(T);jn(_t,{chrome:!0,get text(){return t(y)},get hoverText(){return t(y)},get isSelected(){return t(E)},$$events:{click:()=>q(!t(E))}});var et=d(_t,2);{var gt=R=>{var pt=nm(),vt=h(pt);let ht;var lt=d(vt,4);In(lt,1,()=>Zi,ys,(ot,At)=>{var Dt=Zu();let se;var Ht=h(Dt),St=h(Ht,!0);p(Ht);var Et=d(Ht,2),bt=h(Et,!0),yt=d(bt);{var $t=Vt=>{var Rt=as();W(pe=>xt(Rt,`· ${pe??""}`),[()=>(t(At),rt(()=>st(t(At))))]),f(Vt,Rt)},Qt=Oe(()=>(t(At),rt(()=>nt&&st(t(At)))));K(yt,Vt=>{t(Qt)&&Vt($t)})}p(Et),p(Dt),W((Vt,Rt,pe)=>{se=Pt(Dt,1,"row svelte-7qyuzv",null,se,Vt),H(Dt,"data-choice",`s-${t(At)}`),xt(St,Rt),xt(bt,pe)},[()=>({current:!t(g)&&Lo(t(m),t(At))}),()=>(t(At),rt(()=>X(t(At)))),()=>(t(At),rt(()=>at(t(At))))]),Q("click",Dt,()=>tt(t(At))),f(ot,Dt)});var dt=d(lt,2);{var $=ot=>{var At=em(),Dt=d(Ut(At),2);In(Dt,1,()=>tl,ys,(se,Ht)=>{var St=tm();let Et;var bt=h(St),yt=h(bt,!0);p(bt);var $t=d(bt),Qt=h($t);p($t),p(St),W((Vt,Rt,pe)=>{Et=Pt(St,1,"row svelte-7qyuzv",null,Et,Vt),H(St,"data-choice",(t(Ht),rt(()=>`r-${t(Ht).name}`))),xt(yt,Rt),xt(Qt,`${pe??""} · ${t(Ht),rt(()=>t(Ht).name)??""}`)},[()=>({current:!t(g)&&Lo(t(m),t(Ht).factor)}),()=>(t(Ht),rt(()=>at(t(Ht).factor))),()=>(t(Ht),rt(()=>X(t(Ht).factor)))]),Q("click",St,()=>tt(t(Ht).factor)),f(se,St)}),f(ot,At)};K(dt,ot=>{nt&&ot($)})}var L=d(dt,4),Y=h(L);rs(Y),Ne(Y,ot=>s(I,ot),()=>t(I)),Le(2),p(L),p(pt),Ne(pt,ot=>s(B,ot),()=>t(B)),W((ot,At)=>{ht=Pt(vt,1,"row svelte-7qyuzv",null,ht,{current:t(g)}),H(Y,"min",ot),H(Y,"max",At)},[()=>(Z(Nr),rt(()=>Math.round(Nr*100))),()=>(Z(Ar),rt(()=>Math.round(Ar*100)))]),Q("click",vt,kt),Ns(Y,()=>t(D),ot=>s(D,ot)),Q("submit",L,cr(C)),f(R,pt)};K(et,R=>{t(E)&&R(gt)})}p(T),Ne(T,R=>s(M,R),()=>t(M)),W(()=>ft=Pt(T,1,"mode gp-chrome no-print svelte-7qyuzv",null,ft,{expanded:t(E),inline:F()})),f(n,T),We(),i()}const Zr="0.10.0";var am=S('<div role="group" aria-label="Slide tools"><button type="button"><svg class="pin-icon svelte-1a0tvj1" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"></path></svg></button> <span class="annot-bar-sep" aria-hidden="true"></span> <!> <span class="annot-bar-sep" aria-hidden="true"></span> <button type="button"><span class="tool-mn">A</span>NNOTATE</button> <!> <span class="annot-bar-sep" aria-hidden="true"></span> <!> <span class="annot-bar-sep" aria-hidden="true"></span>  <div role="presentation"><button type="button" class="annot-hamburger svelte-1a0tvj1" aria-haspopup="menu" aria-label="More tools (M)">☰ (M)</button>  <div class="annot-drop svelte-1a0tvj1" role="menu" aria-label="More tools" tabindex="-1"><!> <!> <!> <!> <div class="menu-sep svelte-1a0tvj1" role="separator"></div> <!> <!> <div class="menu-sep svelte-1a0tvj1" role="separator"></div> <!> <div class="menu-sep svelte-1a0tvj1" role="separator"></div> <div class="menu-about svelte-1a0tvj1" role="none"> </div></div></div></div>');function rm(n,e){Ue(e,!0);const o=()=>mt(Ts,"$overviewOpen",y),r=()=>mt(Vs,"$moreMenuOpen",y),a=()=>mt(Qr,"$toolBarPinned",y),i=()=>mt(Gs,"$chromeArmed",y),l=()=>mt(_a,"$chromeBare",y),g=()=>mt(Ho,"$bareTucked",y),m=()=>mt(ko,"$annotationMode",y),A=()=>mt(ba,"$canAnnotate",y),[y,G]=Hn();let O=v(e,"width",3,1920),F=v(e,"height",3,1080),E=rn(void 0);Ws(()=>{o()&&(os(),document.activeElement instanceof HTMLElement&&document.activeElement.blur())}),Ws(()=>{var nt;if(r())return;const z=document.activeElement;z instanceof HTMLElement&&((nt=t(E))!=null&&nt.contains(z))&&z.blur()});let M=rn(!1);Ws(()=>{r()&&s(M,!1)}),Ws(()=>{if(!r())return;const z=nt=>{var X;(X=t(E))!=null&&X.contains(nt.target)||os()};return document.addEventListener("pointerdown",z,!0),()=>document.removeEventListener("pointerdown",z,!0)});var B=mn(),I=Ut(B);{var D=z=>{var nt=am();let X;var at=h(nt);let st;var kt=d(at,4);vs(kt,()=>e.presentBtn??ms);var tt=d(kt,4);let C;var U=d(tt,2);vs(U,()=>e.adjustGroup??ms);var j=d(U,4);om(j,{get width(){return O()},get height(){return F()},inline:!0});var q=d(j,4);let w;var k=h(q),_=d(k,2),T=h(_);vs(T,()=>e.overviewBtn??ms);var ft=d(T,2);vs(ft,()=>e.kioskItem??ms);var _t=d(ft,2);vs(_t,()=>e.barsItem??ms);var et=d(_t,2);vs(et,()=>e.pointerItem??ms);var gt=d(et,4);vs(gt,()=>e.captureItem??ms);var R=d(gt,2);vs(R,()=>e.printBtn??ms);var pt=d(R,4);vs(pt,()=>e.sourceItem??ms);var vt=d(pt,4),ht=h(vt);p(vt),p(_),p(q),Ne(q,lt=>s(E,lt),()=>t(E)),p(nt),W(()=>{X=Pt(nt,1,"annot-tools no-print svelte-1a0tvj1",null,X,{pinned:a(),armed:i(),"menu-open":r(),"overview-open":o(),bare:l(),tucked:l()&&g()}),H(nt,"aria-hidden",o()?"true":void 0),st=Pt(at,1,"annot-tab pin-tab svelte-1a0tvj1",null,st,{on:a()}),H(at,"aria-pressed",a()),H(at,"aria-label",a()?"PIN on":"PIN off"),H(at,"title",a()?"PIN — this bar stays visible (click to auto-hide again)":"PIN — keep this bar visible"),C=Pt(tt,1,"annot-tab annotate-tab",null,C,{on:m()}),tt.disabled=!A(),H(tt,"aria-pressed",m()),H(tt,"aria-label",m()?"ANNOTATE on":"ANNOTATE off"),H(tt,"title",A()?m()?"ANNOTATE — drawing (click to put the pen down)":"ANNOTATE — draw on this slide":"ANNOTATE — the pen is not offered on this deck"),w=Pt(q,1,"annot-menu svelte-1a0tvj1",null,w,{"menu-open":r(),dismissed:t(M)}),H(k,"aria-expanded",r()),H(k,"title",`More — Overview, Kiosk, Bars, Pointer, Capture, Print, Source, Edit · GeekPresent ${Zr}`),xt(ht,`GeekPresent ${Zr}`)}),an("click",at,()=>Qr.update(lt=>!lt)),an("click",tt,()=>ko.update(lt=>!lt)),Q("pointerleave",q,()=>s(M,!1)),an("click",k,()=>Bi()),an("click",_,()=>{os(),s(M,!0)}),f(z,nt)};K(I,z=>{z(D)})}f(n,B),We(),G()}or(["click"]);var im=S('<span class="ctrl-bar-sep svelte-1swnqhr" aria-hidden="true"></span>'),lm=S('<div role="group" aria-label="Slide controls"><button type="button"><svg class="pin-icon svelte-1swnqhr" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"></path></svg></button> <span class="ctrl-bar-sep svelte-1swnqhr" aria-hidden="true"></span> <!> <span class="ctrl-bar-sep svelte-1swnqhr" aria-hidden="true"></span> <!> <!> <div></div></div>');function cm(n,e){Ue(e,!0);const o=()=>mt(Bl,"$hostedAnim",m),r=()=>mt(Xr,"$controlBarPinned",m),a=()=>mt(Gs,"$chromeArmed",m),i=()=>mt(Ts,"$overviewOpen",m),l=()=>mt(_a,"$chromeBare",m),g=()=>mt(Ho,"$bareTucked",m),[m,A]=Hn();let y=rn(void 0);Jn(()=>(t(y)&&Cr.set(t(y)),()=>Cr.set(null)));let G=Oe(()=>o().size>0);var O=mn(),F=Ut(O);{var E=M=>{var B=lm();let I;var D=h(B);let z;var nt=d(D,4);vs(nt,()=>e.tocItem??ms);var X=d(nt,4);vs(X,()=>e.navGroup??ms);var at=d(X,2);{var st=C=>{var U=im();f(C,U)};K(at,C=>{t(G)&&C(st)})}var kt=d(at,2);let tt;Ne(kt,C=>s(y,C),()=>t(y)),p(B),W(()=>{I=Pt(B,1,"ctrl-bar no-print svelte-1swnqhr",null,I,{pinned:r(),armed:a(),"overview-open":i(),bare:l(),tucked:l()&&g()}),H(B,"aria-hidden",i()?"true":void 0),z=Pt(D,1,"ctrl-pin svelte-1swnqhr",null,z,{on:r()}),H(D,"aria-pressed",r()),H(D,"aria-label",r()?"PIN on":"PIN off"),H(D,"title",r()?"PIN — this bar stays visible (click to auto-hide again)":"PIN — keep this bar visible"),tt=Pt(kt,1,"ctrl-anim svelte-1swnqhr",null,tt,{"has-anim":t(G)})}),an("click",D,()=>Xr.update(C=>!C)),f(M,B)};K(F,M=>{M(E)})}f(n,O),We(),A()}or(["click"]);var pm=S('<div class="map gp-chrome no-print svelte-13xgeec"><div class="view svelte-13xgeec"></div></div>');function dm(n,e){Ue(e,!1);const o=c();let r=v(e,"width",8,1920),a=v(e,"height",8,1080),i=v(e,"rect",24,()=>({left:0,top:0,width:1,height:1}));const l=160;x(()=>(Z(r()),Z(a())),()=>{s(o,Math.round(l/(r()/a())))}),zn(),_n();var g=pm(),m=h(g);p(g),W(()=>{ne(g,`width:160px; height:${t(o)??""}px;`),ne(m,`left:${Z(i()),rt(()=>i().left*100)??""}%; top:${Z(i()),rt(()=>i().top*100)??""}%; width:${Z(i()),rt(()=>i().width*100)??""}%; height:${Z(i()),rt(()=>i().height*100)??""}%;`)}),f(n,g),We()}var hm=ls('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-14jlw4y"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>'),um=ls('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-14jlw4y"><path d="M8 5v14l11-7z"></path></svg>'),mm=S('<div class="anim svelte-14jlw4y"><button class="icon svelte-14jlw4y"><!></button> <div class="track svelte-14jlw4y" role="slider" tabindex="0" aria-label="Animation progress (audience)"><div class="fill svelte-14jlw4y"></div> <div class="knob svelte-14jlw4y"></div></div> <button class="icon svelte-14jlw4y" aria-label="Restart"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-14jlw4y"><path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"></path></svg></button> <span class="label svelte-14jlw4y">ANIMATE</span></div>');function vm(n,e){Ue(e,!1);let o=v(e,"onCommand",8,null),r=v(e,"scope",8,".content"),a=[],i=0,l=c(!1),g=c(!1),m=c(0),A=c(),y=0;function G(){const w=document.querySelector(r())??document;a=ir(w),i=jc(a),s(l,a.length>0&&i>0),t(l)&&(s(g,xi(a)),s(m,aa(a)))}function O(){var w;(w=o())==null||w({playing:t(g),fraction:t(m)})}function F(){s(m,aa(a)),t(g)&&!a.every(w=>w.playState==="finished")?y=requestAnimationFrame(F):(a.length&&a.every(w=>w.playState==="finished")&&(s(g,!1),s(m,1),O()),y=0)}function E(){!y&&ia&&(y=requestAnimationFrame(F))}function M(){y&&(cancelAnimationFrame(y),y=0)}function B(w){s(m,Math.max(0,Math.min(1,w)));const k=t(m)*i;for(const _ of a)_.currentTime=Math.min(k,Gc(_))}function I(){aa(a)>=1&&B(0),Wc(a),s(g,!0),E(),O()}function D(){Uc(a),s(g,!1),M(),O()}function z(){t(g)?D():I()}function nt(){B(0),I()}let X=!1;function at(w){const k=t(A).getBoundingClientRect();return(w-k.left)/k.width}function st(w){var k,_;X=!0,D(),B(at(w.clientX)),O(),(_=(k=t(A)).setPointerCapture)==null||_.call(k,w.pointerId)}function kt(w){X&&(B(at(w.clientX)),O())}function tt(w){var k,_;X=!1,(_=(k=t(A)).releasePointerCapture)==null||_.call(k,w.pointerId)}function C(){M(),G(),t(l)?t(g)&&E():requestAnimationFrame(G)}Jn(C),qc(C),is(M),_n();var U=mn(),j=Ut(U);{var q=w=>{var k=mm(),_=h(k),T=h(_);{var ft=vt=>{var ht=hm();f(vt,ht)},_t=vt=>{var ht=um();f(vt,ht)};K(T,vt=>{t(g)?vt(ft):vt(_t,-1)})}p(_);var et=d(_,2);H(et,"aria-valuemin",0),H(et,"aria-valuemax",100);var gt=h(et),R=d(gt,2);p(et),Ne(et,vt=>s(A,vt),()=>t(A));var pt=d(et,2);Le(2),p(k),W(vt=>{H(_,"aria-label",t(g)?"Pause":"Play"),H(et,"aria-valuenow",vt),ne(gt,`width:${t(m)*100}%`),ne(R,`left:${t(m)*100}%`)},[()=>(t(m),rt(()=>Math.round(t(m)*100)))]),Q("click",_,z),Q("pointerdown",et,st),Q("pointermove",et,kt),Q("pointerup",et,tt),Q("click",pt,nt),f(w,k)};K(j,w=>{t(l)&&w(q)})}f(n,U),We()}const fm="/__geekpresent/note-load",gm="/__geekpresent/note-save";async function bm(n){try{const e=await fetch(`${fm}?route=${encodeURIComponent(n)}`),o=await e.json().catch(()=>({}));return e.ok?typeof o.text!="string"?{ok:!1,error:"server returned no note"}:{ok:!0,text:o.text,fingerprint:o.fingerprint,file:o.file}:{ok:!1,error:o.error||`HTTP ${e.status}`}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}async function ym(n,e,o){try{const r=await fetch(gm,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({route:n,text:e,fingerprint:o})}),a=await r.json().catch(()=>({}));return r.ok?{ok:!0,file:a.file,fingerprint:a.fingerprint}:{ok:!1,error:a.error||`HTTP ${r.status}`}}catch(r){return{ok:!1,error:r instanceof Error?r.message:String(r)}}}var wm=S('<span class="file svelte-1i76eoo"> </span>'),km=S('<p class="error svelte-1i76eoo" role="alert"> </p>'),xm=S('<p class="hint svelte-1i76eoo">Loading…</p>'),_m=S('<textarea spellcheck="false" aria-label="Note source" class="svelte-1i76eoo"></textarea> <p class="hint svelte-1i76eoo">The HTML between &lt;Note&gt; and &lt;/Note&gt;. One element per line is one checkable line.</p>',1),Sm=S('<section aria-label="Edit speaker note"><header class="svelte-1i76eoo"><span class="title svelte-1i76eoo">EDIT NOTE</span> <!> <span class="spacer svelte-1i76eoo"></span> <button type="button" class="save svelte-1i76eoo" title="Save (Ctrl/Cmd+S)"> </button> <button type="button" title="Cancel (Esc)" class="svelte-1i76eoo">CANCEL</button></header> <!> <!></section>');function Em(n,e){Ue(e,!1);const o=c();let r=v(e,"route",8),a=v(e,"style",8,""),i=v(e,"id",8,""),l=v(e,"class",8,"");const g=fi();let m=c("loading"),A=c(""),y=c(""),G="",O=c(""),F=c(""),E=c();Jn(async()=>{const k=await bm(r());if(!k.ok){s(m,"failed"),s(F,k.error??"could not load the note");return}s(A,s(y,k.text??"")),G=k.fingerprint??"",s(O,k.file??""),s(m,"ready"),queueMicrotask(()=>{var _;return(_=t(E))==null?void 0:_.focus()})});function M(k){t(o)&&k.preventDefault()}Jn(()=>window.addEventListener("beforeunload",M)),is(()=>{typeof window<"u"&&window.removeEventListener("beforeunload",M)});async function B(){if(t(m)!=="ready")return;if(!t(o)){g("close");return}s(m,"saving"),s(F,"");const k=await ym(r(),t(A),G);if(!k.ok){s(m,"ready"),s(F,k.error??"save failed");return}s(y,t(A)),g("saved",{file:k.file}),g("close")}function I(){t(o)&&!confirm("Discard your changes to this note?")||g("close")}function D(k){k.stopPropagation(),(k.ctrlKey||k.metaKey)&&!k.altKey&&k.key.toLowerCase()==="s"?(k.preventDefault(),B()):k.key==="Escape"&&(k.preventDefault(),I())}x(()=>(t(A),t(y)),()=>{s(o,t(A)!==t(y))}),zn(),_n();var z=Sm(),nt=h(z),X=d(h(nt),2);{var at=k=>{var _=wm(),T=h(_,!0);p(_),W(()=>{H(_,"title",t(O)),xt(T,t(O))}),f(k,_)};K(X,k=>{t(O)&&k(at)})}var st=d(X,4),kt=h(st,!0);p(st);var tt=d(st,2);p(nt);var C=d(nt,2);{var U=k=>{var _=km(),T=h(_,!0);p(_),W(()=>xt(T,t(F))),f(k,_)};K(C,k=>{t(F)&&k(U)})}var j=d(C,2);{var q=k=>{var _=xm();f(k,_)},w=k=>{var _=_m(),T=Ut(_);Ml(T),Ne(T,ft=>s(E,ft),()=>t(E)),Le(2),W(()=>T.disabled=t(m)==="saving"),Ns(T,()=>t(A),ft=>s(A,ft)),f(k,_)};K(j,k=>{t(m)==="loading"?k(q):t(m)!=="failed"&&k(w,1)})}p(z),W(()=>{Pt(z,1,`note-editor no-print ${l()??""}`,"svelte-1i76eoo"),H(z,"id",i()||void 0),ne(z,a()||void 0),st.disabled=t(m)!=="ready",xt(kt,t(m)==="saving"?"SAVING…":"SAVE")}),Q("click",st,B),Q("click",tt,I),Q("keydown",z,D),f(n,z),We()}const el="adjustMode",nl="canAdjust";try{localStorage.removeItem(el)}catch{}const lo=$e(!1);let mr=!1;function sl(){return ya(localStorage.getItem(nl))}function ol(){al.set(ki(!1,sl(),mr))}const ra=Ko(el,!1,{codec:qo(),sync:!1,storage:"session"}),al=$e(ki(!1,sl(),mr));function Tm(n){mr=n===!0,ol()}function Nm(n){const e=Kc(n.searchParams);e!==null&&(localStorage.setItem(nl,String(e)),e||ra.set(!1)),ol()}function Am(n,e=!1,o=!1,r=!1){const a=((n==null?void 0:n.key)??"").toLowerCase();if(a==="escape"&&!n.ctrlKey&&!n.metaKey&&!n.altKey)return"close";if(io(n==null?void 0:n.target))return"ignore";const i=Yc(n);if(i!=="ignore")return i;if(n.ctrlKey||n.metaKey||n.altKey||n.defaultPrevented)return"ignore";if(o){if(a==="arrowdown")return"tocDown";if(a==="arrowup")return"tocUp";if(a==="enter")return"tocSelect"}if(!o){if(a==="arrowdown")return"noteDown";if(a==="arrowup")return"noteUp"}if(r){if(Ir(n))return n.shiftKey?"noteUncheck":"noteCheck";if(a==="enter")return"continue"}if(Ir(n))return n.shiftKey?"prev":"continue";if(a==="arrowright")return"next";if(a==="arrowleft")return"prev";switch(a){case"t":return"toc";case"c":return"checks";case"a":return e?"ink":"ignore";case"b":return"bars";case"e":return"editNote";case"r":return"record";default:return"ignore"}}var Pm=S('<iframe class="preview-frame svelte-lv6u7q" title="Current slide" tabindex="-1"></iframe>'),Cm=S('<iframe class="preview-frame svelte-lv6u7q" title="Next slide" tabindex="-1"></iframe>'),Mm=S('<div class="preview-end svelte-lv6u7q">End of deck</div>'),Dm=S('<p class="no-matches svelte-lv6u7q"> </p>'),zm=S('<span class="snip svelte-lv6u7q"> </span>'),Fm=S('<li class="svelte-lv6u7q"><button type="button"><span class="n svelte-lv6u7q"> </span> <span class="t svelte-lv6u7q"> </span> <!></button></li>'),Rm=S('<ol class="svelte-lv6u7q"></ol>'),Om=S('<div class="toc-menu svelte-lv6u7q"><input class="search svelte-lv6u7q" type="search" placeholder="Search slides…" aria-label="Search slides"/> <div class="toc-scroll svelte-lv6u7q"><!></div></div>'),Lm=S('<div class="toc-menu checks-menu svelte-lv6u7q"><button type="button" class="svelte-lv6u7q">Reset this page</button> <button type="button" class="svelte-lv6u7q">Start over (whole deck)</button></div>'),$m=S('<div class="toc-menu checks-menu svelte-lv6u7q"><button type="button" class="svelte-lv6u7q"> </button> <button type="button" class="svelte-lv6u7q">Reset ALL annotations</button></div>'),Im=S('<div title="Reset annotations (A)"><!> <!></div>'),Hm=ls('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-lv6u7q"><path d="M8 5v14l11-7z"></path></svg>'),Bm=ls('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-lv6u7q"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"></path></svg>'),Km=S('<div class="timer-menu svelte-lv6u7q"><input type="text" inputmode="numeric" placeholder="mm:ss" aria-label="Set elapsed time" class="svelte-lv6u7q"/> <button type="button" class="tm-set svelte-lv6u7q">Set</button> <button type="button" class="tm-reset svelte-lv6u7q">Reset</button></div>'),qm=S('<div class="preview-col no-print svelte-lv6u7q"><div class="preview svelte-lv6u7q"><div class="preview-label svelte-lv6u7q">CURRENT</div> <div class="preview-box svelte-lv6u7q"><!></div></div> <div class="preview svelte-lv6u7q"><div class="preview-label svelte-lv6u7q"> </div> <div class="preview-box svelte-lv6u7q"><!></div></div></div> <!> <div role="separator" aria-orientation="vertical" aria-label="Resize previews and notes" title="Drag to resize"></div> <div class="bar no-print svelte-lv6u7q"><div class="controls svelte-lv6u7q"><div class="tools svelte-lv6u7q"><span class="ov-btn svelte-lv6u7q" title="All slides — pick one without the audience seeing you browse (O)"><!></span> <div title="Table of contents (T)"><!> <!></div> <div title="Reset checks (C)"><!> <!></div> <span class="bars-btn" title="Hide or show the bars on the audience screen (B)"><!></span> <span class="rec-btn" title="Record the slides window to a video for YouTube, with a replayable timeline (R)"><!></span> <span class="note-btn"><!></span> <!></div> <div class="nav svelte-lv6u7q"><!> <!> <!> <!> <!></div> <!></div> <div class="meters svelte-lv6u7q"><div class="pos svelte-lv6u7q"> <span class="count svelte-lv6u7q"> </span></div> <div class="clocks svelte-lv6u7q"><span class="clock svelte-lv6u7q"> </span> <div><button type="button"><!></button> <button type="button" title="Set / reset timer"> </button> <!></div></div></div></div>',1);function jm(n,e){Ue(e,!1);const o=()=>mt(rr,"$page",A),r=()=>mt(Uu,"$audienceBare",A),a=()=>mt(lo,"$canSave",A),i=()=>mt(ba,"$canAnnotate",A),l=()=>mt(Ll,"$noteFocus",A),g=()=>mt(Ts,"$overviewOpen",A),m=()=>mt(yi,"$strokes",A),[A,y]=Hn(),G=c(),O=c(),F=c(),E=c(),M=c(),B=c(),I=c(),D=c(),z=c(),nt=c(),X=c(),at=c(),st=c(),kt=c(),tt=c(),C=c(),U=c(),j=c(),q=c(),w=c();let k=v(e,"pages",24,()=>[]),_=v(e,"width",8,1920),T=v(e,"height",8,1080);const ft=ga(),_t=pc();function et(b,wt){var Wt;return qa(k(),((Wt=t(F))==null?void 0:Wt.path)??"",wt,b,_t)}function gt(b,wt){b&&Eo(b+"?present",{viewTransitions:ft,kind:et(wt,b),direction:wt})}function R(b){s(L,!1),Eo(`./${b}?present`,{viewTransitions:ft,kind:et("forward",b),direction:"forward"})}function pt(b){Vl(t(D),b)}function vt(){Yl(t(D))}let ht=c(0),lt=c(0),dt=c(0),$=c(0),L=c(!1),Y=c(),ot=c(""),At=c(-1),Dt=c("");function se(b){s(At,Ri(t(At)<0?t(C):t(At),b,t(tt).length))}function Ht(){const b=t(At)<0&&t(kt)?0:t(At),wt=t(tt)[b];wt&&R(wt.path)}function St(b){if(b.stopPropagation(),b.key==="Escape"){b.preventDefault(),t(ot)?s(ot,""):s(L,!1);return}if(b.key==="ArrowDown"){b.preventDefault(),se(1);return}if(b.key==="ArrowUp"){b.preventDefault(),se(-1);return}b.key==="Enter"&&(b.preventDefault(),Ht())}function Et(b){b.focus()}function bt(b,wt){const Wt=je=>{je&&typeof b.scrollIntoView=="function"&&b.scrollIntoView({block:"nearest"})};return Wt(wt),{update:Wt}}let yt=c(!1),$t=c();function Qt(){s(yt,!1),Xl(t(D),t(G)),window.dispatchEvent(new CustomEvent("gp:checks-clear"))}function Vt(){s(yt,!1),Jl(t(D)),window.dispatchEvent(new CustomEvent("gp:checks-clear"))}let Rt=c(!1),pe=c();function de(){s(Rt,!1),Ua()}function re(){s(Rt,!1),Wa()}function fe(b){t(Y)&&!t(Y).contains(b.target)&&s(L,!1),t($t)&&!t($t).contains(b.target)&&s(yt,!1),t(pe)&&!t(pe).contains(b.target)&&s(Rt,!1),t(Wn)&&!t(Wn).contains(b.target)&&s(gn,!1)}function ke(){s(L,!1),s(yt,!1),s(Rt,!1),s(gn,!1)}function en(){ke(),Ts.set(!0)}function vn(){da(!r())}function zt(){hc(t(D))}let Ye=c(!1),Ie=c(!1),Sn;function cs(){if(!t(Ye)){if(ke(),!a()){s(Ie,!0),clearTimeout(Sn),Sn=setTimeout(()=>s(Ie,!1),2500);return}s(Ye,!0)}}function ge(b){window.dispatchEvent(new CustomEvent($l,{detail:b}))}function xe(b){switch(Am(b,i(),t(L),l()!==null)){case"close":ke(),ge("blur");break;case"noteDown":b.preventDefault(),ge("down");break;case"noteUp":b.preventDefault(),ge("up");break;case"noteCheck":b.preventDefault(),ge("check");break;case"noteUncheck":b.preventDefault(),ge("uncheck");break;case"toc":{b.preventDefault();const wt=!t(L);ke(),s(L,wt);break}case"checks":{b.preventDefault();const wt=!t(yt);ke(),s(yt,wt);break}case"ink":{b.preventDefault();const wt=!t(Rt);ke(),s(Rt,wt);break}case"bars":b.preventDefault(),vn();break;case"record":b.preventDefault(),zt();break;case"editNote":b.preventDefault(),cs();break;case"next":b.preventDefault(),gt(t(E).next,"forward");break;case"prev":b.preventDefault(),gt(t(E).prev,"back");break;case"first":b.preventDefault(),gt(t(E).first,"back");break;case"last":b.preventDefault(),gt(t(E).last,"forward");break;case"continue":b.preventDefault(),vt();break;case"tocUp":b.preventDefault(),se(-1);break;case"tocDown":b.preventDefault(),se(1);break;case"tocSelect":b.preventDefault(),Ht();break}}let En=c(""),Pn=c("00:00"),fn=0,Qe=c(null),ps;function Un(b){const wt=Math.max(0,Math.floor(b)),Wt=Math.floor(wt/3600),je=Math.floor(wt%3600/60),_s=wt%60,Rn=Qn=>String(Qn).padStart(2,"0");return Wt>0?`${Wt}:${Rn(je)}:${Rn(_s)}`:`${Rn(je)}:${Rn(_s)}`}function As(){return((t(Qe)??Date.now())-fn)/1e3}function Zn(){s(En,new Date().toLocaleTimeString()),s(Pn,Un(As()))}function Ps(){const b=Date.now();t(Qe)==null?s(Qe,b):(fn+=b-t(Qe),Ca(t(D),fn),s(Qe,null)),Mr(t(D),t(Qe)),Zn()}let Wn=c(),gn=c(!1),N=c("");function it(){s(gn,!t(gn)),t(gn)&&s(N,t(Pn))}function Ft(b){const wt=b.trim().split(":");if(wt.length<1||wt.length>3)return null;const Wt=wt.map(je=>Number(je));return Wt.some(je=>!Number.isFinite(je)||je<0)?null:Wt.length===1?Wt[0]*60:Wt.length===2?Wt[0]*60+Wt[1]:Wt[0]*3600+Wt[1]*60+Wt[2]}function Gt(){const b=Ft(t(N));if(b==null)return;const wt=t(Qe)??Date.now();fn=Ca(t(D),wt-b*1e3),Zn(),s(gn,!1)}function he(){fn=Ca(t(D)),s(Qe,null),Mr(t(D),null),Zn(),s(gn,!1)}let Xe=c(),Je=c(!1),ln=c(!0),ts=c(!1);const Os=b=>{const wt=window.innerWidth||1;return Math.max(.2*wt,Math.min(.8*wt,b))};function Fn(b){document.body.style.setProperty("--gp-split",`${Math.round(Os(b))}px`)}function P(){if(!t(lt))return;const b=getComputedStyle(document.body),wt=parseFloat(b.getPropertyValue("--gp-inset"))||20,Wt=parseFloat(b.getPropertyValue("--gp-gap"))||16;Fn(wt+t(lt)*(_()/T())+Wt/2)}function J(b){s(Je,!0),t(Xe).setPointerCapture(b.pointerId),b.preventDefault()}function ct(b){t(Je)&&Fn(b.clientX)}function qt(b){var wt,Wt;t(Je)&&(s(Je,!1),s(ln,!1),(Wt=(wt=t(Xe)).releasePointerCapture)==null||Wt.call(wt,b.pointerId),Ql(Os(b.clientX)/(window.innerWidth||1)))}Jn(()=>{document.body.classList.add("gp-present"),fn=Ul(t(D)),s(Qe,Wl(t(D))),Zn(),ps=setInterval(Zn,1e3);const b=Gl();b!=null&&(s(ln,!1),Fn(b*window.innerWidth)),s(ts,!0),document.addEventListener("click",fe),window.addEventListener("keydown",xe)}),is(()=>{ps&&clearInterval(ps),clearTimeout(Sn),typeof document<"u"&&(document.body.classList.remove("gp-present"),document.body.style.removeProperty("--gp-split"),document.removeEventListener("click",fe)),typeof window<"u"&&window.removeEventListener("keydown",xe)}),x(()=>o(),()=>{s(G,o().url.pathname.replace(/\/+$/,"").split("/").pop()||"")}),x(()=>(Z(k()),t(G)),()=>{s(O,k().findIndex(b=>b.path===t(G)))}),x(()=>(Z(k()),t(O)),()=>{s(F,k()[t(O)])}),x(()=>(Z(k()),t(G)),()=>{s(E,gi(k(),t(G),"./"))}),x(()=>(t(O),Z(k())),()=>{s(M,t(O)>=0?k()[t(O)+1]:void 0)}),x(()=>t(F),()=>{s(B,t(F)?`./${t(F).path}?clean`:"")}),x(()=>t(M),()=>{s(I,t(M)?`./${t(M).path}?clean`:"")}),x(()=>o(),()=>{s(D,ja(o().url.pathname))}),x(()=>(o(),xo),()=>{s(z,o().url.pathname.replace(xo,"").split("/").filter(Boolean)[0]??"")}),x(()=>(t(ht),t(lt),Z(_()),Z(T())),()=>{s(nt,t(ht)>0&&t(lt)>0?Math.min(t(ht)/_(),t(lt)/T()):0)}),x(()=>(t(dt),t($),Z(_()),Z(T())),()=>{s(X,t(dt)>0&&t($)>0?Math.min(t(dt)/_(),t($)/T()):0)}),x(()=>(t(z),Z(k())),()=>{s(at,Oi(t(z),k()))}),x(()=>t(L),()=>{t(L)||(s(ot,""),s(At,-1))}),x(()=>(t(at),t(ot)),()=>{s(st,Fi(t(at),t(ot)))}),x(()=>t(ot),()=>{s(kt,t(ot).trim().length>0)}),x(()=>(t(kt),t(st),Z(k())),()=>{s(tt,t(kt)?t(st).map(b=>({path:b.path,title:b.title,number:b.number,snippet:b.snippet})):k().map((b,wt)=>({path:b.path,title:b.title,number:wt+1})))}),x(()=>(t(kt),t(O)),()=>{s(C,t(kt)?-1:t(O))}),x(()=>(t(ot),t(Dt)),()=>{t(ot)!==t(Dt)&&(s(Dt,t(ot)),s(At,-1))}),x(()=>r(),()=>{s(U,r()?"▭ Bars: hidden":"▭ Bars: shown")}),x(()=>t(Ie),()=>{s(j,t(Ie)?"NOT ALLOWED":"EDIT NOTE")}),x(()=>t(Ie),()=>{s(q,t(Ie)?"Editing notes needs the dev server (pnpm dev) — there is no source to write here.":"Edit this slide's speaker note (E)")}),x(()=>t(Qe),()=>{s(w,t(Qe)!=null)}),x(()=>(t(ts),t(ln),t(lt)),()=>{t(ts)&&t(ln)&&t(lt)&&P()}),zn(),_n();var Zt=qm(),ue=Ut(Zt),He=h(ue),Ce=d(h(He),2),Ge=h(Ce);{var te=b=>{var wt=Pm();W(()=>{H(wt,"src",t(B)),ne(wt,`width:${_()??""}px; height:${T()??""}px; transform: translate(-50%, -50%) scale(${t(nt)??""});`)}),f(b,wt)};K(Ge,b=>{t(B)&&b(te)})}p(Ce),p(He);var Bt=d(He,2),Xt=h(Bt),oe=h(Xt);p(Xt);var Me=d(Xt,2),Be=h(Me);{var jt=b=>{var wt=Cm();W(()=>{H(wt,"src",t(I)),ne(wt,`width:${_()??""}px; height:${T()??""}px; transform: translate(-50%, -50%) scale(${t(X)??""});`)}),f(b,wt)},Mt=b=>{var wt=Mm();f(b,wt)};K(Be,b=>{t(I)?b(jt):b(Mt,-1)})}p(Me),p(Bt),p(ue);var Jt=d(ue,2);{var Ae=b=>{Em(b,{get route(){return o(),rt(()=>o().url.pathname)},$$events:{close:()=>s(Ye,!1)}})};K(Jt,b=>{t(Ye)&&b(Ae)})}var be=d(Jt,2);let ee;Ne(be,b=>s(Xe,b),()=>t(Xe));var ae=d(be,2),bn=h(ae),Tt=h(bn),Nt=h(Tt),Re=h(Nt);jn(Re,{text:"OVERVIEW",mnemonic:"O",get isSelected(){return g()},$$events:{click:en}}),p(Nt);var ye=d(Nt,2);let Ct;var nn=h(ye);{let b=xn(()=>t(L)?"ToC ▾":"ToC ▴");jn(nn,{get text(){return t(b)},mnemonic:"T",get isSelected(){return t(L)},$$events:{click:()=>s(L,!t(L))}})}var ie=d(nn,2);{var Tn=b=>{var wt=Om(),Wt=h(wt);rs(Wt),ao(()=>Ns(Wt,()=>t(ot),pn=>s(ot,pn))),ao(()=>Q("keydown",Wt,St)),wo(Wt,pn=>Et==null?void 0:Et(pn));var je=d(Wt,2),_s=h(je);{var Rn=pn=>{var On=Dm(),Ls=h(On);p(On),W(Cn=>xt(Ls,`No slides match "${Cn??""}".`),[()=>(t(ot),rt(()=>t(ot).trim()))]),f(pn,On)},Qn=pn=>{var On=Rm();In(On,5,()=>t(tt),ys,(Ls,Cn,Yo)=>{var Co=Fm(),u=h(Co);let V;var ut=h(u),Lt=h(ut,!0);p(ut);var me=d(ut,2),Ee=h(me,!0);p(me);var It=d(me,2);{var ze=_e=>{var Se=zm(),us=h(Se,!0);p(Se),W(()=>xt(us,(t(Cn),rt(()=>t(Cn).snippet)))),f(_e,Se)};K(It,_e=>{t(Cn),rt(()=>t(Cn).snippet)&&_e(ze)})}p(u),ao(()=>Q("click",u,()=>R(t(Cn).path))),wo(u,(_e,Se)=>bt==null?void 0:bt(_e,Se),()=>Yo===t(At)),p(Co),W(()=>{V=Pt(u,1,"svelte-lv6u7q",null,V,{current:t(Cn).path===t(G),selected:Yo===t(At)}),xt(Lt,(t(Cn),rt(()=>t(Cn).number??""))),xt(Ee,(t(Cn),rt(()=>t(Cn).title)))}),f(Ls,Co)}),p(On),f(pn,On)};K(_s,pn=>{t(kt),t(tt),rt(()=>t(kt)&&t(tt).length===0)?pn(Rn):pn(Qn,-1)})}p(je),p(wt),f(b,wt)};K(ie,b=>{t(L)&&b(Tn)})}p(ye),Ne(ye,b=>s(Y,b),()=>t(Y));var Ze=d(ye,2);let cn;var sn=h(Ze);{let b=xn(()=>t(yt)?"☑ Checks ▾":"☑ Checks ▴"),wt=xn(()=>t(yt)?"☑ Checks ▾":"☑ Checks ▴");jn(sn,{get text(){return t(b)},get hoverText(){return t(wt)},mnemonic:"C",get isSelected(){return t(yt)},$$events:{click:()=>s(yt,!t(yt))}})}var Nn=d(sn,2);{var Gn=b=>{var wt=Lm(),Wt=h(wt),je=d(Wt,2);p(wt),Q("click",Wt,Qt),Q("click",je,Vt),f(b,wt)};K(Nn,b=>{t(yt)&&b(Gn)})}p(Ze),Ne(Ze,b=>s($t,b),()=>t($t));var we=d(Ze,2),Pe=h(we);jn(Pe,{get text(){return t(U)},get hoverText(){return t(U)},mnemonic:"B",get isSelected(){return r()},$$events:{click:vn}}),p(we);var Ke=d(we,2),ws=h(Ke);jn(ws,{text:"● REC",hoverText:"● REC",mnemonic:"R",$$events:{click:zt}}),p(Ke);var qe=d(Ke,2),Vn=h(qe);{let b=xn(()=>t(Ie)?"":"E");jn(Vn,{get text(){return t(j)},get hoverText(){return t(j)},get mnemonic(){return t(b)},get isSelected(){return t(Ye)},$$events:{click:cs}})}p(qe);var es=d(qe,2);{var ds=b=>{var wt=Im();let Wt;var je=h(wt);{let Qn=xn(()=>t(Rt)?"✎ Annotate ▾":"✎ Annotate ▴"),pn=xn(()=>t(Rt)?"✎ Annotate ▾":"✎ Annotate ▴");jn(je,{get text(){return t(Qn)},get hoverText(){return t(pn)},mnemonic:"A",get isSelected(){return t(Rt)},$$events:{click:()=>s(Rt,!t(Rt))}})}var _s=d(je,2);{var Rn=Qn=>{var pn=$m(),On=h(pn),Ls=h(On);p(On);var Cn=d(On,2);p(pn),W(()=>{On.disabled=(m(),rt(()=>m().length===0)),xt(Ls,`Reset this slide${m(),rt(()=>m().length?` (${m().length})`:"")??""}`)}),Q("click",On,de),Q("click",Cn,re),f(Qn,pn)};K(_s,Qn=>{t(Rt)&&Qn(Rn)})}p(wt),Ne(wt,Qn=>s(pe,Qn),()=>t(pe)),W(()=>Wt=Pt(wt,1,"toc checks svelte-lv6u7q",null,Wt,{open:t(Rt)})),f(b,wt)};K(es,b=>{i()&&b(ds)})}p(Tt);var Ot=d(Tt,2),Kt=h(Ot);{let b=xn(()=>(t(E),rt(()=>!t(E).first)));jn(Kt,{text:"FIRST",get isDisabled(){return t(b)},$$events:{click:()=>gt(t(E).first,"back")}})}var le=d(Kt,2);{let b=xn(()=>(t(E),rt(()=>!t(E).prev)));jn(le,{text:"◀ PREV",get isDisabled(){return t(b)},$$events:{click:()=>gt(t(E).prev,"back")}})}var De=d(le,2);jn(De,{text:"CONTINUE",$$events:{click:vt}});var on=d(De,2);{let b=xn(()=>(t(E),rt(()=>!t(E).next)));jn(on,{text:"NEXT ▶",get isDisabled(){return t(b)},$$events:{click:()=>gt(t(E).next,"forward")}})}var yn=d(on,2);{let b=xn(()=>(t(E),rt(()=>!t(E).last)));jn(yn,{text:"LAST",get isDisabled(){return t(b)},$$events:{click:()=>gt(t(E).last,"forward")}})}p(Ot);var Bn=d(Ot,2);vm(Bn,{onCommand:pt}),p(bn);var Kn=d(bn,2),Cs=h(Kn),ks=h(Cs),hs=d(ks),Yn=h(hs);p(hs),p(Cs);var xs=d(Cs,2),Ys=h(xs),Qs=h(Ys);p(Ys);var Ms=d(Ys,2);let Ao;var Ds=h(Ms);let jo;var Uo=h(Ds);{var Wo=b=>{var wt=Hm();f(b,wt)},Go=b=>{var wt=Bm();f(b,wt)};K(Uo,b=>{t(w)?b(Wo):b(Go,-1)})}p(Ds);var ns=d(Ds,2);let Po;var Xs=h(ns);p(ns);var Vo=d(ns,2);{var co=b=>{var wt=Km(),Wt=h(wt);rs(Wt);var je=d(Wt,2),_s=d(je,2);p(wt),Ns(Wt,()=>t(N),Rn=>s(N,Rn)),Q("keydown",Wt,Rn=>{Rn.key==="Enter"&&Gt()}),Q("click",je,Gt),Q("click",_s,he),f(b,wt)};K(Vo,b=>{t(gn)&&b(co)})}p(Ms),Ne(Ms,b=>s(Wn,b),()=>t(Wn)),p(xs),p(Kn),p(ae),W(()=>{ne(Ce,`aspect-ratio: ${_()??""} / ${T()??""};`),xt(oe,`NEXT ▸ ${t(M),rt(()=>t(M)?t(M).title:"— end of deck —")??""}`),ne(Me,`aspect-ratio: ${_()??""} / ${T()??""};`),ee=Pt(be,1,"splitter no-print svelte-lv6u7q",null,ee,{dragging:t(Je)}),Ct=Pt(ye,1,"toc svelte-lv6u7q",null,Ct,{open:t(L)}),cn=Pt(Ze,1,"toc checks svelte-lv6u7q",null,cn,{open:t(yt)}),H(qe,"title",t(q)),xt(ks,`${t(F),rt(()=>t(F)?t(F).title:"")??""} `),xt(Yn,`${t(O)>=0?t(O)+1:"?"} / ${Z(k()),rt(()=>k().length)??""}`),xt(Qs,`🕑 ${t(En)??""}`),Ao=Pt(Ms,1,"timer svelte-lv6u7q",null,Ao,{open:t(gn)}),jo=Pt(Ds,1,"pause-btn svelte-lv6u7q",null,jo,{paused:t(w)}),H(Ds,"title",t(w)?"Resume timer":"Pause timer"),H(Ds,"aria-label",t(w)?"Resume timer":"Pause timer"),Po=Pt(ns,1,"elapsed svelte-lv6u7q",null,Po,{paused:t(w)}),xt(Xs,`⏱ ${t(Pn)??""}`)}),yo(Ce,"clientWidth",b=>s(ht,b)),yo(Ce,"clientHeight",b=>s(lt,b)),yo(Me,"clientWidth",b=>s(dt,b)),yo(Me,"clientHeight",b=>s($,b)),Q("pointerdown",be,J),Q("pointermove",be,ct),Q("pointerup",be,qt),Q("click",Ds,Ps),Q("click",ns,it),f(n,Zt),We(),y()}const vr="livePointer";function Um(n){if(!n||!n.has("pointer"))return null;const e=(n.get("pointer")??"").trim().toLowerCase();return e!=="off"&&e!=="false"&&e!=="0"}function Wm(n,e){return n!==null?n:e===!0}function Gm(n){return n==="dot"||n==="ring"?n:"arrow"}const fr=40;function Vm(n){const e=Number(n);return!Number.isFinite(e)||e<=0?fr:Math.min(200,Math.max(8,e))}function Ym(n,e){if(n==="arrow"){const o=-.125*e;return[o,o]}return[-e/2,-e/2]}function rl(){try{return ya(localStorage.getItem(vr))}catch{return null}}const gr=$e(rl()),il=$e(!1),br=ro([gr,il],([n,e])=>Wm(n,e));function ll(n){try{localStorage.setItem(vr,String(n))}catch{}gr.set(n)}function ta(){ll(!ve(br))}function Qm(n){il.set(n===!0)}function Xm(n){const e=Um(n.searchParams);e!==null&&ll(e)}window.addEventListener("storage",n=>{(n.key===vr||n.key===null)&&gr.set(rl())});var Jm=S('<span class="live-ripple svelte-1kpigwc"></span>'),Zm=ls('<svg viewBox="0 0 24 24" width="100%" height="100%" class="svelte-1kpigwc"><circle cx="12" cy="12" r="8" fill="var(--live-pointer-fill, #ffd23f)" stroke="var(--live-pointer-outline, rgba(0, 0, 0, 0.8))" stroke-width="1.4" class="svelte-1kpigwc"></circle></svg>'),tv=ls('<svg viewBox="0 0 24 24" width="100%" height="100%" class="svelte-1kpigwc"><circle cx="12" cy="12" r="8" fill="none" stroke="var(--live-pointer-fill, #ffd23f)" stroke-width="2.5" class="svelte-1kpigwc"></circle></svg>'),ev=ls('<svg viewBox="0 0 24 24" width="100%" height="100%" class="svelte-1kpigwc"><path d="M3 3 L10.07 19.97 L12.58 12.58 L19.97 10.07 Z" fill="var(--live-pointer-fill, #ffd23f)" stroke="var(--live-pointer-outline, rgba(0, 0, 0, 0.8))" stroke-width="1.4" stroke-linejoin="round" class="svelte-1kpigwc"></path></svg>'),nv=S('<span class="live-glyph svelte-1kpigwc"><!></span>'),sv=S('<div aria-hidden="true"><!> <!></div>');function ov(n,e){Ue(e,!0);const o=()=>mt(br,"$livePointer",r),[r,a]=Hn();let i=v(e,"shape",3,"arrow"),l=v(e,"size",3,fr),g=v(e,"style",3,""),m=v(e,"id",3,""),A=v(e,"class",3,"");const y=Oe(()=>Gm(i())),G=Oe(()=>Vm(l())),O=Oe(()=>Ym(t(y),t(G)));let F=rn(0),E=rn(0),M=rn(!1),B=rn(Ha([])),I=0;function D(C){s(F,C.clientX,!0),s(E,C.clientY,!0),s(M,!0)}function z(C){D(C);const U={id:I++,x:C.clientX,y:C.clientY};s(B,[...t(B),U],!0),setTimeout(()=>{s(B,t(B).filter(j=>j.id!==U.id),!0)},700)}function nt(){s(M,!1)}let X=!1;function at(C){if(C===X)return;X=C;const U=document.documentElement,j={capture:!0,passive:!0};C?(U.classList.add("gp-live-pointer"),window.addEventListener("pointermove",D,j),window.addEventListener("pointerdown",z,j),U.addEventListener("mouseleave",nt)):(U.classList.remove("gp-live-pointer"),window.removeEventListener("pointermove",D,j),window.removeEventListener("pointerdown",z,j),U.removeEventListener("mouseleave",nt),s(M,!1),s(B,[],!0))}Ws(()=>{at(o())}),is(()=>at(!1));var st=mn(),kt=Ut(st);{var tt=C=>{var U=sv(),j=h(U);In(j,17,()=>t(B),k=>k.id,(k,_)=>{var T=Jm();W(()=>ne(T,`left:${t(_).x??""}px; top:${t(_).y??""}px; --live-ripple-size:${t(G)??""}px;`)),f(k,T)});var q=d(j,2);{var w=k=>{var _=nv(),T=h(_);{var ft=gt=>{var R=Zm();f(gt,R)},_t=gt=>{var R=tv();f(gt,R)},et=gt=>{var R=ev();f(gt,R)};K(T,gt=>{t(y)==="dot"?gt(ft):t(y)==="ring"?gt(_t,1):gt(et,-1)})}p(_),W(()=>ne(_,`width:${t(G)??""}px; height:${t(G)??""}px; transform: translate3d(${t(F)+t(O)[0]}px, ${t(E)+t(O)[1]}px, 0);`)),f(k,_)};K(q,k=>{t(M)&&k(w)})}p(U),W(()=>{Pt(U,1,`live-pointer no-print ${A()??""}`,"svelte-1kpigwc"),H(U,"id",m()||void 0),ne(U,g()||void 0)}),f(C,U)};K(kt,C=>{o()&&C(tt)})}f(n,st),We(),a()}const av={mod:"mod",cmd:"cmd",command:"cmd",meta:"cmd","⌘":"cmd",ctrl:"ctrl",control:"ctrl","⌃":"ctrl",alt:"alt",opt:"alt",option:"alt","⌥":"alt",shift:"shift","⇧":"shift",win:"win",windows:"win",super:"win",enter:"enter",return:"enter",esc:"esc",escape:"esc",tab:"tab",space:"space",spacebar:"space",backspace:"backspace",bksp:"backspace",del:"delete",delete:"delete",ins:"insert",insert:"insert",up:"up",arrowup:"up",down:"down",arrowdown:"down",left:"left",arrowleft:"left",right:"right",arrowright:"right",pgup:"pageup",pageup:"pageup",pgdn:"pagedown",pagedown:"pagedown",home:"home",end:"end"},rv={cmd:"Cmd",ctrl:"Ctrl",alt:"Alt",shift:"Shift",win:"Win",enter:"Enter",esc:"Esc",tab:"Tab",space:"Space",backspace:"Backspace",delete:"Delete",insert:"Insert",pageup:"Page Up",pagedown:"Page Down",home:"Home",end:"End"},ti={up:"↑",down:"↓",left:"←",right:"→"},ei={cmd:"⌘",ctrl:"⌃",alt:"⌥",shift:"⇧",enter:"↩",esc:"⎋",tab:"⇥",space:"␣",backspace:"⌫",delete:"⌦",pageup:"⇞",pagedown:"⇟",home:"↖",end:"↘"};function iv(n){const e=[];let o="";for(const r of n){if(r!=="+"){o+=r;continue}o?(e.push(o),o=""):e[e.length-1]!=="+"&&e.push("+")}return o&&e.push(o),e}function lv(n,e="pc",o=!0){if(typeof n!="string")return"";const r=n.trim();if(!r)return"";let a=av[r.toLowerCase()];return a==="mod"&&(a=e==="mac"?"cmd":"ctrl"),a?ti[a]?ti[a]:e==="mac"&&o&&ei[a]?ei[a]:rv[a]??r:[...r].length===1?r.toUpperCase():r}function ni(n,e="pc",o=!0){return typeof n!="string"?[]:n.trim().split(/\s+/).filter(Boolean).map(r=>iv(r).map(a=>lv(a,e,o)).filter(Boolean)).filter(r=>r.length>0)}function cv(n="pc",e=!0){return n==="mac"&&e?"":"+"}function pv(n){var o;if(!n)return"pc";const e=((o=n.userAgentData)==null?void 0:o.platform)||n.platform||n.userAgent||"";return/mac|iphone|ipad|ipod/i.test(e)?"mac":"pc"}var dv=S('<span class="then svelte-t8vayc" aria-hidden="true"> </span>'),hv=S('<span class="join svelte-t8vayc"> </span>'),uv=S('<!> <kbd class="cap svelte-t8vayc"> </kbd>',1),mv=S('<!> <kbd class="chord svelte-t8vayc"></kbd>',1),vv=S("<span></span>"),fv=S('<span><kbd class="chord svelte-t8vayc"><kbd class="cap svelte-t8vayc"><!></kbd></kbd></span>');function ea(n,e){const o=Dl(e);Ue(e,!1);const r=c(),a=c(),i=c(),l=c(),g=c();let m=v(e,"keys",8,""),A=v(e,"platform",8,"pc"),y=v(e,"symbols",8,!0),G=v(e,"join",8,null),O=v(e,"then",8,"then"),F=v(e,"style",8,""),E=v(e,"id",8,""),M=v(e,"class",8,""),B=c("pc");Jn(()=>{A()==="auto"&&s(B,pv(globalThis.navigator))}),x(()=>(Z(A()),t(B)),()=>{s(r,A()==="auto"?t(B):A()==="mac"?"mac":"pc")}),x(()=>(Z(m()),t(r),Z(y())),()=>{s(a,ni(m(),t(r),y()))}),x(()=>(Z(G()),t(r),Z(y())),()=>{s(i,G()??cv(t(r),y()))}),x(()=>(t(r),Z(y())),()=>{s(l,t(r)==="mac"&&y())}),x(()=>(t(l),Z(m()),t(r),Z(O())),()=>{s(g,t(l)?ni(m(),t(r),!1).map(X=>X.join(" ")).join(`, ${O()||"then"} `):"")}),zn(),_n();var I=mn(),D=Ut(I);{var z=X=>{var at=vv();In(at,5,()=>t(a),ys,(st,kt,tt)=>{var C=mv(),U=Ut(C);{var j=w=>{var k=dv(),_=h(k,!0);p(k),W(()=>xt(_,O())),f(w,k)};K(U,w=>{tt>0&&O()&&w(j)})}var q=d(U,2);In(q,5,()=>t(kt),ys,(w,k,_)=>{var T=uv(),ft=Ut(T);{var _t=R=>{var pt=hv(),vt=h(pt,!0);p(pt),W(()=>xt(vt,t(i))),f(R,pt)};K(ft,R=>{_>0&&t(i)&&R(_t)})}var et=d(ft,2),gt=h(et,!0);p(et),W(()=>xt(gt,t(k))),f(w,T)}),p(q),W(()=>H(q,"aria-hidden",t(l)?"true":void 0)),f(st,C)}),p(at),W(()=>{Pt(at,1,`kbd ${M()??""}`,"svelte-t8vayc"),H(at,"id",E()||void 0),ne(at,F()),H(at,"aria-label",t(l)?t(g):void 0)}),f(X,at)},nt=X=>{var at=fv(),st=h(at),kt=h(st),tt=h(kt);ar(tt,e,"default",{},null),p(kt),p(st),p(at),W(()=>{Pt(at,1,`kbd ${M()??""}`,"svelte-t8vayc"),H(at,"id",E()||void 0),ne(at,F())}),f(X,at)};K(D,X=>{t(a),rt(()=>t(a).length)?X(z):rt(()=>o.default)&&X(nt,1)})}f(n,I),We()}const ha=Ko("geekpresent:onboard:done",!1,{codec:qo(),sync:!0});function Ks(){ve(ha)||ha.set(!0)}const cl=8e3;function gv(n){return typeof n=="number"&&Number.isFinite(n)&&n>=0?n:cl}function pl(n,e){return No(n).findIndex(o=>o.path===e)}function bv(n,e){return pl(n,e)===0&&No(n).length>1}function yv(n,e){return pl(n,e)>0}function wv(n){return n.suppressed?!1:!!n.force||n.offered&&!n.done&&n.firstSlide}const kv=new Set([" ","Spacebar","ArrowRight","ArrowLeft","PageDown","PageUp"]),xv=new Set(["Enter","ArrowDown","ArrowUp"]);function _v(n,e={}){return e.ctrl||e.meta||e.alt?"none":kv.has(n)?"explore":xv.has(n)?"stray":"none"}var Sv=S('<div class="edge top gp-chrome no-print svelte-1tvxpbz" aria-hidden="true"></div> <div class="edge bottom gp-chrome no-print svelte-1tvxpbz" aria-hidden="true"></div>',1),Ev=S('<p class="row alt-bars svelte-1tvxpbz"><!> tool bar <span class="where svelte-1tvxpbz">(top)</span> + nav bar <span class="where svelte-1tvxpbz">(bottom)</span></p> <p class="row svelte-1tvxpbz">or point at the <b class="svelte-1tvxpbz">top</b> or <b class="svelte-1tvxpbz">bottom</b> edge of the window</p>',1),Tv=S(`<div><!> <div role="status" aria-live="polite"><p class="title svelte-1tvxpbz">New here? Here's how to get around.</p> <p class="row svelte-1tvxpbz"><!> next slide <span class="sep svelte-1tvxpbz" aria-hidden="true">·</span> <!> next step <span class="sep svelte-1tvxpbz" aria-hidden="true">·</span> <!> back</p> <!> <button type="button" class="got-it svelte-1tvxpbz">Got it</button></div></div>`);function Nv(n,e){Ue(e,!1);const o=()=>mt(ha,"$onboardDone",r),[r,a]=Hn(),i=c(),l=c();let g=v(e,"offered",8,!0),m=v(e,"firstSlide",8,!1),A=v(e,"suppressed",8,!1),y=v(e,"bars",8,!0),G=v(e,"delayMs",8,8e3),O=v(e,"force",8,!1),F=v(e,"themeClass",8,""),E=v(e,"style",8,""),M=v(e,"id",8,""),B=v(e,"class",8,""),I=c(!1),D=c(!1),z=null,nt=c(!1);function X(_){t(D)||z||(z=setTimeout(st,_))}function at(){z&&clearTimeout(z),z=null,s(D,!1)}function st(){z&&clearTimeout(z),z=null,s(D,!0)}function kt(){s(nt,!0),Ks()}const tt='a, button, input, textarea, select, label, [contenteditable], [role="button"], .overlay, .gp-chrome';function C(_){if(!t(l)||io(_.target))return;const T=_v(_.key,{ctrl:_.ctrlKey,meta:_.metaKey,alt:_.altKey});T==="explore"?kt():T==="stray"&&st()}function U(_){var ft;if(!t(l))return;const T=_.target;(ft=T==null?void 0:T.closest)!=null&&ft.call(T,tt)||st()}function j(){t(l)&&st()}Jn(()=>(O()&&ha.set(!1),s(I,!0),window.addEventListener("keydown",C,!0),window.addEventListener("pointerdown",U,!0),window.addEventListener("wheel",j,{capture:!0,passive:!0}),()=>{window.removeEventListener("keydown",C,!0),window.removeEventListener("pointerdown",U,!0),window.removeEventListener("wheel",j,{capture:!0}),at()})),x(()=>(Z(O()),t(nt)),()=>{s(i,O()&&!t(nt))}),x(()=>(t(I),Z(g()),o(),Z(m()),Z(A()),t(i)),()=>{s(l,t(I)&&wv({offered:g(),done:o(),firstSlide:m(),suppressed:A(),force:t(i)}))}),x(()=>(t(l),t(i),Z(G())),()=>{t(l)&&t(i)?st():t(l)?X(gv(G())):at()}),zn(),_n();var q=mn(),w=Ut(q);{var k=_=>{var T=Tv(),ft=h(T);{var _t=$=>{var L=Sv();Le(2),f($,L)};K(ft,$=>{y()&&$(_t)})}var et=d(ft,2),gt=d(h(et),2),R=h(gt);ea(R,{children:($,L)=>{Le();var Y=as("→");f($,Y)},$$slots:{default:!0}});var pt=d(R,4);ea(pt,{children:($,L)=>{Le();var Y=as("Space");f($,Y)},$$slots:{default:!0}});var vt=d(pt,4);ea(vt,{children:($,L)=>{Le();var Y=as("←");f($,Y)},$$slots:{default:!0}}),Le(),p(gt);var ht=d(gt,2);{var lt=$=>{var L=Ev(),Y=Ut(L),ot=h(Y);ea(ot,{keys:"Alt+.",platform:"auto"}),Le(4),p(Y),Le(2),f($,L)};K(ht,$=>{y()&&$(lt)})}var dt=d(ht,2);p(et),p(T),W(()=>{Pt(T,1,`onboard-theme ${F()??""}`,"svelte-1tvxpbz"),Pt(et,1,`onboard-hint gp-chrome no-print ${B()??""}`,"svelte-1tvxpbz"),H(et,"id",M()||void 0),ne(et,E())}),Q("click",dt,kt),f(_,T)};K(w,_=>{t(l)&&t(D)&&_(k)})}f(n,q),We(),a()}let Rs=null;function Av(n){if(typeof window>"u")return null;const e={...n,ts:Date.now()};try{sessionStorage.setItem(rp,ip(e))}catch{}const o=`${xo}/_source-edit`,r="popup=yes,width=1280,height=900,menubar=no,toolbar=no,location=no,status=no";if(!Rs||Rs.closed)Rs=window.open(o,lp,r);else{Rs.focus();try{Rs.postMessage({type:Br,...e},window.location.origin)}catch{}}if(Rs&&!Rs.closed){const a=Rs,i=()=>{try{a.postMessage({type:Br,...e},window.location.origin)}catch{}};setTimeout(i,50),setTimeout(i,300)}return Rs}const Sa=$e(new Set),Pv=new Map,Cv=ro(Sa,n=>n.size>0),dl=ro([Sa,lo],([n,e])=>n.size>0||e),hl=ro([Sa,lo],([n,e])=>e||n.size>0);ro([dl,hl],([n,e])=>n||e);const Ja=$e(!1),ua=$e(null);function ul(){return typeof location>"u"?"":location.pathname}async function si(){if(ve(Sa).size>0){ua.set(null),Ja.set(!0);return}if(!ve(lo))return;const n=ul(),e=await _i(n);if(!e.ok||typeof e.content!="string"){console.warn("[SOURCE]",e.error??"could not load page source");return}ua.set({code:e.content,path:e.file??n,route:n}),Ja.set(!0)}async function La(){const n=[...Pv.values()],e=n[n.length-1];if(e){e();return}if(!ve(lo)){console.warn("[EDIT] no ViewSource on this slide and SAVE is not available");return}const o=ul(),r=await _i(o);if(!r.ok||typeof r.content!="string"){console.warn("[EDIT]",r.error??"could not load page source");return}Av({route:o,path:r.file??"",source:r.content,language:"svelte",canSave:!0})?Za():console.warn("[EDIT] popup blocked — allow popups for this origin to edit source in a separate window")}function Za(){Ja.set(!1),ua.set(null)}function Mv(n){switch(n.key){case"ArrowUp":return"up";case"ArrowDown":return"down";case"ArrowLeft":return"left";case"ArrowRight":return"right";default:return""}}function mo(n,e,o){if(o<=0)return 0;const r=Number.isFinite(n)?Math.trunc(n):0,a=Number.isFinite(e)?Math.trunc(e):0;return((r+a)%o+o)%o}function vo(n,e){if(!e||!n.length)return-1;const o=n.indexOf(e);if(o>=0)return o;for(let r=0;r<n.length;r++)if(n[r].contains(e))return r;return-1}function Dv(n){return n.printOpen&&(n.focusInPrint||n.focusOnHamburger||n.focusInMoreDrop)?"print":n.moreOpen&&(n.focusInMoreDrop||n.focusOnHamburger||n.focusOnBar)||n.moreOpen?"more":n.armed?"bar":"none"}function fo(n,e,o,r){return!e||n==="none"||r<0?null:n==="bar"?e==="left"?mo(o<0?0:o,-1,r):e==="right"?mo(o<0?-1:o,1,r):null:n==="more"?e==="down"?o<0?r>0?0:null:mo(o,1,r):e==="up"?o<=0?-1:mo(o,-1,r):null:n==="print"?e==="down"?mo(o<0?-1:o,1,r):e==="up"?mo(o<0?0:o,-1,r):e==="left"?-1:null:null}var zv=S('<div class="close svelte-1n1yff6" role="button" tabindex="-1">CLOSE</div>'),Fv=S('<div class="link svelte-1n1yff6"><a target="_blank" class="svelte-1n1yff6"> </a></div>'),Rv=S('<div><div class="img-box svelte-1n1yff6" role="dialog" tabindex="-1"><!> <!> <!></div></div>');function Ov(n,e){Ue(e,!1);let o=v(e,"width",8),r=v(e,"height",8),a=v(e,"expanded",12,!1),i=v(e,"showClose",8,!0),l=v(e,"scrollable",8,!1),g=v(e,"top",8,null),m=v(e,"left",8,null),A=v(e,"bottom",8,null),y=v(e,"right",8,null),G=v(e,"linkUrl",8,null),O=v(e,"linkText",8,"LINK"),F=v(e,"shadowOpacity",8,.8),E=v(e,"onClick",8,null),M=v(e,"containsExternal",8,null),B=v(e,"style",8,""),I=v(e,"id",8,""),D=v(e,"class",8,""),z=c();function nt(){a(!1)}function X(T){T.key==="Escape"&&nt()}function at(T){!a()||!t(z)||t(z).contains(T.target)||M()&&M()(T.target)||nt()}let st=!1;function kt(){st||(document.addEventListener("click",at),st=!0)}function tt(){st&&(document.removeEventListener("click",at),st=!1)}Jn(()=>(window.addEventListener("keydown",X),()=>{window.removeEventListener("keydown",X),tt()})),x(()=>Z(a()),()=>{a()?setTimeout(kt,0):tt()}),zn(),_n();var C=Rv(),U=h(C),j=h(U);ar(j,e,"default",{},null);var q=d(j,2);{var w=T=>{var ft=zv();Q("click",ft,nt),Q("keydown",ft,nt),f(T,ft)};K(q,T=>{i()&&T(w)})}var k=d(q,2);{var _=T=>{var ft=Fv(),_t=h(ft),et=h(_t,!0);p(_t),p(ft),W(()=>{H(_t,"href",G()),xt(et,O())}),f(T,ft)};K(k,T=>{G()&&T(_)})}p(U),Ne(U,T=>s(z,T),()=>t(z)),p(C),W(()=>{Pt(C,1,`parent ${a()?"expanded":""} ${D()??""}`,"svelte-1n1yff6"),H(C,"id",I()||void 0),ne(C,`--custom-top: ${g()??""}; --custom-left: ${m()??""}; --custom-bottom: ${A()??""}; --custom-right: ${y()??""}; --shadow-opacity: ${F()??""}; --scrollable: ${l()?"scroll":"hidden"}; ${B()??""}`),ne(U,`--full-width: ${o()??""}px; --full-height: ${r()??""}px;`)}),Q("click",U,()=>E()&&E()()),f(n,C),We()}var Lv=S('<div class="code-portal-mount"></div>'),$v=S("<div></div> <!>",1);function Iv(n,e){Ue(e,!1);let o=v(e,"code",8,""),r=v(e,"language",8,"java"),a=v(e,"width",8,"1200px"),i=v(e,"height",8,"600px"),l=v(e,"fontSize",8,20),g=v(e,"foldAllAtStart",8,!1),m=v(e,"readOnly",8,!0),A=v(e,"expanded",8,!0),y=v(e,"revealLines",24,()=>[]),G=v(e,"cursorLine",8,1),O=v(e,"style",8,""),F=v(e,"id",8,""),E=v(e,"class",8,""),M,B=c(),I=c(),D,z=c(null),nt=c(!1),X=c(null),at=c(0);const st=.5,kt=3;let tt;function C(){if(tt!==void 0||!t(B))return;let L=t(B).parentElement;for(;L&&L!==document.body;){const Y=getComputedStyle(L);if(Y.overflowX==="hidden"||Y.overflowY==="hidden"||Y.overflow==="clip"){tt=L;return}L=L.parentElement}tt=null}function U(){D||!ia||(D=document.createElement("div"),D.className="code-portal-host",document.body.appendChild(D))}function j(){if(!t(B)||!t(I)||!D)return;t(I).parentElement!==D&&D.appendChild(t(I));const L=t(B).getBoundingClientRect();if(Ve(I,t(I).style.left=`${L.left}px`),Ve(I,t(I).style.top=`${L.top}px`),Ve(I,t(I).style.width=`${L.width}px`),Ve(I,t(I).style.height=`${L.height}px`),!t(nt)){C();const Dt=(tt??t(B)).getBoundingClientRect(),se=!t(X)||Math.abs(Dt.left-t(X).left)>st||Math.abs(Dt.top-t(X).top)>st||Math.abs(Dt.width-t(X).width)>st||Math.abs(Dt.height-t(X).height)>st;s(at,se?0:t(at)+1),s(X,{left:Dt.left,top:Dt.top,width:Dt.width,height:Dt.height}),t(at)>=kt&&(s(nt,!0),Ve(I,t(I).style.visibility="visible"))}if(!M)return;const Y=t(B).offsetWidth,ot=Y>0?L.width/Y:1,At=Number.isFinite(ot)&&ot>0?l()*ot:l();M.updateOptions({fontSize:At}),M.layout({width:L.width,height:L.height})}function q(){j(),s(z,requestAnimationFrame(q))}let w=!1;function k(L){return!!(D&&L instanceof Node&&D.contains(L))}function _(){return M?M.getValue():o()}function T(){return w}function ft(){w=!1}function _t(L){M&&M.setValue(L),w=!1}function et(L,Y){M&&(M.updateOptions({readOnly:Y}),!w&&M.getValue()!==L&&M.setValue(L))}function gt(L){L.forEach(Y=>{if(Object.prototype.toString.call(Y)==="[object Array]"){setTimeout(function(){gt(Y)},200);return}M.setSelection({startLineNumber:Y,startColumn:0,endLineNumber:Y,endColumn:1}),M.revealLine(G()),M.trigger("keyboard","editor.unfold")})}function R(L=[]){M!=null&&(L.length===0&&(L=y()),g()?setTimeout(function(){M.trigger("keyboard","editor.foldAll"),gt(y())},200):y().length>0&&M.setScrollTop(M.getTopForLineNumber(y()[0])))}Jn(()=>{let L=!1;return cp().then(async Y=>{const ot=await pp(Y,r());L||pt(Y,ot)}).catch(Y=>console.warn("[Code] Monaco did not load:",Y)),()=>{L=!0,t(z)!=null&&cancelAnimationFrame(t(z)),M&&M.dispose(),D&&(D.remove(),D=void 0)}});function pt(L,Y){t(I)&&(M=L.editor.create(t(I),{value:o(),fontSize:l(),fontFamily:"Fira Code, Menlo, Monaco, 'Courier New', monospace",fontLigatures:!0,language:Y,minimap:{enabled:!0},folding:!0,automaticLayout:!0,readOnly:m(),theme:dp,foldingImportsByDefault:!0}),M.onDidChangeModelContent(()=>{w=M.getValue()!==o()}),R())}x(()=>(t(I),Z(A()),t(z)),()=>{U(),t(I)&&(A()?Ve(I,t(I).style.display=""):(Ve(I,t(I).style.display="none"),Ve(I,t(I).style.visibility="hidden"),s(nt,!1),s(X,null),s(at,0))),A()?t(z)==null&&s(z,requestAnimationFrame(q)):t(z)!=null&&(cancelAnimationFrame(t(z)),s(z,null))}),x(()=>Z(y()),()=>{R(y())}),x(()=>(Z(o()),Z(m())),()=>{et(o(),m())}),zn();var vt={containsPortaled:k,getValue:_,isDirty:T,markClean:ft,setValue:_t};_n();var ht=$v(),lt=Ut(ht);Ne(lt,L=>s(B,L),()=>t(B));var dt=d(lt,2);{var $=L=>{var Y=Lv();Ne(Y,ot=>s(I,ot),()=>t(I)),f(L,Y)};K(dt,L=>{L($)})}return W(()=>{Pt(lt,1,Rl(E()||void 0)),H(lt,"id",F()||void 0),ne(lt,`width: ${a()??""}; height: ${i()??""}; ${O()??""}`)}),f(n,ht),js(e,"containsPortaled",k),js(e,"getValue",_),js(e,"isDirty",T),js(e,"markClean",ft),js(e,"setValue",_t),We(vt)}var Hv=S('<button type="button" class="code-edit svelte-19znzln" aria-label="Edit source in a separate window" title="EDIT — open this file in an unscaled editor window">EDIT</button>'),Bv=S('<span class="save-flash svelte-19znzln"> </span>'),Kv=S('<span class="save-tip svelte-19znzln" role="status"> </span>'),qv=S('<span class="save-pop svelte-19znzln"><!> <!></span>'),jv=S('<span><button type="button" class="code-save svelte-19znzln" aria-label="Save source to file" title="SAVE — write this buffer back to the source file">SAVE</button> <!></span>'),Uv=S('<div class="code-title svelte-19znzln"><span class="code-title-text svelte-19znzln"> </span> <span class="code-title-actions svelte-19znzln"><!> <!></span></div>'),Wv=S("<!> <!>",1);function Gv(n,e){Ue(e,!1);const o=c(),r=c(),a=c();let i=v(e,"code",8),l=v(e,"language",8,"java"),g=v(e,"title",8,""),m=v(e,"expanded",12,!1),A=v(e,"revealedLines",24,()=>[1]),y=v(e,"fontSize",8,20),G=v(e,"readOnly",8,!0),O=v(e,"edit",8,!1),F=v(e,"save",8,!1),E=v(e,"saveLabel",8,"SAVE"),M=v(e,"saveRefused",8,!1),B=v(e,"saveTip",8,""),I=v(e,"style",8,""),D=v(e,"id",8,""),z=v(e,"class",8,"");const nt=fi();let X=c();function at(){var j;return((j=t(X))==null?void 0:j.getValue())??i()}function st(){var j;return((j=t(X))==null?void 0:j.isDirty())??!1}function kt(){var j;(j=t(X))==null||j.markClean()}function tt(){nt("edit")}function C(){nt("save")}x(()=>(Z(O()),Z(F())),()=>{s(o,O()||F())}),x(()=>(Z(g()),t(o)),()=>{s(r,g()||t(o)?"915px":"975px")}),x(()=>(Z(g()),t(o)),()=>{s(a,!!(g()||t(o)))}),zn();var U={getValue:at,isDirty:st,markClean:kt};return _n(),Ov(n,{get style(){return I()},get id(){return D()},get class(){return z()},width:1500,height:975,containsExternal:j=>{var q;return((q=t(X))==null?void 0:q.containsPortaled(j))??!1},get expanded(){return m()},set expanded(j){m(j)},children:(j,q)=>{var w=Wv(),k=Ut(w);{var _=ft=>{var _t=Uv(),et=h(_t),gt=h(et,!0);p(et);var R=d(et,2),pt=h(R);{var vt=dt=>{var $=Hv();Q("click",$,un(tt)),f(dt,$)};K(pt,dt=>{O()&&dt(vt)})}var ht=d(pt,2);{var lt=dt=>{var $=jv();let L;var Y=h($),ot=d(Y,2);{var At=Dt=>{var se=qv(),Ht=h(se);{var St=yt=>{var $t=Bv(),Qt=h($t,!0);p($t),W(()=>xt(Qt,E())),f(yt,$t)};K(Ht,yt=>{E()!=="SAVE"&&yt(St)})}var Et=d(Ht,2);{var bt=yt=>{var $t=Kv(),Qt=h($t,!0);p($t),W(()=>xt(Qt,B())),f(yt,$t)};K(Et,yt=>{M()&&yt(bt)})}p(se),f(Dt,se)};K(ot,Dt=>{(E()!=="SAVE"||M())&&Dt(At)})}p($),W(()=>L=Pt($,1,"save-btn svelte-19znzln",null,L,{refused:M()})),Q("click",Y,un(C)),f(dt,$)};K(ht,dt=>{F()&&dt(lt)})}p(R),p(_t),W(()=>xt(gt,g())),f(ft,_t)};K(k,ft=>{t(a)&&ft(_)})}var T=d(k,2);Ne(Iv(T,{get code(){return i()},get language(){return l()},get revealLines(){return A()},width:"1500px",get height(){return t(r)},get fontSize(){return y()},get readOnly(){return G()},get expanded(){return m()},$$legacy:!0}),ft=>s(X,ft),()=>t(X)),f(j,w)},$$slots:{default:!0},$$legacy:!0}),js(e,"getValue",at),js(e,"isDirty",st),js(e,"markClean",kt),We(U)}function Vv(n,e){const o=[];for(const r of[n.next,n.prev]){if(!r)continue;const a=e?r+(r.includes("?")?"&":"?")+"present":r;o.includes(a)||o.push(a)}return o}function Yv(n){return n.length===0?"":JSON.stringify({prerender:[{source:"list",urls:n,eagerness:"immediate"}]})}const Qv=$e(new Map),Xv={subscribe:Qv.subscribe},Jv=$e(new Map),Zv={subscribe:Jv.subscribe};function tf(n){return`${n.libImport}/draw`}const ef="/__geekpresent/adjust-save";async function ml(n){if(!n.length)return{ok:!0,patched:0,unmatched:[]};try{const e=await fetch(ef,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({route:location.pathname,changes:n})}),o=await e.json().catch(()=>({}));if(!e.ok)return{ok:!1,patched:0,unmatched:[],error:o.error||`HTTP ${e.status}`};const r=(o.unmatched??[]).map(a=>typeof a=="string"?{label:a,reason:"not-found"}:a);return{ok:!0,patched:o.patched??0,unmatched:r}}catch(e){return{ok:!1,patched:0,unmatched:[],error:e instanceof Error?e.message:String(e)}}}async function nf(n,e=[]){return n.trim()?ml([{kind:"Draw",insert:n,insertImports:e,importFrom:tf(Ba)}]):{ok:!0,patched:0,unmatched:[]}}async function sf(){const n=[...ve(Xv).values()].filter(a=>a.dirty),e=n.filter(a=>a.pasteOf).map(a=>({kind:a.kind,name:a.pasteOf.name||void 0,before:a.pasteOf.before,paste:{name:a.name||void 0,after:a.after},file:a.file})),o=n.filter(a=>!a.pasteOf).map(a=>a.removed?{kind:a.kind,name:a.name||void 0,before:a.before,remove:!0,file:a.file}:{kind:a.kind,name:a.name||void 0,before:a.before,after:a.after,file:a.file}),r=[...ve(Zv).values()].filter(a=>a.dirty).map(a=>({kind:a.kind,name:a.name||void 0,oldTag:a.oldTag,newTag:a.newTag,before:a.before,after:a.after}));return ml([...e,...o,...r])}function Dn(n){return String(Math.round((Number.isFinite(n)?n:0)*100)/100+0)}function tr(n){return`[${Dn(n[0])}, ${Dn(n[1])}]`}function $a(n,e){return e.includes('"')?` ${n}='${e}'`:` ${n}="${e}"`}function of(n){let e="";return n.arrow&&n.arrow!=="none"&&(e+=` arrow="${n.arrow}"`),n.arrowSize!=null&&(e+=` arrowSize={${Dn(n.arrowSize)}}`),n.color&&(e+=` color="${n.color}"`),n.thickness!=null&&(e+=` thickness={${Dn(n.thickness)}}`),n.dash===!0?e+=" dash":typeof n.dash=="string"&&n.dash&&(e+=` dash="${n.dash}"`),n.rough===!0?e+=" rough":n.rough===!1?e+=" rough={false}":typeof n.rough=="number"&&(e+=` rough={${Dn(n.rough)}}`),n.seed!=null&&(e+=` seed={${Dn(n.seed)}}`),n.label&&(e+=` label="${n.label}"`),n.labelText&&(e+=` labelText="${n.labelText}"`),n.labelText&&n.labelAt!=null&&n.labelAt!==.5&&(e+=` labelAt={${Dn(n.labelAt)}}`),n.labelText&&n.labelOffset!=null&&n.labelOffset!==20&&(e+=` labelOffset={${Dn(n.labelOffset)}}`),n.draw&&(e+=` draw={${Dn(n.draw)}}`),n.draw&&n.drawDelay&&(e+=` drawDelay={${Dn(n.drawDelay)}}`),n.grid&&n.grid>1&&(e+=` grid={${Dn(n.grid)}}`),n.id&&(e+=$a("id",n.id)),n.class&&(e+=$a("class",n.class)),n.style&&(e+=$a("style",n.style)),e}const af=6,rf=34,lf=4,cf="opacity:var(--annot-highlighter-alpha, 0.45)",pf=["pen","line","arrow","rectangle","highlighter"];function er(n){return!!n&&pf.includes(n.tool)}function df(n){return Array.isArray(n.points)?n.points:[]}function hf(n){return`points={[${n.map(tr).join(", ")}]}`}function uf(n,e){const o=oa(n.tool,e.penWidth??af,e.highlighterWidth??rf);return of({color:n.color||void 0,thickness:o===lf?void 0:o,style:n.tool==="highlighter"?cf:void 0})}function mf(n,e={}){if(!er(n))return"";const o=df(n);if(o.length===0)return"";const r=uf(n,e);if(n.tool==="line"||n.tool==="arrow"){const a=Ga(o),i=a[0]??o[0],l=a[a.length-1]??i,g=n.tool==="arrow"?' arrow="end"':"";return`<Line from={${tr(i)}} to={${tr(l)}}${g}${r} />`}if(n.tool==="rectangle"){const a=o[0],i=o[o.length-1],l=Math.min(a[0],i[0]),g=Math.min(a[1],i[1]),m=Math.abs(i[0]-a[0]),A=Math.abs(i[1]-a[1]),y=Math.max(0,Number.isFinite(e.rectRadius)?e.rectRadius:0),G=y>0?` rounded={${Dn(y)}}`:"";return`<Rect x={${Dn(l)}} y={${Dn(g)}} width={${Dn(m)}} height={${Dn(A)}}${G}${r} />`}return`<Polyline ${hf(o)} smooth${r} />`}function yr(n,e,o={}){const r=new Set(e);return r.size===0||!Array.isArray(n)?[]:n.filter(a=>a&&r.has(a.id)).map(a=>mf(a,o)).filter(a=>a!=="")}function vf(n,e){return yr(n,e).length}function ff(n,e,o={}){const r=yr(n,e,o);if(r.length===0)return"";const a=o.indent??"";return o.wrap===!1?r.map(i=>`${a}${i}`).join(`
`):[`${a}<Draw>`,...r.map(i=>`${a}	${i}`),`${a}</Draw>`].join(`
`)}function gf(n,e="$lib/draw"){const o=new Set;for(const a of n){const i=/^<([A-Za-z]+)/.exec(a);i&&o.add(i[1])}return o.size===0?"":`import { ${["Draw",...["Line","Polyline","Rect"].filter(a=>o.has(a))].join(", ")} } from '${e}';`}const bf={size:12,thinning:.7,streamline:.6,smoothing:.5,easing:"linear",start:{taper:0,cap:!0},end:{taper:0,cap:!0}},wr={linear:n=>n,easeIn:n=>n*n,easeOut:n=>n*(2-n),easeInOut:n=>n<.5?2*n*n:-1+(4-2*n)*n},Ia=(n,e,o)=>Math.min(o,Math.max(e,n)),zo=(n,e)=>typeof n=="number"&&Number.isFinite(n)?n:e;function kr(n){const e=bf,o=n&&typeof n=="object"?n:{},r=(a,i)=>({taper:Math.max(0,zo(a==null?void 0:a.taper,i.taper)),cap:typeof(a==null?void 0:a.cap)=="boolean"?a.cap:i.cap});return{size:Math.max(.5,zo(o.size,e.size)),thinning:Ia(zo(o.thinning,e.thinning),-1,1),streamline:Ia(zo(o.streamline,e.streamline),0,1),smoothing:Ia(zo(o.smoothing,e.smoothing),0,1),easing:o.easing&&o.easing in wr?o.easing:e.easing,start:r(o.start,e.start),end:r(o.end,e.end)}}function yf(n){const e=kr(n);return e.size*wr[e.easing](.5+Math.abs(e.thinning)/2)}const bs=(n,e)=>[n[0]+e[0],n[1]+e[1]],fs=(n,e)=>[n[0]-e[0],n[1]-e[1]],gs=(n,e)=>[n[0]*e,n[1]*e],wf=n=>[-n[0],-n[1]],Fo=n=>[n[1],-n[0]],oi=(n,e)=>n[0]*e[0]+n[1]*e[1],kf=(n,e)=>n[0]===e[0]&&n[1]===e[1],xf=(n,e)=>Math.hypot(n[1]-e[1],n[0]-e[0]),ai=(n,e)=>(n[0]-e[0])**2+(n[1]-e[1])**2,nr=(n,e,o)=>bs(n,gs(fs(e,n),o)),ri=(n,e,o)=>bs(n,gs(e,o));function vl(n){const e=Math.hypot(n[0],n[1]);return e===0?[0,0]:[n[0]/e,n[1]/e]}function Ro(n,e,o){const r=Math.sin(o),a=Math.cos(o),i=n[0]-e[0],l=n[1]-e[1];return[i*a-l*r+e[0],i*r+l*a+e[1]]}const _f=.5,Sf=.25,Ef=.275,Oo=Math.PI+1e-4,ii=(n,e,o,r)=>n*r(.5-e*(.5-o));function Tf(n,e,o){var y;if(n.length===0)return[];const r=.15+(1-e.streamline)*.85;let a=n;if(a.length===2){const G=a[1];a=[a[0]];for(let O=1;O<5;O++)a.push(nr(a[0],G,O/4))}a.length===1&&(a=[a[0],bs(a[0],[1,1])]);const i=[{point:a[0],pressure:Sf,vector:[1,1],distance:0,runningLength:0}];let l=!1,g=0,m=i[0];const A=a.length-1;for(let G=1;G<a.length;G++){const O=o&&G===A?a[G]:nr(m.point,a[G],r);if(kf(m.point,O))continue;const F=xf(O,m.point);if(g+=F,G<A&&!l){if(g<e.size)continue;l=!0}m={point:O,pressure:_f,vector:vl(fs(m.point,O)),distance:F,runningLength:g},i.push(m)}return i[0].vector=((y=i[1])==null?void 0:y.vector)??[0,0],i}function Nf(n,e,o){const{size:r,smoothing:a,thinning:i}=e;if(n.length===0||r<=0)return[];const l=wr[e.easing],g=q=>q*(2-q),m=q=>--q*q*q+1,A=n[n.length-1].runningLength,y=e.start.taper,G=e.end.taper,O=Math.pow(r*a,2),F=[],E=[],M=(q,w)=>{const k=Math.min(1,w/r),_=Math.min(1,1-k);return Math.min(1,q+(_-q)*(k*Ef))};let B=n.slice(0,10).reduce((q,w)=>(q+M(q,w.distance))/2,n[0].pressure),I=ii(r,i,n[n.length-1].pressure,l),D,z=n[0].vector,nt=n[0].point,X=nt,at=nt,st=X,kt=!1;for(let q=0;q<n.length;q++){let{pressure:w}=n[q];const{point:k,vector:_,distance:T,runningLength:ft}=n[q];if(q<n.length-1&&A-ft<3)continue;i?(w=M(B,T),I=ii(r,i,w,l)):I=r/2,D===void 0&&(D=I);const _t=ft<y?g(ft/y):1,et=A-ft<G?m((A-ft)/G):1;I=Math.max(.01,I*Math.min(_t,et));const gt=(q<n.length-1?n[q+1]:n[q]).vector,R=q<n.length-1?oi(_,gt):1,vt=oi(_,z)<0&&!kt,ht=R<0;if(vt||ht){const dt=gs(Fo(z),I);for(let $=1/13,L=0;L<=1;L+=$)at=Ro(fs(k,dt),k,Oo*L),F.push(at),st=Ro(bs(k,dt),k,Oo*-L),E.push(st);nt=at,X=st,ht&&(kt=!0);continue}if(kt=!1,q===n.length-1){const dt=gs(Fo(_),I);F.push(fs(k,dt)),E.push(bs(k,dt));continue}const lt=gs(Fo(nr(gt,_,R)),I);at=fs(k,lt),(q<=1||ai(nt,at)>O)&&(F.push(at),nt=at),st=bs(k,lt),(q<=1||ai(X,st)>O)&&(E.push(st),X=st),B=w,z=_}const tt=n[0].point,C=n.length>1?n[n.length-1].point:bs(n[0].point,[1,1]),U=[],j=[];if(n.length===1){if(!(y||G)||o){const q=ri(tt,vl(Fo(fs(tt,C))),-(D??I)),w=[];for(let k=1/13,_=k;_<=1;_+=k)w.push(Ro(q,tt,Oo*2*_));return w}}else{if(!y)if(e.start.cap)for(let w=1/13,k=w;k<=1;k+=w)U.push(Ro(E[0],tt,Oo*k));else{const w=fs(F[0],E[0]),k=gs(w,.5),_=gs(w,.51);U.push(fs(tt,k),fs(tt,_),bs(tt,_),bs(tt,k))}const q=Fo(wf(n[n.length-1].vector));if(G)j.push(C);else if(e.end.cap){const w=ri(C,q,I);for(let k=1/29,_=k;_<1;_+=k)j.push(Ro(w,C,Oo*3*_))}else j.push(bs(C,gs(q,I)),bs(C,gs(q,I*.99)),fs(C,gs(q,I*.99)),fs(C,gs(q,I)))}return F.concat(j,E.reverse(),U)}function Af(n,e,o=!0){if(!Array.isArray(n)||n.length===0)return[];const r=kr(e),a=n.map(wc);return Nf(Tf(a,r,o),r,o)}const Hs=n=>Number.isFinite(n)?n.toFixed(2):"0.00";function Pf(n){const e=n.length;if(e<4)return"";let o=n[0],r=n[1];const a=n[2];let i=`M${Hs(o[0])},${Hs(o[1])} Q${Hs(r[0])},${Hs(r[1])} ${Hs((r[0]+a[0])/2)},${Hs((r[1]+a[1])/2)} T`;for(let l=2;l<e-1;l++)o=n[l],r=n[l+1],i+=`${Hs((o[0]+r[0])/2)},${Hs((o[1]+r[1])/2)} `;return i+"Z"}function Cf(n,e,o=!0){return Pf(Af(n,e,o))}function li(n,e){var M;const{scaleFrom:o,onMove:r,onEnd:a,onCancel:i}=e,l=typeof o=="function"?o()||1:o&&o.getBoundingClientRect().width/o.offsetWidth||1,g=n.clientX,m=n.clientY,A=n.target,y=n.pointerId,G=B=>r((B.clientX-g)/l,(B.clientY-m)/l,B),O=()=>{E(),a==null||a()},F=B=>{B.key==="Escape"&&(B.preventDefault(),B.stopPropagation(),E(),i==null||i())};function E(){var B;window.removeEventListener("pointermove",G),window.removeEventListener("pointerup",O),i&&window.removeEventListener("keydown",F,!0),(B=A==null?void 0:A.releasePointerCapture)==null||B.call(A,y)}(M=A==null?void 0:A.setPointerCapture)==null||M.call(A,y),window.addEventListener("pointermove",G),window.addEventListener("pointerup",O),i&&window.addEventListener("keydown",F,!0)}var Mf=ls('<text dominant-baseline="hanging"> </text>'),ci=ls("<path></path>"),Df=S('<input class="annot-text-input no-print svelte-imlwq5" aria-label="Annotation text"/>'),zf=ls('<svg aria-hidden="true"><!><!></svg><!>',1),Ff=S('<div class="annot-stale no-print svelte-imlwq5" role="status"><span class="annot-stale-text svelte-imlwq5">This slide has annotations from <b> </b>.</span> <button type="button" class="annot-btn svelte-imlwq5">RESET SLIDE</button> <button type="button" class="annot-btn svelte-imlwq5">RESET ALL</button> <button type="button" class="annot-btn keep svelte-imlwq5">KEEP</button></div>'),Rf=S('<span class="annot-key svelte-imlwq5" aria-hidden="true"> </span>'),Of=S('<button type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-imlwq5"><path></path></svg> <!></button>'),Lf=S('<span class="annot-said svelte-imlwq5" role="status"> </span>'),$f=S('<span class="annot-said hint svelte-imlwq5">tap a mark to keep it</span>'),If=S('<span class="annot-sep svelte-imlwq5" aria-hidden="true"></span> <button type="button" class="annot-btn freeze-go svelte-imlwq5"> </button> <!>',1),Hf=S('<span class="annot-key svelte-imlwq5" aria-hidden="true"></span>'),Bf=S('<button type="button"><!></button>'),Kf=S('<span class="annot-sep svelte-imlwq5" aria-hidden="true"></span> <!>',1),qf=S('<div class="annot-bar no-print svelte-imlwq5" role="toolbar" aria-label="Annotation tools"><span class="annot-grip svelte-imlwq5" role="button" tabindex="-1" aria-label="Move the annotation bar" title="Drag to move · double-click to reset">⠿</span> <!> <!> <!> <span class="annot-sep svelte-imlwq5" aria-hidden="true"></span> <button type="button" class="annot-btn svelte-imlwq5">RESET</button> <button type="button" class="annot-btn svelte-imlwq5">RESET ALL</button> <span class="annot-sep svelte-imlwq5" aria-hidden="true"></span> <button type="button" class="annot-close svelte-imlwq5" aria-label="Close annotation tools" title="Close (Esc)"><span aria-hidden="true" class="svelte-imlwq5">×</span></button></div>'),jf=S("<!>  <!> <!>",1);function Uf(n,e){Ue(e,!0);const o=()=>mt(ba,"$canAnnotate",y),r=()=>mt(ko,"$annotationMode",y),a=()=>mt(yi,"$strokes",y),i=()=>mt(zr,"$annotateTool",y),l=()=>mt(Fr,"$annotateColor",y),g=()=>mt(lo,"$canSave",y),m=()=>mt(Xo,"$barPos",y),A=()=>mt(uc,"$staleInk",y),[y,G]=Hn();let O=v(e,"canvasWidth",3,1920),F=v(e,"canvasHeight",3,1080),E=v(e,"penWidth",3,6),M=v(e,"highlighterWidth",3,34),B=v(e,"arrowHead",3,36),I=v(e,"rectRadius",3,12),D=v(e,"eraserRadius",3,14),z=v(e,"textSize",3,44),nt=v(e,"inkColors",19,()=>[null,"#E5484D","#3FA9F5","#4BD07A","#FFFFFF"]),X=v(e,"levelHighlight",3,!0),at=v(e,"snapPen",3,!0),st=v(e,"freehand",19,()=>({}));const kt=Oe(()=>st()===!1?null:kr(st())),tt=P=>P==="pen"&&t(kt)!==null,C=Oe(()=>o()&&r()),U=Oe(()=>t(C)||a().length>0),j=Oe(()=>t(C)&&i()==="pointer"),q=Oe(()=>i()==="eraser"||i()==="freeze"||i()==="pointer"),w=Oe(()=>t(q)||i()==="text"?"pen":i()),k=Oe(()=>t(q)?null:l());let _=rn(void 0),T=rn(Ha([])),ft=0,_t=0,et=rn(null),gt=rn(!1);const R=Oe(()=>!t(C)||i()!=="eraser"||!t(et)?null:pt(t(et)));function pt(P){for(let J=a().length-1;J>=0;J--){const ct=a()[J];if(ct.tool==="text"){if(Or(P,ct.points[0]??[0,0],ct.text??"",ct.size??z(),D()))return ct.id}else{const qt=tt(ct.tool)&&t(kt)?yf(t(kt)):oa(ct.tool,E(),M())/2,Zt=ct.tool==="rectangle"?Ac(ct.points):ct.points;if(Pc(P,Zt,D()+qt))return ct.id}}return null}let vt=rn(Ha([]));const ht=Oe(()=>{if(!t(C)||i()!=="freeze"||!t(et))return null;const P=pt(t(et));return P&&er(a().find(J=>J.id===P))?P:null}),lt=Oe(()=>vf(a(),t(vt))),dt=Oe(()=>({penWidth:E(),highlighterWidth:M(),rectRadius:I()})),$=Oe(()=>ff(a(),t(vt),t(dt)));function L(P){s(vt,t(vt).includes(P)?t(vt).filter(J=>J!==P):[...t(vt),P],!0)}function Y(){s(vt,[],!0)}Ws(()=>{i()!=="freeze"&&rt(Y)});let ot=rn(null),At;function Dt(P){s(ot,P,!0),clearTimeout(At),At=setTimeout(()=>s(ot,null),2400)}async function se(){const P=t(vt).slice(),J=yr(a(),P,t(dt));if(J.length!==0){if(g()){const ct=await nf(J.join(`
`),Ht(J));if(ct.ok&&ct.patched>0){Ma(P),Y(),Dt(`FROZEN ${J.length}`);return}ct.ok&&ct.unmatched.length>0?Dt("PLACE IT YOURSELF"):ct.ok||Dt("COPIED (NO SAVE)")}try{await navigator.clipboard.writeText(t($)),t(ot)||Dt(`COPIED ${J.length}`)}catch{window.prompt("Copy this markup into the slide:",t($))}Y()}}function Ht(P){const J=gf(P),ct=/\{([^}]*)\}/.exec(J);return ct?ct[1].split(",").map(qt=>qt.trim()).filter(Boolean):[]}const St=8,Et=4;let bt=rn(null),yt=rn(""),$t=rn(void 0);function Qt(P){for(let J=a().length-1;J>=0;J--){const ct=a()[J];if(ct.tool==="text"&&Or(P,ct.points[0]??[0,0],ct.text??"",ct.size??z(),St))return ct.id}return null}function Vt(P,J,ct=z()){const qt=P?a().find(Zt=>Zt.id===P):void 0;s(bt,{id:P,x:J[0],y:J[1],size:(qt==null?void 0:qt.size)??ct},!0),s(yt,(qt==null?void 0:qt.text)??"",!0),So().then(()=>{var Zt,ue;(Zt=t($t))==null||Zt.focus(),(ue=t($t))==null||ue.select()})}function Rt(){if(!t(bt))return;const P=zc(t(yt)),{id:J,x:ct,y:qt,size:Zt}=t(bt);if(s(bt,null),s(yt,""),J)P?Da(J,{text:P}):Ma([J]);else if(P){const ue={id:`ink-${Date.now()}-${++_t}`,tool:"text",points:[[ct,qt]],text:P,size:Zt};t(k)&&(ue.color=t(k)),Rr(ue)}}function pe(){s(bt,null),s(yt,"")}function de(P){P.stopPropagation(),P.key==="Enter"?(P.preventDefault(),Rt()):P.key==="Escape"&&(P.preventDefault(),pe())}function re(P){const J=Ye(P);t(bt)&&Rt();const ct=Qt(J);if(!ct){Vt(null,J);return}const qt=a().find(He=>He.id===ct),Zt=(qt==null?void 0:qt.points[0])??[J[0],J[1]];let ue=!1;li(P,{scaleFrom:Qe,onMove:(He,Ce)=>{Math.hypot(He,Ce)>Et&&(ue=!0),ue&&Da(ct,{points:[[Zt[0]+He,Zt[1]+Ce]]})},onEnd:()=>{ue||Vt(ct,Zt)},onCancel:()=>{ue&&Da(ct,{points:[Zt]})}})}let fe=rn(!1),ke=rn(!1);function en(P,J){return P?J&&tt(J)?`fill:${P};`:`stroke:${P};`:""}function vn(P,J){return J==="highlighter"&&X()?Mc(P):J==="pen"&&at()&&t(fe)?Lr(P):J==="line"||J==="arrow"?at()&&t(fe)?Lr(P):Ga(P):J==="rectangle"?Ga(P):P}function zt(P,J,ct=!0){return J==="arrow"?Sc(P,B()):J==="rectangle"?Ec(P,I()):tt(J)?Cf(P,t(kt),ct):Tc(P)}function Ye(P){var J;return Cc(P.clientX,P.clientY,(J=t(_))==null?void 0:J.getBoundingClientRect(),O(),F())}function Ie(P,J){var ct,qt,Zt,ue;try{J?(qt=(ct=t(_))==null?void 0:ct.setPointerCapture)==null||qt.call(ct,P):(ue=(Zt=t(_))==null?void 0:Zt.releasePointerCapture)==null||ue.call(Zt,P)}catch{}}function Sn(P){const J=pt(P);J&&Ma([J])}function cs(P){if(!(!t(C)||t(j)||P.button!==0)){if(P.preventDefault(),i()==="eraser"){Ie(P.pointerId,!0),s(gt,!0),s(et,Ye(P),!0),Sn(t(et));return}if(i()==="freeze"){s(et,Ye(P),!0);const J=pt(t(et));J&&er(a().find(ct=>ct.id===J))&&L(J);return}if(i()==="text"){re(P);return}s(fe,P.shiftKey,!0),Ie(P.pointerId,!0),s(T,[Ye(P)],!0),ft=performance.now()}}function ge(P){if(!t(C)||t(j))return;if(i()==="eraser"){s(et,Ye(P),!0),t(gt)&&Sn(t(et));return}if(i()==="freeze"){s(et,Ye(P),!0);return}if(i()==="text"||t(T).length===0)return;s(fe,P.shiftKey,!0);const J=Ye(P),ct=t(T)[t(T).length-1];Math.hypot(J[0]-ct[0],J[1]-ct[1])<2||s(T,[...t(T),J],!0)}function xe(P){if(i()==="eraser"){if(!t(gt))return;s(gt,!1),Ie(P.pointerId,!1);return}if(i()==="freeze"||i()==="text"||t(T).length===0)return;s(fe,P.shiftKey,!0),Ie(P.pointerId,!1);const J=vn(Nc(t(T),tt(t(w))?2:4),t(w));if(s(T,[],!0),J.length===0)return;const ct={id:`ink-${Date.now()}-${++_t}`,tool:t(w),points:J};t(k)&&(ct.color=t(k));const qt=Math.round(performance.now()-ft);qt>0&&(ct.ms=qt),Rr(ct)}function En(){s(et,null)}const Pn=.7;let fn=rn(void 0);function Qe(){var J;const P=(J=t(_))==null?void 0:J.getBoundingClientRect();return P&&P.width>0?P.width/O():1}function ps(P){var te,Bt;if(P.button!==0)return;P.preventDefault(),P.stopPropagation();const J=(te=t(fn))==null?void 0:te.getBoundingClientRect(),ct=(Bt=t(_))==null?void 0:Bt.getBoundingClientRect();if(!J||!ct)return;const qt=Qe(),Zt=(J.left-ct.left)/qt,ue=(J.top-ct.top)/qt,He=J.width/qt,Ce=J.height/qt,Ge=m();li(P,{scaleFrom:Qe,onMove:(Xt,oe)=>Xo.set(Fc(Zt+Xt,ue+oe,He,Ce,O(),F())),onCancel:()=>Xo.set(Ge)})}function Un(){Xo.set(null)}let As=rn(0);Ws(()=>{const P=t(fn);if(!P||typeof ResizeObserver>"u")return;const J=new ResizeObserver(()=>s(As,P.offsetWidth,!0));return J.observe(P),()=>J.disconnect()});const Zn=Oe(()=>Dc(t(As),O(),Pn)),Ps=Oe(()=>`--annot-bar-scale:${t(Zn)};`+(m()?`left:${m().x}px; top:${m().y}px; bottom:auto; transform:scale(${t(Zn)}); transform-origin:top left;`:""));let Wn=null;Ws(()=>{i()!=="pointer"&&(Wn=i())});function gn(P){zr.set(_c(P,i(),Wn))}function N(P){t(q)||Fr.set(P)}const it=[{tool:"pointer",label:"Pointer",d:"M6 3l12 9-5 1 3 6-2.5 1-3-6L6 17z"},{tool:"pen",label:"Pen",d:"M4 20l1-4L15 5l4 4L9 19l-4 1z M14 6l4 4"},{tool:"line",label:"Line",d:"M5 19L19 5"},{tool:"arrow",label:"Arrow",d:"M5 19L19 5M11 5h8v8"},{tool:"rectangle",label:"Rectangle",d:"M5 6h14v12H5z"},{tool:"highlighter",label:"Highlight",d:"M4 20h5M6 18L15 9l3 3-9 9H6zM14 8l3 3"},{tool:"text",label:"Text",d:"M6 6h12M12 6v13M9 19h6"},{tool:"eraser",label:"Erase",d:"M4 20h9M6 18l7-7 6 6-4 4H10z"},{tool:"freeze",label:"Freeze",d:"M12 3v18M4.5 7.5l15 9M19.5 7.5l-15 9"}];function Ft(P){if(t(C)){if(P.key==="Shift"&&(s(fe,!0),s(ke,!0)),P.key==="Escape")P.preventDefault(),ko.set(!1);else if((P.ctrlKey||P.metaKey)&&P.key.toLowerCase()==="z")P.preventDefault(),mc();else if(!io(P.target)){const J=kc(P,it.length,nt().length);if(!J)return;P.preventDefault(),J.kind==="tool"?gn(it[J.index].tool):N(nt()[J.index])}}}function Gt(P){P.key==="Shift"&&(s(fe,!1),s(ke,!1))}var he=jf();Q("keydown",$o,Ft),Q("keyup",$o,Gt),Q("blur",$o,()=>s(ke,!1));var Xe=Ut(he);{var Je=P=>{var J=zf(),ct=Ut(J);let qt;var Zt=h(ct);In(Zt,1,a,te=>te.id,(te,Bt)=>{var Xt=mn(),oe=Ut(Xt);{var Me=jt=>{var Mt=mn(),Jt=Ut(Mt);{var Ae=be=>{var ee=Mf();let ae;var bn=h(ee,!0);p(ee),W(()=>{var Tt,Nt;ae=Pt(ee,0,"annot-text svelte-imlwq5",null,ae,{erasing:t(R)===t(Bt).id}),H(ee,"x",((Tt=t(Bt).points[0])==null?void 0:Tt[0])??0),H(ee,"y",((Nt=t(Bt).points[0])==null?void 0:Nt[1])??0),H(ee,"font-size",t(Bt).size??z()),ne(ee,t(Bt).color?`fill:${t(Bt).color};`:""),xt(bn,t(Bt).text)}),f(be,ee)};K(Jt,be=>{t(bt)&&t(bt).id===t(Bt).id||be(Ae)})}f(jt,Mt)},Be=jt=>{var Mt=ci();let Jt;W((Ae,be,ee,ae)=>{Jt=Pt(Mt,0,"annot-stroke svelte-imlwq5",null,Jt,Ae),H(Mt,"d",be),H(Mt,"stroke-width",ee),ne(Mt,ae)},[()=>({highlighter:t(Bt).tool==="highlighter",freehand:tt(t(Bt).tool),erasing:t(R)===t(Bt).id,freezing:t(ht)===t(Bt).id,frozen:t(vt).includes(t(Bt).id)}),()=>zt(t(Bt).points,t(Bt).tool),()=>oa(t(Bt).tool,E(),M()),()=>en(t(Bt).color,t(Bt).tool)]),f(jt,Mt)};K(oe,jt=>{t(Bt).tool==="text"?jt(Me):jt(Be,-1)})}f(te,Xt)});var ue=d(Zt);{var He=te=>{var Bt=ci();let Xt;W((oe,Me,Be,jt)=>{Xt=Pt(Bt,0,"annot-stroke svelte-imlwq5",null,Xt,oe),H(Bt,"d",Me),H(Bt,"stroke-width",Be),ne(Bt,jt)},[()=>({highlighter:t(w)==="highlighter",freehand:tt(t(w))}),()=>zt(vn(t(T),t(w)),t(w),!1),()=>oa(t(w),E(),M()),()=>en(t(k),t(w))]),f(te,Bt)};K(ue,te=>{t(T).length>0&&te(He)})}p(ct),Ne(ct,te=>s(_,te),()=>t(_));var Ce=d(ct);{var Ge=te=>{var Bt=Df();rs(Bt),Ne(Bt,Xt=>s($t,Xt),()=>t($t)),W(()=>{H(Bt,"maxlength",Rc),ne(Bt,`left:${t(bt).x??""}px; top:${t(bt).y??""}px; font-size:${t(bt).size??""}px; ${t(k)?`color:${t(k)};`:""}`)}),an("keydown",Bt,de),Q("blur",Bt,Rt),Ns(Bt,()=>t(yt),Xt=>s(yt,Xt)),f(te,Bt)};K(Ce,te=>{t(C)&&t(bt)&&te(Ge)})}W(()=>{qt=Pt(ct,0,"annot-surface svelte-imlwq5",null,qt,{armed:t(C),erasing:t(C)&&i()==="eraser",freezing:t(C)&&i()==="freeze",texting:t(C)&&i()==="text"}),H(ct,"viewBox",`0 0 ${O()??""} ${F()??""}`),ne(ct,`width:${O()??""}px; height:${F()??""}px; pointer-events:${t(C)&&!t(j)?"auto":"none"};`)}),an("pointerdown",ct,cs),an("pointermove",ct,ge),an("pointerup",ct,xe),Q("pointercancel",ct,xe),Q("pointerleave",ct,En),f(P,J)};K(Xe,P=>{t(U)&&P(Je)})}var ln=d(Xe,2);{var ts=P=>{var J=Ff(),ct=h(J),qt=d(h(ct)),Zt=h(qt,!0);p(qt),Le(),p(ct);var ue=d(ct,2),He=d(ue,2),Ce=d(He,2);p(J),W(Ge=>xt(Zt,Ge),[()=>xc(A().ts,Date.now())]),an("click",ue,function(...Ge){var te;(te=Ua)==null||te.apply(this,Ge)}),an("click",He,function(...Ge){var te;(te=Wa)==null||te.apply(this,Ge)}),an("click",Ce,function(...Ge){var te;(te=vc)==null||te.apply(this,Ge)}),f(P,J)};K(ln,P=>{A()&&P(ts)})}var Os=d(ln,2);{var Fn=P=>{var J=qf(),ct=h(J),qt=d(ct,2);In(qt,19,()=>it,Xt=>Xt.tool,(Xt,oe,Me)=>{var Be=Of();let jt;var Mt=h(Be),Jt=h(Mt);p(Mt);var Ae=d(Mt,2);{var be=ee=>{var ae=Rf(),bn=h(ae,!0);p(ae),W(()=>xt(bn,t(Me)+1)),f(ee,ae)};K(Ae,ee=>{t(ke)||ee(be)})}p(Be),W(ee=>{jt=Pt(Be,1,"annot-btn icon svelte-imlwq5",null,jt,{on:i()===t(oe).tool,erase:t(oe).tool==="eraser",freeze:t(oe).tool==="freeze"}),H(Be,"aria-label",t(oe).label),H(Be,"aria-pressed",i()===t(oe).tool),H(Be,"aria-keyshortcuts",ee),H(Be,"title",`${t(oe).label??""} (${t(Me)+1})`),H(Jt,"d",t(oe).d)},[()=>String(t(Me)+1)]),an("click",Be,()=>gn(t(oe).tool)),f(Xt,Be)});var Zt=d(qt,2);{var ue=Xt=>{var oe=If(),Me=d(Ut(oe),2),Be=h(Me);p(Me);var jt=d(Me,2);{var Mt=Ae=>{var be=Lf(),ee=h(be,!0);p(be),W(()=>xt(ee,t(ot))),f(Ae,be)},Jt=Ae=>{var be=$f();f(Ae,be)};K(jt,Ae=>{t(ot)?Ae(Mt):Ae(Jt,-1)})}W(()=>{Me.disabled=t(lt)===0,H(Me,"title",g()?"Write the picked marks into this slide’s source":"Copy the picked marks as Draw markup"),xt(Be,`FREEZE (${t(lt)??""})`)}),an("click",Me,se),f(Xt,oe)};K(Zt,Xt=>{i()==="freeze"&&Xt(ue)})}var He=d(Zt,2);{var Ce=Xt=>{var oe=Kf(),Me=d(Ut(oe),2);In(Me,17,nt,ys,(Be,jt,Mt)=>{var Jt=Bf();let Ae;H(Jt,"aria-keyshortcuts",Mt<9?`Shift+${Mt+1}`:void 0);var be=h(Jt);{var ee=ae=>{var bn=Hf();bn.textContent=Mt+1,f(ae,bn)};K(be,ae=>{t(ke)&&Mt<9&&ae(ee)})}p(Jt),W(()=>{Ae=Pt(Jt,1,"annot-swatch svelte-imlwq5",null,Ae,{on:t(k)===t(jt),theme:t(jt)===null,hl:i()==="highlighter"}),ne(Jt,t(jt)?`--swatch:${t(jt)};`:""),H(Jt,"aria-label",t(jt)===null?"Theme colour":`Colour ${t(jt)}`),H(Jt,"aria-pressed",t(k)===t(jt)),H(Jt,"title",`${(t(jt)===null?"Theme colour":t(jt))??""}${Mt<9?` (Shift+${Mt+1})`:""}`)}),an("click",Jt,()=>N(t(jt))),f(Be,Jt)}),f(Xt,oe)};K(He,Xt=>{t(q)||Xt(Ce)})}var Ge=d(He,4),te=d(Ge,2),Bt=d(te,4);p(J),Ne(J,Xt=>s(fn,Xt),()=>t(fn)),W(()=>{ne(J,t(Ps)),Ge.disabled=a().length===0}),an("pointerdown",ct,ps),an("dblclick",ct,Un),an("click",Ge,function(...Xt){var oe;(oe=Ua)==null||oe.apply(this,Xt)}),an("click",te,function(...Xt){var oe;(oe=Wa)==null||oe.apply(this,Xt)}),an("click",Bt,()=>ko.set(!1)),f(P,J)};K(Os,P=>{t(C)&&P(Fn)})}f(n,he),We(),G()}or(["pointerdown","pointermove","pointerup","keydown","click","dblclick"]);const pi=new Map;async function fl(n){const e=pi.get(n);if(e)return e;try{const o=await fetch(n,{credentials:"omit"});if(!o.ok)return null;const r=await o.blob(),a=await new Promise(i=>{const l=new FileReader;l.onload=()=>i(typeof l.result=="string"?l.result:null),l.onerror=()=>i(null),l.readAsDataURL(r)});return a&&pi.set(n,a),a}catch{return null}}async function Wf(){const n=await Promise.all(Array.from(document.styleSheets).map(e=>gl(e,0)));return Gf(n.join(`
`))}async function di(n){try{const e=await fetch(n,{credentials:"omit"});return e.ok?await e.text():""}catch{return""}}async function gl(n,e){if(e>4)return"";let o=null;try{o=n.cssRules}catch{o=null}if(!o)return n.href?di(n.href):"";const r=[];for(const a of Array.from(o)){if(a.type===3){const i=a;if(i.styleSheet)r.push(await gl(i.styleSheet,e+1));else if(i.href)try{r.push(await di(new URL(i.href,n.href??document.baseURI).href))}catch{}continue}r.push(a.cssText)}return r.join(`
`)}async function Gf(n){const e=new Set,o=/url\(\s*['"]?([^'")]+)['"]?\s*\)/g;for(const a of n.matchAll(o)){const i=a[1].trim();i&&!i.startsWith("data:")&&e.add(i)}const r=new Map;return await Promise.all(Array.from(e).map(async a=>{let i=a;try{i=new URL(a,document.baseURI).href}catch{return}const l=await fl(i);l&&r.set(a,l)})),n.replace(o,(a,i)=>{const l=r.get(i.trim());return l?`url("${l}")`:a})}function Vf(n,e){const o=Array.from(n.querySelectorAll(Hr)),r=Array.from(e.querySelectorAll(Hr));o.forEach((a,i)=>{var y;const l=r[i];if(!l)return;let g=null;try{if(a instanceof HTMLCanvasElement)g=a.toDataURL("image/png");else if(a instanceof HTMLVideoElement&&a.videoWidth>0){const G=document.createElement("canvas");G.width=a.videoWidth,G.height=a.videoHeight,(y=G.getContext("2d"))==null||y.drawImage(a,0,0),g=G.toDataURL("image/png")}}catch{g=null}if(!g)return;const m=document.createElement("img");m.src=g;const A=a.getBoundingClientRect();m.style.cssText=l.style.cssText,m.style.width=`${a.offsetWidth||A.width}px`,m.style.height=`${a.offsetHeight||A.height}px`,l.replaceWith(m)})}async function Yf(n){const e=Array.from(n.querySelectorAll("img"));await Promise.all(e.map(async o=>{const r=o.getAttribute("src")??"";if(!(!r||r.startsWith("data:")))try{const a=await fl(new URL(r,document.baseURI).href);a?o.setAttribute("src",a):o.remove()}catch{o.remove()}}))}async function Qf(n,e=1920,o=1080,r=1){const a=Qc(n);if(a.length>0)return{blob:null,blockers:a};const i=n.cloneNode(!0);i.style.width=`${e}px`,i.style.height=`${o}px`,i.style.transform="none",i.style.margin="0";const l=i.querySelector(".content");l&&(l.style.transform="none",l.style.transformOrigin="top left"),i.querySelectorAll(Xc).forEach(y=>y.remove()),Vf(n,i),await Yf(i);const g=await Wf(),m=Jc(new XMLSerializer().serializeToString(i),g,e,o);return{blob:await Xf(m,e,o,r),blockers:[]}}function Xf(n,e,o,r){return new Promise(a=>{const i=new Image;i.onload=()=>{const l=document.createElement("canvas"),g=Math.max(1,Number(r)||1);l.width=Math.round(e*g),l.height=Math.round(o*g);const m=l.getContext("2d");if(!m)return a(null);m.drawImage(i,0,0,l.width,l.height);try{l.toBlob(A=>a(A),"image/png")}catch{a(null)}},i.onerror=()=>a(null),i.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`})}function Jf(n,e){const o=URL.createObjectURL(n),r=document.createElement("a");r.href=o,r.download=e,r.click(),setTimeout(()=>URL.revokeObjectURL(o),0)}var Zf=S('<button type="button" class="ghost danger svelte-16d883s">Stop</button>'),tg=S(`<div class="kiosk-scrim no-print gp-chrome svelte-16d883s" role="presentation"><div class="kiosk-dialog svelte-16d883s" role="dialog" aria-modal="true" aria-labelledby="kiosk-dialog-title" tabindex="-1"><h2 id="kiosk-dialog-title" class="svelte-16d883s">Kiosk / auto-advance</h2> <p class="lead svelte-16d883s">Steps reveal first (like Space), then the slide pages and loops.
				Pause and Stop stay on the small indicator — keys do not exit.</p> <label class="field svelte-16d883s"><span class="lbl svelte-16d883s">Step pace</span> <span class="ctl svelte-16d883s"><input type="number" min="0.25" max="120" step="0.5" class="svelte-16d883s"/> <span class="unit svelte-16d883s">seconds</span></span> <span class="hint svelte-16d883s">Between build reveals on one slide</span></label> <label class="field svelte-16d883s"><span class="lbl svelte-16d883s">Page pace</span> <span class="ctl svelte-16d883s"><input type="number" min="0.25" max="120" step="0.5" class="svelte-16d883s"/> <span class="unit svelte-16d883s">seconds</span></span> <span class="hint svelte-16d883s">After the build (and animations) finish</span></label> <label class="check svelte-16d883s"><input type="checkbox" class="svelte-16d883s"/> <span>Show speaker notes (one line at a time) <span class="hint svelte-16d883s">Each &lt;Note&gt; child is a step (drag the panel; n/N progress).
						Long lines hold longer (~150 wpm); then the deck pages.</span></span></label> <div class="actions svelte-16d883s"><!> <span class="spacer svelte-16d883s"></span> <button type="button" class="ghost svelte-16d883s">Cancel</button> <button type="button" class="primary svelte-16d883s"> </button></div></div></div>`);function eg(n,e){Ue(e,!1);const o=()=>mt(hp,"$kioskDialogOpen",i),r=()=>mt(lr,"$kioskPaces",i),a=()=>mt(ca,"$kioskStatus",i),[i,l]=Hn();let g=c(2),m=c(6),A=c(!1);function y(){mp({stepMs:qr(t(g),Ei),pageMs:qr(t(m),Si),useNotes:t(A)})}function G(){up()}function O(){Ti()}function F(D){o()&&(D.key==="Escape"?(D.preventDefault(),D.stopPropagation(),G()):D.key==="Enter"&&!D.shiftKey&&!D.ctrlKey&&!D.metaKey&&!D.altKey&&(D.preventDefault(),D.stopPropagation(),y()))}let E=c();x(()=>(o(),r()),()=>{o()&&(s(g,Kr(r().stepMs)),s(m,Kr(r().pageMs)),s(A,r().useNotes))}),x(()=>(o(),t(E)),()=>{o()&&t(E)&&queueMicrotask(()=>{var D;return(D=t(E))==null?void 0:D.focus()})}),zn(),_n();var M=mn();Q("keydown",$o,F);var B=Ut(M);{var I=D=>{var z=tg(),nt=h(z),X=d(h(nt),4),at=d(h(X),2),st=h(at);rs(st),Le(2),p(at),Le(2),p(X);var kt=d(X,2),tt=d(h(kt),2),C=h(tt);rs(C),Le(2),p(tt),Le(2),p(kt);var U=d(kt,2),j=h(U);rs(j),Le(2),p(U);var q=d(U,2),w=h(q);{var k=_t=>{var et=Zf();Q("click",et,O),f(_t,et)};K(w,_t=>{a()!=="off"&&_t(k)})}var _=d(w,4),T=d(_,2),ft=h(T,!0);p(T),p(q),p(nt),Ne(nt,_t=>s(E,_t),()=>t(E)),p(z),W(()=>xt(ft,a()==="off"?"Start":"OK")),Ns(st,()=>t(g),_t=>s(g,_t)),Ns(C,()=>t(m),_t=>s(m,_t)),bi(j,()=>t(A),_t=>s(A,_t)),Q("click",_,G),Q("click",T,y),Q("click",z,Di(G)),f(D,z)};K(B,D=>{o()&&D(I)})}f(n,M),We(),l()}var ng=S('<span class="note-count svelte-1nwpxc9" title="Note progress"> </span>'),sg=S('<div class="kiosk-note-body svelte-1nwpxc9"> </div>'),og=S('<div role="status" aria-live="polite"><div class="kiosk-bar svelte-1nwpxc9"><span class="grip svelte-1nwpxc9" aria-hidden="true" title="Drag to move">⠿</span> <button type="button" class="ring-btn svelte-1nwpxc9"><svg class="ring svelte-1nwpxc9" viewBox="0 0 28 28" width="26" height="26" aria-hidden="true"><circle class="track svelte-1nwpxc9" cx="14" cy="14" fill="none" stroke-width="2.5"></circle><circle class="prog svelte-1nwpxc9" cx="14" cy="14" fill="none" stroke-width="2.5" stroke-linecap="round" transform="rotate(-90 14 14)"></circle></svg> <span class="glyph svelte-1nwpxc9" aria-hidden="true"> </span></button> <span class="meta svelte-1nwpxc9"><span class="tag svelte-1nwpxc9">KIOSK</span> <span class="phase svelte-1nwpxc9"> </span></span> <!> <span class="spacer svelte-1nwpxc9" aria-hidden="true"></span> <button type="button" class="icon-btn svelte-1nwpxc9" title="Kiosk settings" aria-label="Kiosk settings">⚙</button> <button type="button" class="icon-btn stop svelte-1nwpxc9" title="Stop kiosk" aria-label="Stop kiosk">×</button></div> <!></div>');function ag(n,e){Ue(e,!1);const o=()=>mt(Bs,"$kioskDwellFraction",y),r=()=>mt(ca,"$kioskStatus",y),a=()=>mt(Va,"$kioskPhaseLabel",y),i=()=>mt(Ai,"$kioskNoteItems",y),l=()=>mt(Pi,"$kioskNoteIndex",y),g=()=>mt(lr,"$kioskPaces",y),m=()=>mt(jr,"$kioskNotesPos",y),A=()=>mt(Ci,"$kioskPanelPinned",y),[y,G]=Hn(),O=c(),F=c(),E=c(),M=c(),B=c(),I=c(),D=c(),z=c(),nt=c(),X=c(),at=c(),st=c(),kt=c(),tt=10,C=2*Math.PI*tt,U=12,j=16,q=440;let w=c(null),k=c(!1),_=0,T=0;function ft(lt){var L,Y,ot,At,Dt;if(!t(w)||lt.button!==0)return;const dt=lt.target;if((L=dt==null?void 0:dt.closest)!=null&&L.call(dt,"button")||!((Y=dt==null?void 0:dt.closest)!=null&&Y.call(dt,".kiosk-bar"))||(ot=dt==null?void 0:dt.closest)!=null&&ot.call(dt,".kiosk-note-body"))return;const $=t(w).getBoundingClientRect();s(k,!0),_=lt.clientX-$.left,T=lt.clientY-$.top;try{(Dt=(At=t(w)).setPointerCapture)==null||Dt.call(At,lt.pointerId)}catch{}lt.preventDefault()}function _t(lt){if(!t(k)||!t(w))return;const dt=t(w).offsetWidth||q,$=t(w).offsetHeight||48,L=Math.max(0,window.innerWidth-dt-8),Y=Math.max(0,window.innerHeight-$-8),ot=Math.min(L,Math.max(8,lt.clientX-_)),At=Math.min(Y,Math.max(8,lt.clientY-T));jr.set({left:ot,top:At})}function et(lt){var dt,$;if(!(!t(k)||!t(w))){s(k,!1);try{($=(dt=t(w)).releasePointerCapture)==null||$.call(dt,lt.pointerId)}catch{}}}function gt(){pa.set(!0)}function R(){pa.set(!1)}x(()=>o(),()=>{s(O,Math.max(0,Math.min(1,o()||0)))}),x(()=>t(O),()=>{s(F,`${t(O)*C} ${C}`)}),x(()=>r(),()=>{s(E,r()==="paused")}),x(()=>(a(),t(E)),()=>{s(M,a()||(t(E)?"paused":"kiosk"))}),x(()=>i(),()=>{s(B,i())}),x(()=>l(),()=>{s(I,l())}),x(()=>t(B),()=>{s(D,t(B).length)}),x(()=>(g(),t(D)),()=>{s(z,g().useNotes&&t(D)>0)}),x(()=>(t(z),t(D),t(B),t(I)),()=>{s(nt,t(z)&&t(D)>0?t(B)[Math.min(t(I),t(D)-1)]??"":"")}),x(()=>(t(z),t(I),t(D)),()=>{s(X,t(z)?Ni(Math.min(t(I),Math.max(0,t(D)-1)),t(D)):"")}),x(()=>r(),()=>{s(at,r()!=="off")}),x(()=>m(),()=>{s(st,m())}),x(()=>t(st),()=>{s(kt,t(st)?`left:${t(st).left}px;top:${t(st).top}px;bottom:auto;right:auto;`:`left:${U}px;bottom:${j}px;top:auto;right:auto;`)}),zn(),_n();var pt=mn(),vt=Ut(pt);{var ht=lt=>{var dt=og();let $;var L=h(dt),Y=d(h(L),2),ot=h(Y),At=h(ot);H(At,"r",tt);var Dt=d(At);H(Dt,"r",tt),p(ot);var se=d(ot,2),Ht=h(se,!0);p(se),p(Y);var St=d(Y,2),Et=d(h(St),2),bt=h(Et,!0);p(Et),p(St);var yt=d(St,2);{var $t=de=>{var re=ng(),fe=h(re,!0);p(re),W(()=>xt(fe,t(X))),f(de,re)};K(yt,de=>{t(X)&&de($t)})}var Qt=d(yt,4),Vt=d(Qt,2);p(L);var Rt=d(L,2);{var pe=de=>{var re=sg(),fe=h(re,!0);p(re),W(()=>xt(fe,t(nt))),f(de,re)};K(Rt,de=>{t(nt)&&de(pe)})}p(dt),Ne(dt,de=>s(w,de),()=>t(w)),W(()=>{$=Pt(dt,1,"kiosk-panel no-print gp-chrome svelte-1nwpxc9",null,$,{paused:t(E),dragging:t(k),pinned:A(),"has-note":!!t(nt)}),H(dt,"aria-label",t(E)?"Kiosk paused":t(nt)?`Kiosk running, note ${t(X)}: ${t(nt)}`:`Kiosk running (${t(M)})`),ne(dt,t(kt)),H(Y,"title",t(E)?"Resume kiosk (Alt+. U)":"Pause kiosk (Alt+. U)"),H(Y,"aria-label",t(E)?"Resume":"Pause"),H(Dt,"stroke-dasharray",t(F)),xt(Ht,t(E)?"▶":"❚❚"),xt(bt,t(M))}),Q("click",Y,un(function(...de){var re;(re=Mi)==null||re.apply(this,de)})),Q("click",Qt,un(()=>Ya())),Q("click",Vt,un(function(...de){var re;(re=Ti)==null||re.apply(this,de)})),Q("pointerdown",dt,ft),Q("pointermove",dt,_t),Q("pointerup",dt,et),Q("pointercancel",dt,et),Q("mouseenter",dt,gt),Q("mouseleave",dt,R),f(lt,dt)};K(vt,lt=>{t(at)&&lt(ht)})}f(n,pt),We(),G()}function rg(n,e){Ue(e,!1);const o=()=>mt(ca,"$kioskStatus",a),r=()=>mt(pa,"$kioskHoverFrozen",a),[a,i]=Hn(),l=c();let g=v(e,"pages",24,()=>[]),m=v(e,"currentSlide",8,""),A=v(e,"prefix",8,"./"),y=v(e,"wpm",8,150);const G=ga();let O=null,F=0,E=0,M=0,B="",I="",D="";function z(){return document.querySelector(".content")}function nt(){const U=z();if(!U)return!1;const j=ir(U);return j.length?xi(j)&&aa(j)<.999:!1}function X(){const U=No(g());if(!U.length)return null;const j=U.findIndex(q=>q.path===m());return j<0?A()+U[0].path:j<U.length-1?A()+U[j+1].path:A()+U[0].path}function at(){const U=X();if(!U)return;const j=g().find(w=>w.path===m()),q=(j==null?void 0:j.transition)??"slide";Eo(U,{viewTransitions:G,kind:q,direction:"forward"})}function st(U,j){F=performance.now(),E=U,M=0,B=j,Va.set(j),Bs.set(0)}function kt(){if(ve(ca)!=="running"||ve(pa))return;m()!==I&&(I=m(),B="",D="",F=0,E=0,M=0,Bs.set(0));const U=ve(lr),j=ve(qs),q=ve(Ai),w=ve(Pi),k=U.useNotes&&q.length>0&&w<q.length,_=ve(vp),T=nt(),ft=fp({animBusy:T,mediaBusy:_,hasNextStep:!!(j!=null&&j.hasNext),hasNoteItem:k});if(ft==="wait"){if(_&&!T){B!=="media"&&(F=performance.now(),E=0,M=0,B="media",Va.set("video")),Bs.set(ve(gp));return}B!=="wait"&&st(0,"wait"),Bs.set(0);return}if(ft==="reveal"){const gt=U.stepMs;(B!=="reveal"||E!==gt)&&st(gt,"reveal");const R=performance.now()-F;if(Bs.set(Fa(R,E)),R<E)return;const pt=ve(qs);pt!=null&&pt.hasNext&&pt.next(),st(U.stepMs,"reveal");return}if(ft==="note"){const gt=q[w]??"",R=bp(gt,U.stepMs,y()),pt=`${m()}:${w}:${gt.slice(0,40)}`,vt=`note ${Ni(w,q.length)}`;(B!==vt||D!==pt||E!==R)&&(D=pt,st(R,vt));const ht=performance.now()-F;if(Bs.set(Fa(ht,E)),ht<E)return;if(yp()){D="";return}st(U.pageMs,"page"),at();return}if(B==="media"){st(0,"page"),at();return}const _t=U.pageMs;(B!=="page"||E!==_t)&&st(_t,"page");const et=performance.now()-F;Bs.set(Fa(et,E)),!(et<E)&&(st(_t,"page"),at())}function tt(){O!=null&&(clearInterval(O),O=null)}function C(U){U==="running"?O==null&&(M>0&&E>0?(F=performance.now()-M,M=0):F||(F=performance.now()),O=setInterval(kt,100),kt()):U==="paused"?(O!=null&&F&&(M=Math.max(0,performance.now()-F)),tt()):(tt(),F=0,E=0,M=0,B="",I="",D="")}is(tt),x(()=>(o(),r()),()=>{s(l,o()==="off"?"off":o()==="paused"||r()?"paused":"running")}),x(()=>t(l),()=>{C(t(l))}),x(()=>(o(),Z(m())),()=>{o()==="running"&&m()&&m()}),zn(),_n(),We(),i()}function ig(n,e=()=>Date.now()){let o,r=!1,a=!1,i=0,l=0,g=0,m,A=0,y=()=>{};function G(){o!==void 0&&clearTimeout(o),o=void 0}function O(){n(r?{totalMs:i,leftMs:l,running:a,at:g,seq:A}:null)}function F(){G();const M=r;r=!1,a=!1,M&&O()}function E(){const M=y;F(),M()}return{set(M){y=M.fire;const B=Number.isFinite(M.waitMs)&&M.waitMs>0?M.waitMs:0;if(!M.armed||B===0){F();return}const I=!r||M.key!==m||B!==i;I&&(G(),r=!0,a=!1,m=M.key,i=l=B,A++);const D=M.frozen===!0;D&&a?(G(),l=Math.max(0,l-(e()-g)),g=e(),a=!1,O()):!D&&!a?(g=e(),a=!0,o=setTimeout(E,l),O()):I&&(g=e(),O())},stop:F}}function lg(n,e){return n?Math.max(0,n.running?n.leftMs-(e-n.at):n.leftMs):0}const ma=Ko("geekpresent:auto:hold",!1,{codec:qo(),sync:!1}),Io=$e(!1),bo=$e(!1),bl=$e(null);function yl(){ve(Io)?(Io.set(!1),ma.set(!1)):ma.update(n=>!n)}function cg(n){const e=wp(n.searchParams);e!==null&&ma.set(e==="off")}const hi=2e3,sr=6e3;function pg(n,e,o=sr){if(n==null||!Number.isFinite(n)||n<=0||!Number.isFinite(e))return!1;const r=Number.isFinite(o)&&o>0?o:sr;return e-n<r}const dg=$e(new Map);function hg(n,e,o,r,a){const i=Math.max(0,$s(e)),l=Math.max(0,$s(r)),g=Math.max(0,$s(a)),m=$s(n.x),A=$s(n.y),y=Math.max(0,$s(n.width)),G=Math.max(0,$s(n.height));let O=m-i,F=A-i,E=m+y+i,M=A+G+i;O=na(O,0,l),F=na(F,0,g),E=na(E,O,l),M=na(M,F,g);const B=E-O,I=M-F,D=Math.min(Math.max(0,$s(o)),B/2,I/2);return{x:O,y:F,width:B,height:I,radius:D}}function na(n,e,o){return o<e||n<e?e:n>o?o:n}var ug=ls('<defs class="svelte-re0eoh"><mask class="svelte-re0eoh"><rect x="0" y="0" fill="white" class="svelte-re0eoh"></rect><rect fill="black" class="svelte-re0eoh"></rect></mask></defs><rect class="spotlight-scrim svelte-re0eoh" x="0" y="0"></rect>',1),mg=ls('<svg aria-hidden="true"><!><rect class="spotlight-ring svelte-re0eoh"></rect></svg>');function vg(n,e){Ue(e,!0);const o=()=>mt(Il,"$highlightTarget",a),r=()=>mt(dg,"$blockAnchors",a),[a,i]=Hn();let l=v(e,"pad",3,14),g=v(e,"radius",3,16),m=v(e,"dim",3,.3),A=v(e,"pulse",3,!0),y=v(e,"canvasWidth",3,1920),G=v(e,"canvasHeight",3,1080);const O=Oe(()=>o()?r().get(o()):void 0),F=Oe(()=>t(O)?hg(t(O),l(),g(),y(),G()):null),E=Oe(()=>`gp-spotlight-hole-${M(o()??"")}`);function M(nt){return nt.replace(/[^a-zA-Z0-9_-]/g,"-")||"x"}const B=Oe(()=>Math.min(1,Math.max(0,m())));var I=mn(),D=Ut(I);{var z=nt=>{var X=mg();let at;var st=h(X);{var kt=C=>{var U=ug(),j=Ut(U),q=h(j),w=h(q),k=d(w);p(q),p(j);var _=d(j);W(()=>{H(q,"id",t(E)),H(w,"width",y()),H(w,"height",G()),H(k,"x",t(F).x),H(k,"y",t(F).y),H(k,"width",t(F).width),H(k,"height",t(F).height),H(k,"rx",t(F).radius),H(k,"ry",t(F).radius),H(_,"width",y()),H(_,"height",G()),H(_,"mask",`url(#${t(E)??""})`),ne(_,`opacity:${t(B)??""};`)}),f(C,U)};K(st,C=>{t(B)>0&&C(kt)})}var tt=d(st);p(X),W(()=>{at=Pt(X,0,"spotlight-surface svelte-re0eoh",null,at,{pulse:A()}),H(X,"viewBox",`0 0 ${y()??""} ${G()??""}`),ne(X,`width:${y()??""}px; height:${G()??""}px; pointer-events:none;`),H(tt,"x",t(F).x),H(tt,"y",t(F).y),H(tt,"width",t(F).width),H(tt,"height",t(F).height),H(tt,"rx",t(F).radius),H(tt,"ry",t(F).radius)}),f(nt,X)};K(D,nt=>{t(F)&&nt(z)})}f(n,I),We(),i()}const fg=12;function gg(n,e,o=fg){if(typeof e!="number"||!Number.isFinite(e))return{kind:"none"};const r=Math.floor(e);if(r<1)return{kind:"none"};const a=typeof n=="number"&&Number.isFinite(n)?Math.floor(n):0,i=Math.max(0,Math.min(r,a)),l=i>=r;if(r>o)return{kind:"bar",fraction:i/r,index:i,total:r,spent:l};const g=[];for(let m=0;m<r;m++)g.push(m<i-1?"done":m===i-1?"current":"todo");return{kind:"dots",dots:g,index:i,total:r,spent:l}}const bg=1e3,wl="SPACE for next step",kl="SPACE for next slide";function yg(n,e){return n.kind==="none"||e.busy||!e.settled?"none":n.spent?e.hasNextSlide?"spent":"none":"next"}function ui(n){return n.kind==="none"?"":`Step ${n.index} of ${n.total}`}const wg=["top","bottom","left","right","top-left","top-right","bottom-left","bottom-right"];function kg(n){const e=wg.includes(n)?n:"bottom",o=e.includes("left")?"start":e.includes("right")?"end":"center",r=e.startsWith("top")?"start":e.startsWith("bottom")?"end":"center";return{position:e,x:o,y:r,vertical:e==="left"||e==="right"}}function mi(n,e,o,r="var(--stepdots-inset, 36px)"){const a=(l,g)=>l==="start"?r:l==="end"?`calc(${g}px - ${r})`:`${g/2}px`,i=l=>l==="start"?"0":l==="end"?"-100%":"-50%";return`left: ${a(n.x,e)}; top: ${a(n.y,o)}; transform: translate(${i(n.x)}, ${i(n.y)});`}var xg=S("<span></span>"),_g=S('<span><span class="fill svelte-2wn297"></span></span>'),Sg=S("<div><!></div>"),Eg=S('<span class="count svelte-2wn297" aria-hidden="true"><span class="sweep svelte-2wn297"></span><span class="num svelte-2wn297"> </span></span>'),Tg=S('<span class="count held svelte-2wn297" aria-hidden="true"><span class="bars svelte-2wn297"></span></span>'),Ng=S('<button type="button"> <!></button>'),Ag=S('<span class="cue-tip svelte-2wn297" aria-hidden="true"> </span>'),Pg=S('<div role="progressbar" aria-valuemin="0"><!> <!></div>');function Cg(n,e){Ue(e,!1);const o=()=>mt(qs,"$activeSteps",a),r=()=>mt(bl,"$stepCountdown",a),[a,i]=Hn(),l=c(),g=c(),m=c(),A=c(),y=c(),G=c(),O=c(),F=c();let E=v(e,"canvasWidth",8,1920),M=v(e,"canvasHeight",8,1080),B=v(e,"position",8,"bottom"),I=v(e,"cue",8,!1),D=v(e,"cueDelayMs",8,bg),z=v(e,"cueNext",8,wl),nt=v(e,"cueSpent",8,kl),X=v(e,"auto",8,"manual"),at=v(e,"autoHold",8,kp),st=v(e,"autoResume",8,xp),kt=v(e,"hasNextSlide",8,!0),tt=v(e,"style",8,""),C=v(e,"id",8,""),U=v(e,"class",8,""),j=c(!1),q;function w(R,pt,vt,ht){s(j,!1),clearTimeout(q),R&&pt!=="none"&&!ht&&(q=setTimeout(()=>s(j,!0),D()))}is(()=>clearTimeout(q));function k(R){var pt;yl(),(pt=R.currentTarget)==null||pt.blur()}let _=c(Date.now()),T;function ft(R){clearInterval(T),T=void 0,s(_,Date.now()),R&&(T=setInterval(()=>s(_,Date.now()),200))}is(()=>{clearInterval(T),bo.set(!1)}),x(()=>o(),()=>{var R,pt;s(l,gg((R=o())==null?void 0:R.index,(pt=o())==null?void 0:pt.total))}),x(()=>Z(B()),()=>{s(g,kg(B()))}),x(()=>o(),()=>{var R;s(m,!!((R=o())!=null&&R.busy))}),x(()=>(Z(I()),t(l),t(m)),()=>{w(I(),t(l).kind,t(l).kind==="none"?0:t(l).index,t(m))}),x(()=>(Z(I()),t(l),t(m),t(j),Z(kt())),()=>{s(A,I()?yg(t(l),{busy:t(m),settled:t(j),hasNextSlide:kt()}):"none")}),x(()=>(t(A),Z(X())),()=>{s(y,t(A)==="next"&&(X()==="normal"||X()==="pause"))}),x(()=>(t(y),Z(X()),r()),()=>{s(G,t(y)&&X()==="normal"&&r()!==null)}),x(()=>(t(y),bo),()=>{t(y)||bo.set(!1)}),x(()=>(t(G),r()),()=>{var R;ft(t(G)&&!!((R=r())!=null&&R.running))}),x(()=>(r(),t(_)),()=>{s(O,_p(lg(r(),t(_))))}),x(()=>r(),()=>{s(F,r()?`animation-duration:${r().totalMs}ms; animation-delay:${-(r().totalMs-r().leftMs)}ms; animation-play-state:${r().running?"running":"paused"};`:"")}),zn(),_n();var _t=mn(),et=Ut(_t);{var gt=R=>{var pt=Pg();let vt;var ht=h(pt);Ur(ht,()=>(t(l),rt(()=>t(l).index)),L=>{var Y=Sg();let ot;var At=h(Y);{var Dt=Ht=>{var St=mn(),Et=Ut(St);In(Et,1,()=>(t(l),rt(()=>t(l).dots)),ys,(bt,yt,$t)=>{var Qt=xg();let Vt;W(()=>Vt=Pt(Qt,1,`dot ${t(yt)??""}`,"svelte-2wn297",Vt,{next:t(A)==="next"&&$t===t(l).index})),f(bt,Qt)}),f(Ht,St)},se=Ht=>{var St=_g();let Et;var bt=h(St);p(St),W(yt=>{Et=Pt(St,1,"bar svelte-2wn297",null,Et,{next:t(A)==="next"}),ne(bt,`${t(g),rt(()=>t(g).vertical?"height":"width")??""}: ${yt??""}%`)},[()=>(t(l),rt(()=>(t(l).fraction*100).toFixed(3)))]),f(Ht,St)};K(At,Ht=>{t(l),rt(()=>t(l).kind==="dots")?Ht(Dt):Ht(se,-1)})}p(Y),W(()=>ot=Pt(Y,1,"row svelte-2wn297",null,ot,{spent:t(l).spent})),f(L,Y)});var lt=d(ht,2);{var dt=L=>{var Y=Ng();let ot;var At=h(Y),Dt=d(At);{var se=St=>{var Et=mn(),bt=Ut(Et);Ur(bt,()=>(r(),rt(()=>{var yt;return(yt=r())==null?void 0:yt.seq})),yt=>{var $t=Eg(),Qt=h($t),Vt=d(Qt),Rt=h(Vt,!0);p(Vt),p($t),W(()=>{ne(Qt,t(F)),xt(Rt,t(O))}),f(yt,$t)}),f(St,Et)},Ht=St=>{var Et=Tg();f(St,Et)};K(Dt,St=>{t(G)?St(se):St(Ht,-1)})}p(Y),W(()=>{ot=Pt(Y,1,"cue-tip toggle svelte-2wn297",null,ot,{held:X()==="pause"}),H(Y,"aria-pressed",X()==="pause"),H(Y,"aria-label",`${z()??""}. ${(X()==="pause"?st():at())??""}`),H(Y,"title",X()==="pause"?st():at()),xt(At,`${z()??""} `)}),Q("mousedown",Y,cr(function(St){go.call(this,e,St)})),Q("click",Y,k),Q("mouseenter",Y,()=>bo.set(!0)),Q("mouseleave",Y,()=>bo.set(!1)),f(L,Y)},$=L=>{var Y=Ag(),ot=h(Y,!0);p(Y),W(()=>xt(ot,t(A)==="next"?z():nt())),f(L,Y)};K(lt,L=>{t(y)?L(dt):t(A)!=="none"&&L($,1)})}p(pt),W((L,Y)=>{vt=Pt(pt,1,`step-dots no-print ${U()??""}`,"svelte-2wn297",vt,{vertical:t(g).vertical,cueing:t(A)!=="none",toggling:t(y)}),H(pt,"data-position",(t(g),rt(()=>t(g).position))),H(pt,"id",C()||void 0),H(pt,"aria-valuemax",(t(l),rt(()=>t(l).total))),H(pt,"aria-valuenow",(t(l),rt(()=>t(l).index))),H(pt,"aria-label",L),ne(pt,`${Y??""} ${tt()??""}`)},[()=>(Z(ui),t(l),rt(()=>ui(t(l)))),()=>(Z(mi),t(g),Z(E()),Z(M()),rt(()=>mi(t(g),E(),M())))]),f(R,pt)};K(et,R=>{t(l),rt(()=>t(l).kind!=="none")&&R(gt)})}f(n,_t),We(),i()}var Mg=S('<link rel="icon"/>'),Dg=S("<!> <!> <!> <!> <!> <!> <!>",1),zg=S('<button type="button" class="annot-tool" title="Kiosk — auto-advance this deck (step, then page, then loop)"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6"></circle><path d="M6.5 5.5v5l4.5-2.5z" fill="currentColor" stroke="none"></path></svg></span> <span class="tool-label"><span class="tool-mn">K</span>IOSK</span></button>'),Fg=S('<button type="button" class="annot-tool" aria-keyshortcuts="b"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1.5" y="2" width="13" height="12" rx="1.2"></rect><path d="M1.5 5h13M1.5 11h13"></path></svg></span> <span class="tool-label"> <span class="tool-mn">B</span>ARS</span></button>'),Rg=S('<button type="button" class="annot-tool" aria-keyshortcuts="i"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M3 2l3.3 11 1.8-4.6L13 6.6z"></path></svg></span> <span class="tool-label"> <span class="tool-mn">I</span>NTER</span></button>'),Og=S('<button type="button" class="annot-anchor" title="PRESENT — open speaker console"><span class="tool-mn">P</span>RESENT</button>'),Lg=S('<span class="save-flash svelte-1kqquj1"> </span>'),$g=S('<span class="save-tip svelte-1kqquj1" role="status"> </span>'),Ig=S('<span class="save-pop svelte-1kqquj1"><!> <!></span>'),Hg=S('<span><button type="button" class="annot-act save-act" aria-label="Save layout to source" title="SAVE — write the moved blocks back to the source file">SAVE</button> <!></span>'),Bg=S('<span class="annot-bar-sep" aria-hidden="true"></span> <button type="button">AD<span class="tool-mn">J</span>UST</button> <!>',1),Kg=S('<div class="print-sub" role="menu" aria-label="Print options"><button type="button" role="menuitem"><span class="print-sub-label">Current slide</span> <kbd class="print-sub-kbd">c</kbd></button> <button type="button" role="menuitem"><span class="print-sub-label">Current + notes</span> <kbd class="print-sub-kbd">C</kbd></button> <div class="print-menu-sep" role="separator"></div> <button type="button" role="menuitem"><span class="print-sub-label">Whole deck</span> <kbd class="print-sub-kbd">w</kbd></button> <button type="button" role="menuitem"><span class="print-sub-label">Whole + notes</span> <kbd class="print-sub-kbd">W</kbd></button> <div class="print-menu-sep" role="separator"></div> <button type="button" role="menuitem"><span class="print-sub-label">Thumbnail grid</span> <kbd class="print-sub-kbd">t</kbd></button> <button type="button" role="menuitem"><span class="print-sub-label">Notes grid</span> <kbd class="print-sub-kbd">T</kbd></button></div>'),qg=S('<div role="presentation"><button type="button" class="annot-tool" aria-haspopup="menu" title="Print current slide or whole deck (hover for options)"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 6V2h8v4"></path><path d="M4 11H2.5A1.5 1.5 0 0 1 1 9.5v-2A1.5 1.5 0 0 1 2.5 6h11A1.5 1.5 0 0 1 15 7.5v2A1.5 1.5 0 0 1 13.5 11H12"></path><rect x="4" y="11" width="8" height="4" rx="0.5"></rect></svg></span> <span class="tool-label">P<span class="tool-mn">R</span>INT</span> <span class="tool-trail" aria-hidden="true">▸</span></button> <!></div>'),jg=S('<span class="tool-mn">C</span>APTURE',1),Ug=S('<span class="capture-tip svelte-1kqquj1" role="status"> </span>'),Wg=S('<button type="button" class="annot-tool" title="Download this slide as a PNG at canvas resolution"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2.5 5.5h2l1-1.5h5l1 1.5H13.5A1.5 1.5 0 0 1 15 7v5.5A1.5 1.5 0 0 1 13.5 14h-11A1.5 1.5 0 0 1 1 12.5V7A1.5 1.5 0 0 1 2.5 5.5z"></path><circle cx="8" cy="9.5" r="2.2"></circle></svg></span> <span class="tool-label"><!></span></button> <!>',1),Gg=S("<span><!></span>"),Vg=S('<button type="button" class="annot-tool" title="All slides as a grid (O)" aria-keyshortcuts="o"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="currentColor"><rect x="1.5" y="1.5" width="5.5" height="5.5" rx="0.8"></rect><rect x="9" y="1.5" width="5.5" height="5.5" rx="0.8"></rect><rect x="1.5" y="9" width="5.5" height="5.5" rx="0.8"></rect><rect x="9" y="9" width="5.5" height="5.5" rx="0.8"></rect></svg></span> <span class="tool-label"><span class="tool-mn">O</span>VERVIEW</span></button>'),Yg=S(`<button type="button" class="annot-tool" title="View this slide's +page.svelte source"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 3.5 2 8l3.5 4.5"></path><path d="M10.5 3.5 14 8l-3.5 4.5"></path></svg></span> <span class="tool-label"><span class="tool-mn">S</span>OURCE</span></button>`),Qg=S('<button type="button" class="annot-tool" title="Edit source in a separate window (unscaled)"><span class="tool-ico" aria-hidden="true"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 2.5 13.5 4.5 5.5 12.5H3.5v-2z"></path><path d="M10 4l2 2"></path></svg></span> <span class="tool-label"><span class="tool-mn">E</span>DIT</span> <span class="tool-trail tool-ext" aria-hidden="true" title="Opens in a new window"><svg viewBox="0 0 16 16" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3.5H3.5v9h9v-3"></path><path d="M9.5 3.5h3v3"></path><path d="M12.5 3.5 7 9"></path></svg></span></button>'),vi=S("<!> <!>",1),Xg=S("<div><!> <!> <!></div>"),Jg=S("<!> <!> <!> <!>",1),Zg=S('<div class="replay-shield svelte-1kqquj1" aria-hidden="true"></div>'),tb=S("<!>   <div><div><div><!></div></div></div> <!> <!> <!> <!> <!>",1);function $b(n,e){Ue(e,!1);const o=()=>mt(ua,"$deckSourceFallback",C),r=()=>mt(so,"$displayMode",C),a=()=>mt(la,"$displayFactor",C),i=()=>mt(wi,"$recordingLook",C),l=()=>mt(rr,"$page",C),g=()=>mt(Gs,"$chromeArmed",C),m=()=>mt(_a,"$chromeBare",C),A=()=>mt(Np,"$kioskActive",C),y=()=>mt(no,"$replaying",C),G=()=>mt(sa,"$consoleLive",C),O=()=>mt(qs,"$activeSteps",C),F=()=>mt(al,"$canAdjust",C),E=()=>mt(ra,"$adjustMode",C),M=()=>mt(ma,"$stepHold",C),B=()=>mt(Io,"$stepBackHold",C),I=()=>mt(bo,"$stepHoverFrozen",C),D=()=>mt(Vs,"$moreMenuOpen",C),z=()=>mt(Rp,"$canKiosk",C),nt=()=>mt(dl,"$pageSourceCanView",C),X=()=>mt(hl,"$pageSourceCanEdit",C),at=()=>mt(ba,"$canAnnotate",C),st=()=>mt(lo,"$canSave",C),kt=()=>mt(Cv,"$pageSourceHasOwner",C),tt=()=>mt(br,"$livePointer",C),[C,U]=Hn(),j=c(),q=c(),w=c(),k=c(),_=c(),T=c(),ft=c(),_t=c(),et=c(),gt=c(),R=c(),pt=c(),vt=c(),ht=c(),lt=c(),dt=c(),$=c(),L=c(),Y=c(),ot=c(),At=c(),Dt=c(),se=c(),Ht=c(),St=c(),Et=c(),bt=c(),yt=c(),$t=c(),Qt=c(),Vt=c(),Rt=c(),pe=c(),de=c(),re=c(),fe=c(),ke=c();let en=c(!1),vn=c(!1),zt=v(e,"pages",24,()=>[]),Ye=v(e,"title",8,void 0),Ie=v(e,"description",8,ql),Sn=v(e,"image",8,void 0),cs=v(e,"imageAlt",8,void 0),ge=v(e,"width",8,1920),xe=v(e,"height",8,1080),En=v(e,"baseFontSize",8,"1.5em"),Pn=v(e,"deckClass",8,""),fn=v(e,"fill",8,!1),Qe=v(e,"contentBackground",8,void 0),ps=v(e,"contentFont",8,void 0),Un=v(e,"article",8,!1),As=v(e,"articleText",8,"View as article"),Zn=v(e,"articleHref",8,"../text.html"),Ps=v(e,"fadeChrome",8,!1),Wn=v(e,"controlBar",8,!0),gn=v(e,"toolBar",8,!0),N=v(e,"hideChrome",8,!1),it=v(e,"preloadNeighbours",8,!0),Ft=v(e,"adjust",8,!1),Gt=v(e,"annotate",8,!1),he=v(e,"inkStaleAfter",8,24),Xe=v(e,"inkColors",24,()=>[null,"#E5484D","#3FA9F5","#4BD07A","#FFFFFF"]),Je=v(e,"levelHighlight",8,!0),ln=v(e,"freehand",24,()=>({})),ts=v(e,"capture",8,!1),Os=v(e,"captureScale",8,1),Fn=v(e,"kiosk",8,!1),P=v(e,"kioskStepMs",8,Ei),J=v(e,"kioskPageMs",8,Si),ct=v(e,"kioskWpm",8,Tp),qt=v(e,"onboardHint",8,!0),Zt=v(e,"stepDots",8,!0),ue=v(e,"stepDotsAt",8,"bottom"),He=v(e,"stepCue",8,!0),Ce=v(e,"stepCueNext",8,wl),Ge=v(e,"stepCueSpent",8,kl),te=v(e,"stepTimeoutMs",8,void 0),Bt=v(e,"transitionReverse",8,null);dc(Bt());let Xt=v(e,"onboardDelayMs",8,cl),oe=v(e,"pointer",8,!1),Me=v(e,"pointerShape",8,"arrow"),Be=v(e,"pointerSize",8,fr),jt=c(),Mt=c(),Jt=c(),Ae=c(r()),be=Ka(a()),ee=c(!1),ae=c(!document.prerendering),bn=c(!1),Tt=c(!1),Nt=c({left:0,top:0,width:1,height:1});const Re=u=>Math.max(0,Math.min(1,u));function ye(){xs()}let Ct=c(!1);const nn=ga();let ie=null;const Tn=qs.subscribe(u=>{if(!u){ie=null;return}const ut=(ie==null?void 0:ie.owner)===u.owner?Sp(ie==null?void 0:ie.index,u.index):!1;ie={owner:u.owner,index:u.index},ut!==void 0&&ut!==ve(Io)&&Io.set(ut)});is(Tn);const Ze=ig(u=>bl.set(u));is(()=>Ze.stop());let cn=c("CAPTURE"),sn=c(""),Nn=c(!1);async function Gn(){if(!(t(Nn)||!t(Mt))){s(Nn,!0),s(cn,"…"),s(sn,"");try{const{blob:u,blockers:V}=await Qf(t(Mt),ge(),xe(),Os());V.length>0?(s(sn,op(V)),s(cn,"NOT ALLOWED")):u?(Jf(u,ap(l().url.pathname)),s(cn,"SAVED")):(s(sn,"The browser refused to draw this slide"),s(cn,"FAILED"))}catch{s(sn,"The browser refused to draw this slide"),s(cn,"FAILED")}finally{s(Nn,!1),setTimeout(()=>{s(cn,"CAPTURE"),s(sn,"")},2600)}}}let we=c(!1);Vs.subscribe(u=>{u||s(we,!1)});async function Pe(u){s(we,!1),s(Ct,u),await So(),window.print()}function Ke(u){s(we,!1),window.location.assign(`${xo}/_handout/${t(Vt)}.html${u}`)}function ws(u){if(!t(we)||u.ctrlKey||u.metaKey||u.altKey)return!1;if(u.key==="Escape")return u.preventDefault(),s(we,!1),!0;const ut={c:()=>Pe(!1),C:()=>Pe(!0),w:()=>Ke(""),W:()=>Ke("?notes"),t:()=>Ke("?grid"),T:()=>Ke("?grid&notes")}[u.key];return ut?(u.preventDefault(),ut(),os(),!0):!1}let qe=c();function Vn(){var ut;const u=(ut=t(qe))==null?void 0:ut.querySelector(".annot-tools");return u?[...u.querySelectorAll(":scope > button, :scope > .save-btn > button, :scope > .mode button, :scope > .annot-menu > .annot-hamburger")].filter(Lt=>Lt instanceof HTMLElement&&!Lt.disabled):[]}function es(){var V;const u=(V=t(qe))==null?void 0:V.querySelector(".annot-drop");return u?[...u.querySelectorAll("button.annot-tool")].filter(ut=>ut instanceof HTMLElement&&!ut.disabled):[]}function ds(){var V;const u=(V=t(qe))==null?void 0:V.querySelector(".print-sub");return u?[...u.querySelectorAll("button")].filter(ut=>!ut.disabled):[]}function Ot(u){var V;u&&(u.focus(),(V=u.scrollIntoView)==null||V.call(u,{block:"nearest"}))}function Kt(u){var Te,Mn;const V=Mv(u);if(!V||io(u.target))return!1;const ut=(Te=t(qe))==null?void 0:Te.querySelector(".annot-tools");if(!ut||ut.querySelector(".mode.expanded"))return!1;const Lt=Vn(),me=es(),Ee=ds(),It=document.activeElement,ze=ut.querySelector(".annot-hamburger"),_e=ut.querySelector(".annot-drop"),Se=ut.querySelector(".print-sub"),us=ut.querySelector(".print-flyout > .annot-tool"),ce=Dv({armed:g(),moreOpen:D(),printOpen:t(we),focusInPrint:!!(Se&&It&&Se.contains(It)),focusInMoreDrop:!!(_e&&It&&_e.contains(It)),focusOnHamburger:!!(ze&&It&&(It===ze||ze.contains(It))),focusOnBar:!!(It&&ut.contains(It)&&!(_e&&_e.contains(It)))});if(ce==="none")return!1;if(ce==="bar"){if(V==="down"&&ze&&It&&(It===ze||ze.contains(It)))return u.preventDefault(),Wr(),$n(),queueMicrotask(()=>Ot(es()[0]??ze)),!0;if(V!=="left"&&V!=="right")return!1;const dn=vo(Lt,It),hn=fo("bar",V,dn,Lt.length);return hn==null||!Lt.length?!1:(u.preventDefault(),Ot(Lt[hn]),$n(),!0)}if(ce==="more"){const dn=!!(ze&&It&&(It===ze||ze.contains(It))),hn=!!(_e&&It&&_e.contains(It));if((V==="left"||V==="right")&&!dn&&!hn){const po=vo(Lt,It),Fe=fo("bar",V,po,Lt.length);return Fe==null||!Lt.length?!1:(u.preventDefault(),Ot(Lt[Fe]),$n(),!0)}if(V==="right"&&It&&((Mn=It.closest)!=null&&Mn.call(It,".print-flyout")))return u.preventDefault(),s(we,!0),$n(),queueMicrotask(()=>Ot(ds()[0]??us)),!0;if(V==="left"){if(hn)return u.preventDefault(),Ot(ze),$n(),!0;if(dn){const po=vo(Lt,ze),Fe=fo("bar","left",po,Lt.length);return Fe==null?!1:(u.preventDefault(),Ot(Lt[Fe]),$n(),!0)}}if(V==="right"&&dn){const po=vo(Lt,ze),Fe=fo("bar","right",po,Lt.length);return Fe==null?!1:(u.preventDefault(),Ot(Lt[Fe]),$n(),!0)}let qn=vo(me,It);dn&&(qn=-1);const Qo=fo("more",V,qn,me.length);return Qo==null?!1:(u.preventDefault(),Qo<0?Ot(ze):Ot(me[Qo]),$n(),!0)}if(ce==="print"){const dn=vo(Ee,It),hn=fo("print",V,dn,Ee.length);return hn==null?!1:(u.preventDefault(),hn<0?(s(we,!1),Ot(us)):Ot(Ee[hn]),$n(),!0)}return!1}function le(u){var me;if(Vu(u,F()&&E())){u.preventDefault(),hs();return}if(ws(u)||Kt(u))return;const V=Yu(u,D(),g());if(V!=="ignore"){switch(u.preventDefault(),D()||Wr(),V){case"overview":Ts.set(!0),os();break;case"kiosk":A()?Ci.update(Ee=>!Ee):z()&&Ya(),os();break;case"bars":os(),Zo();return;case"pointer":ta(),os();break;case"capture":t(Qt)&&Gn(),os();break;case"print":s(we,!0),$n();break;case"source":nt()&&si(),os();break;case"edit":X()&&La(),os();break}$n();return}function ut(){var Ee,It,ze;if(os(),s(we,!1),document.activeElement instanceof HTMLElement){const _e=document.activeElement;((Ee=_e.closest)!=null&&Ee.call(_e,".overlay")||(It=_e.closest)!=null&&It.call(_e,".annot-tools")||(ze=_e.closest)!=null&&ze.call(_e,".ctrl-bar"))&&_e.blur()}Hi()}const Lt=Qu(u,g());if(Lt!=="ignore")switch(u.preventDefault(),Lt){case"arm":wa(),queueMicrotask(()=>Ot(Vn()[0]));return;case"disarm":ut();return;case"annotate":at()&&ko.update(Ee=>!Ee),ut();return;case"adjust":F()&&ra.update(Ee=>!Ee),ut();return;case"display":Fh();return;case"present":Yn(),$n();return;case"more":{const Ee=Bi(),It=(me=t(qe))==null?void 0:me.querySelector(".annot-hamburger");Ee?It==null||It.focus():It==null||It.blur(),$n();return}case"toc":zh();return;case"kiosk-pause":A()&&Mi(),$n();return;case"step-hold":(t(Et)==="normal"||t(Et)==="pause")&&yl(),$n();return}}let De=c("SAVE"),on=c(!1),yn=c(0),Bn=c([]),Kn;const Cs={"not-found":"The tag isn't in the source in its literal form (geometry written as expressions, or a reformatted tag), so there is nothing to rewrite — Copy it and paste by hand.",ambiguous:"A tag whose name AND geometry match another (a code sample of itself, say) is ambiguous, so it is never guessed at — Copy that one by hand."};function ks(u,V){s(De,u),clearTimeout(Kn),Kn=setTimeout(()=>{s(De,"SAVE"),s(on,!1),s(yn,0),s(Bn,[])},V)}async function hs(){if(!st()){s(on,!0),ks("NOT ALLOWED",2600);return}const u=await sf();u.ok?u.patched===0&&u.unmatched.length===0?ks("NONE",1600):u.unmatched.length?(s(on,!0),s(yn,u.unmatched.length),s(Bn,[...new Set(u.unmatched.map(V=>V.reason))]),ks(`${u.patched} OF ${u.patched+u.unmatched.length}`,2600),console.warn("[adjust save] not written — Copy these by hand:",u.unmatched)):(ks("SAVED",1600),setTimeout(()=>location.reload(),550)):(ks("ERROR",1600),console.error("[adjust save] failed:",u.error))}function Yn(){cc(window.location.href,ja(window.location.pathname))}function xs(){if(!t(jt)||!t(Mt)||t(Ae)!=="SCALED"||t(_t)){s(Tt,!1);return}const u=t(jt).clientWidth,V=t(jt).clientHeight,ut=t(Mt).offsetWidth,Lt=t(Mt).offsetHeight;s(Tt,ut>u+1||Lt>V+1),t(Tt)&&s(Nt,{left:Re(t(jt).scrollLeft/ut),top:Re(t(jt).scrollTop/Lt),width:Re(u/ut),height:Re(V/Lt)})}function Ys(){!t(jt)||!t(Mt)||(Ve(jt,t(jt).scrollLeft=Math.max(0,(t(Mt).offsetWidth-t(jt).clientWidth)/2)),Ve(jt,t(jt).scrollTop=Math.max(0,(t(Mt).offsetHeight-t(jt).clientHeight)/2)))}function Qs(u=!1){if(!t(Mt)||t(et)||t(gt))return;if(t(Ae)==="SCALED"){Ve(Mt,t(Mt).style.width=`${Math.round(ge()*be)}px`),Ve(Mt,t(Mt).style.height=`${Math.round(xe()*be)}px`),Ve(Jt,t(Jt).style.transform=`scale(${be})`),Ve(Jt,t(Jt).style.transformOrigin="top left"),t(Jt).style.setProperty("--view-scale",String(be)),u&&Ys(),ye();return}window.innerWidth/window.innerHeight>t(q)?(Ve(Mt,t(Mt).style.height="calc(100vh - 10px)"),Ve(Mt,t(Mt).style.width=`${Math.round(t(Mt).clientHeight*t(q))}px`)):(Ve(Mt,t(Mt).style.width="calc(100vw - 10px)"),Ve(Mt,t(Mt).style.height=`${Math.round(t(Mt).clientWidth/t(q))}px`));const ut=fn()?ge():ge()+50,Lt=xe(),me=Math.min(t(Mt).clientWidth/ut,t(Mt).clientHeight/Lt);Ve(Jt,t(Jt).style.transform=`scale(${me})`),Ve(Jt,t(Jt).style.transformOrigin="center center"),t(Jt).style.setProperty("--view-scale",String(me)),ye()}function Ms(u){document.body.classList.add("rendering"),Qs(u),document.body.classList.remove("rendering")}function Ao(u){const V=document.querySelector(".content");if(!V)return;const ut=ir(V);ut.length&&Vc(ut,u)}function Ds(u){var V;switch(u.kind){case"goto":{const ut=Ic(u.href,t(ht));if(ut===l().url.pathname.replace(/\/+$/,"")+l().url.search){za(),window.location.reload();return}const Lt=u.back?"back":"forward",me=qa(zt(),t(w)??"",ut,Lt,Bt());Eo(ut,{viewTransitions:nn,kind:me,direction:Lt,arriveAtEnd:u.end===!0});return}case"step":{const ut=ve(qs);u.back?(V=ut==null?void 0:ut.prev)==null||V.call(ut):ut==null||ut.next();return}case"continue":window.dispatchEvent(new CustomEvent("gp:slide-continue"));return;case"anim":Ao(u);return;case"trigger":Pr(u.name);return;case"highlight":Pa(u.name);return}}function jo(u){var Lt;const V=document.getElementById("gp-preload");if((V==null?void 0:V.textContent)===u||(V==null||V.remove(),!u||!((Lt=HTMLScriptElement.supports)!=null&&Lt.call(HTMLScriptElement,"speculationrules"))))return;const ut=document.createElement("script");ut.type="speculationrules",ut.id="gp-preload",ut.textContent=u,document.head.appendChild(ut)}Jn(()=>{if(t(ae))return Uo();let u;const V=()=>{s(ae,!0),u=Uo()};return document.addEventListener("prerenderingchange",V,{once:!0}),()=>{document.removeEventListener("prerenderingchange",V),u==null||u()}});function Uo(){const u=so.subscribe(ce=>{t(bn)||(s(Ae,ce),t(ee)&&Ms(!0))}),V=la.subscribe(ce=>{be=Ka(ce),t(ee)&&Ms(!0)}),ut=()=>Qs(!1);window.addEventListener("resize",ut),Ep(new URL(window.location.href)),cg(new URL(window.location.href));const Lt=()=>{s(Ct,!1)};window.addEventListener("afterprint",Lt);const me=window.self===window.top?Zl(t(ht),ce=>{if(!ce||ce===t(w)||ve(no))return;const Te=t(et)?`./${ce}?present`:`./${ce}`,Mn=zt().findIndex(qn=>qn.path===ce),dn=Mn>=0&&Mn<(t(k)??0)?"back":"forward",hn=qa(zt(),t(w)??"",ce,dn,Bt());Eo(Te,{viewTransitions:nn,kind:hn,direction:dn})},t(dt)):()=>{},Ee=window.self===window.top?tc(t(ht),ce=>{ve(no)||(Ao(ce),Hc({kind:"anim",...ce}))}):()=>{},It=window.self===window.top?ec(t(ht),()=>{ve(no)||window.dispatchEvent(new CustomEvent("gp:continue"))}):()=>{},ze=window.self===window.top?nc(t(ht),ce=>{ve(no)||Pa(ce)}):()=>{},_e=window.self===window.top?sc(t(ht),ce=>{ve(no)||Pr(ce)}):()=>{};let Se=()=>{};if(t(et)){Dr(t(ht));const ce=window.setInterval(()=>Dr(t(ht)),hi);Se=()=>window.clearInterval(ce)}else if(window.self===window.top){let ce=oc(t(ht));const Te=()=>sa.set(pg(ce,Date.now(),sr));Te();const Mn=ac(t(ht),hn=>{ce=hn,Te()}),dn=window.setInterval(Te,hi);Se=()=>{Mn(),window.clearInterval(dn),sa.set(!1)}}let us=()=>{};if(!t(et)&&window.self===window.top){$r(t(ht));const ce=Oc(t(ht)),Te=()=>$c({type:"here",deck:t(ht),here:{href:l().url.pathname+l().url.search,path:l().url.pathname.replace(/\/+$/,""),width:ge(),height:xe(),title:t(de)}}),Mn=Lc(t(ht),qn=>{qn.type==="hello"?Te():qn.type==="cmd"&&ve(Bc)!=="idle"&&Ds(qn.action)}),dn=qn=>{ve(no)&&(qn.stopImmediatePropagation(),qn.preventDefault())};window.addEventListener("keydown",dn,!0),window.addEventListener("pagehide",za);let hn=requestAnimationFrame(()=>{hn=requestAnimationFrame(Te)});us=()=>{cancelAnimationFrame(hn),Mn(),ce(),$r(null),window.removeEventListener("keydown",dn,!0),window.removeEventListener("pagehide",za)}}return s(ee,!0),Ms(!0),()=>{u(),V(),me(),Ee(),It(),ze(),_e(),Se(),us(),Pa(null),window.removeEventListener("resize",ut),window.removeEventListener("afterprint",Lt)}}x(()=>(o(),t(vn),t(en),Za),()=>{const u=!!o();u&&!t(vn)&&s(en,!0),u||s(en,!1),u&&t(vn)&&!t(en)&&Za(),s(vn,u)}),x(()=>(t(ee),i(),t(bn),so),()=>{t(ee)&&i()!==t(bn)&&(s(bn,i()),s(Ae,t(bn)?"FITTED":ve(so)),Ms(!0))}),x(()=>t(Ae),()=>{s(j,t(Ae)==="FITTED")}),x(()=>(Z(ge()),Z(xe())),()=>{s(q,ge()/xe())}),x(()=>l(),()=>{s(w,l().url.pathname.replace(/\/+$/,"").split("/").pop())}),x(()=>(Z(zt()),t(w)),()=>{s(k,zt().findIndex(u=>u.path===t(w)))}),x(()=>(l(),xo),()=>{s(Vt,(()=>{var ut;const u=l().url.pathname.replace(xo,"").split("/").filter(Boolean);return u.length===0?"":((ut=u[u.length-1])!=null&&ut.endsWith(".html")?u.slice(0,-1):u).join("-")})())}),x(()=>(t(ae),l(),t(Vt),Z(zt())),()=>{t(ae)&&Lh(l().url.searchParams,t(Vt),sessionStorage,zt())}),x(()=>(t(ae),l(),t(Vt),Z(zt())),()=>{s(_,t(ae)?Oh(l().url.searchParams,t(Vt),sessionStorage,zt()):[])}),x(()=>(Z(zt()),t(w),t(_)),()=>{s(T,$h(gi(zt(),t(w)??"","./"),t(_)))}),x(()=>(Z(zt()),t(w)),()=>{var u;s(ft,(u=zt().find(V=>V.path===t(w)))==null?void 0:u.favicon)}),x(()=>l(),()=>{s(_t,l().url.searchParams.has("clean")||l().url.searchParams.has("shot"))}),x(()=>l(),()=>{s(et,l().url.searchParams.has("present"))}),x(()=>t(et),()=>{rc.set(t(et))}),x(()=>l(),()=>{s(gt,l().url.searchParams.has("shot"))}),x(()=>l(),()=>{s(R,l().url.searchParams.has("onboard"))}),x(()=>(l(),t(Ct)),()=>{s(pt,l().url.searchParams.has("notes")||t(Ct))}),x(()=>t(pt),()=>{Hl.set(t(pt))}),x(()=>(Z(ge()),Z(xe()),t(pt)),()=>{s(vt,Zc({width:ge(),height:xe()},t(pt)))}),x(()=>t(vt),()=>{tp(ep(t(vt)))}),x(()=>l(),()=>{s(ht,ja(l().url.pathname))}),x(()=>ia,()=>{s(lt,window.self===window.top)}),x(()=>t(et),()=>{s(dt,ic(t(et)))}),x(()=>(t(lt),t(ae),t(w),t(ht),t(dt)),()=>{t(lt)&&t(ae)&&t(w)&&lc(t(ht),t(w),t(dt))}),x(()=>(t(lt),t(ae),t(_t),t(et),Z(zt()),t(w),Ks),()=>{t(lt)&&t(ae)&&!t(_t)&&!t(et)&&yv(zt(),t(w)??"")&&Ks()}),x(()=>(t(qe),Ks),()=>{t(qe)&&(t(qe).addEventListener("pointerover",Ks),t(qe).addEventListener("focusin",Ks))}),x(()=>(g(),t(et),Ks),()=>{g()&&!t(et)&&Ks()}),x(()=>(Z(zt()),t(w)),()=>{s($,bv(zt(),t(w)??""))}),x(()=>(t(lt),t(ae),m(),A(),y(),i()),()=>{s(L,!t(lt)||!t(ae)||m()||A()||y()||i())}),x(()=>(Z(zt()),t(w)),()=>{var u;s(Y,((u=zt().find(V=>V.path===t(w)))==null?void 0:u.adjust)===!0)}),x(()=>(Z(zt()),t(w)),()=>{var u;s(ot,(u=zt().find(V=>V.path===t(w)))==null?void 0:u.stepDots)}),x(()=>(Z(Zt()),t(_t),t(ot)),()=>{s(At,Zt()&&!t(_t)&&t(ot)!==!1)}),x(()=>(t(ot),Z(ue())),()=>{s(Dt,typeof t(ot)=="string"?t(ot):ue())}),x(()=>(Z(He()),Z(zt()),t(w),t(lt),A(),G(),i(),y()),()=>{var u;s(se,He()&&((u=zt().find(V=>V.path===t(w)))==null?void 0:u.stepCue)!==!1&&t(lt)&&!A()&&!G()&&!i()&&!y())}),x(()=>(Z(te()),Z(zt()),t(w),O()),()=>{var u,V;s(Ht,Ap({deck:te(),slide:(u=zt().find(ut=>ut.path===t(w)))==null?void 0:u.stepTimeoutMs,build:(V=O())==null?void 0:V.timeoutMs}))}),x(()=>(t(lt),t(ae),t(et),t(gt),G(),i(),y(),F(),E()),()=>{s(St,!t(lt)||!t(ae)||t(et)||t(gt)||G()||i()||y()||F()&&E())}),x(()=>(A(),t(Ht),t(St),M(),B()),()=>{s(Et,Pp({kiosk:A(),waitMs:t(Ht),forced:t(St),held:M()||B()}))}),x(()=>(t(Et),O(),t(Ht),I(),qs),()=>{var u;Ze.set({armed:Cp(t(Et),O()),waitMs:t(Ht),frozen:I(),key:(u=O())==null?void 0:u.index,fire:()=>{var V;return(V=ve(qs))==null?void 0:V.next()}})}),x(()=>(Z(zt()),t(w)),()=>{s(bt,Bp(zt(),t(w)??""))}),x(()=>t(bt),()=>{s(yt,!t(bt).present||t(bt).position<t(bt).total)}),x(()=>(t(Y),Z(Ft())),()=>{s($t,t(Y)||Ft())}),x(()=>t($t),()=>{Tm(t($t))}),x(()=>l(),()=>{Nm(l().url)}),x(()=>Z(Gt()),()=>{fc(Gt())}),x(()=>l(),()=>{gc(l().url)}),x(()=>Z(N()),()=>{Wu(N())}),x(()=>l(),()=>{Gu(l().url)}),x(()=>Z(oe()),()=>{Qm(oe())}),x(()=>l(),()=>{Xm(l().url)}),x(()=>Z(he()),()=>{bc.set(Math.max(0,Number(he())||24)*60*60*1e3)}),x(()=>l(),()=>{yc(l().url.pathname.replace(/\/+$/,""))}),x(()=>l(),()=>{{const u=np(l().url.searchParams);u!==null&&localStorage.setItem("canCapture",String(u))}}),x(()=>Z(ts()),()=>{s(Qt,sp(!1,ya(localStorage.getItem("canCapture")),ts()))}),x(()=>(Z(P()),Z(J()),l(),Z(Fn())),()=>{Mp.set({stepMs:P(),pageMs:J(),useNotes:!1}),Dp(l().url),zp(Fp(!1,Fn()))}),x(()=>(t(yn),t(Bn)),()=>{s(Rt,t(yn)?`${t(yn)===1?"1 tag":`${t(yn)} tags`} not written — see the console. `+(t(Bn).length?t(Bn):["not-found"]).map(u=>Cs[u]).join(" "):"Save not allowed in this setup.")}),x(()=>(Z(zt()),t(w)),()=>{var u;s(pe,(u=zt().find(V=>V.path===t(w)))==null?void 0:u.title)}),x(()=>(t(pe),Z(Ye())),()=>{s(de,Ol(t(pe),Ye()))}),x(()=>(Z(zt()),t(w),Z(Ie())),()=>{var u;s(re,((u=zt().find(V=>V.path===t(w)))==null?void 0:u.description)??Ie())}),x(()=>(Z(zt()),t(w),Z(Sn())),()=>{var u;s(fe,((u=zt().find(V=>V.path===t(w)))==null?void 0:u.image)??Sn())}),x(()=>(Z(zt()),t(w),Z(cs())),()=>{var u;s(ke,((u=zt().find(V=>V.path===t(w)))==null?void 0:u.imageAlt)??cs())}),x(()=>(t(ae),Z(it()),t(lt),t(gt),t(T),t(et)),()=>{t(ae)&&jo(it()&&t(lt)&&!nn&&!t(gt)?Yv(Vv(t(T),t(et))):"")}),zn(),_n();var Wo=tb();zl("1kqquj1",u=>{var V=mn(),ut=Ut(V);{var Lt=me=>{var Ee=Mg();W(()=>H(Ee,"href",t(ft))),f(me,Ee)};K(ut,me=>{t(ft)&&me(Lt)})}f(u,V)}),Q("keydown",$o,le);var Go=Ut(Wo);Kl(Go,{get title(){return t(de)},get description(){return t(re)},get image(){return t(fe)},get imageAlt(){return t(ke)},type:"website"});var ns=d(Go,2);let Po;var Xs=h(ns);let Vo;var co=h(Xs);let b;var wt=h(co);{var Wt=u=>{var V=Dg(),ut=Ut(V);ar(ut,e,"default",{},null);var Lt=d(ut,2);vg(Lt,{get canvasWidth(){return ge()},get canvasHeight(){return xe()}});var me=d(Lt,2);{var Ee=Te=>{Cg(Te,{get canvasWidth(){return ge()},get canvasHeight(){return xe()},get position(){return t(Dt)},get cue(){return t(se)},get cueNext(){return Ce()},get cueSpent(){return Ge()},get auto(){return t(Et)},get hasNextSlide(){return t(yt)}})};K(me,Te=>{t(At)&&Te(Ee)})}var It=d(me,2);Uf(It,{get canvasWidth(){return ge()},get canvasHeight(){return xe()},get inkColors(){return Xe()},get levelHighlight(){return Je()},get freehand(){return ln()}});var ze=d(It,2);{var _e=Te=>{{let Mn=xn(()=>t(w)??"");Yr(Te,{get pages(){return zt()},get width(){return ge()},get height(){return xe()},get currentPath(){return t(Mn)},get deck(){return t(Vt)}})}};K(ze,Te=>{!t(_t)&&!t(et)&&Te(_e)})}var Se=d(ze,2);{var us=Te=>{Gv(Te,{get code(){return o(),rt(()=>o().code)},language:"svelte",get title(){return o(),rt(()=>o().path)},readOnly:!0,edit:!0,class:"gp-chrome no-print",get expanded(){return t(en)},set expanded(Mn){s(en,Mn)},$$events:{edit:()=>La()},$$legacy:!0})};K(Se,Te=>{o()&&!kt()&&Te(us)})}var ce=d(Se,2);qp(ce,{}),f(u,V)};K(wt,u=>{t(ee)&&u(Wt)})}p(co),Ne(co,u=>s(Jt,u),()=>t(Jt)),p(Xs),Ne(Xs,u=>s(Mt,u),()=>t(Mt)),p(ns),Ne(ns,u=>s(jt,u),()=>t(jt));var je=d(ns,2);{var _s=u=>{var V=Xg();let ut;var Lt=h(V);{var me=Se=>{rm(Se,{get width(){return ge()},get height(){return xe()},kioskItem:Fe=>{var Yt=mn(),wn=Ut(Yt);{var Ln=An=>{var Xn=zg();Q("click",Xn,()=>{Ya(),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}),f(An,Xn)};K(wn,An=>{z()&&An(Ln)})}f(Fe,Yt)},barsItem:Fe=>{var Yt=Fg(),wn=d(h(Yt),2),Ln=h(wn);Le(2),p(wn),p(Yt),W(()=>{H(Yt,"title",m()?"Show the tool bar and the control bar again (B)":"Hide the tool bar and the control bar — Alt+. brings them back (B)"),xt(Ln,`${m()?"SHOW":"HIDE"} `)}),Q("click",Yt,function(...An){Zo==null||Zo.apply(this,An)}),f(Fe,Yt)},pointerItem:Fe=>{var Yt=Rg(),wn=d(h(Yt),2),Ln=h(wn);Le(2),p(wn),p(Yt),W(()=>{H(Yt,"title",tt()?"Stop drawing the pointer — show the real cursor again (I)":"Draw a pointer where the mouse is, for screen recorders that leave the cursor out (I)"),H(Yt,"aria-pressed",tt()),xt(Ln,`${tt()?"HIDE":"DRAW"} PO`)}),Q("click",Yt,function(...An){ta==null||ta.apply(this,An)}),f(Fe,Yt)},presentBtn:Fe=>{var Yt=Og();Q("click",Yt,Yn),f(Fe,Yt)},adjustGroup:Fe=>{var Yt=mn(),wn=Ut(Yt);{var Ln=An=>{var Xn=Bg(),tn=d(Ut(Xn),2);let kn;var Js=d(tn,2);{var ho=Ss=>{var zs=Hg();let Zs;var uo=h(zs),ss=d(uo,2);{var Es=Mo=>{var Ea=Ig(),xr=h(Ea);{var xl=to=>{var eo=Lg(),Ta=h(eo,!0);p(eo),W(()=>xt(Ta,t(De))),f(to,eo)};K(xr,to=>{t(De)!=="SAVE"&&to(xl)})}var _l=d(xr,2);{var Sl=to=>{var eo=$g(),Ta=h(eo,!0);p(eo),W(()=>xt(Ta,t(Rt))),f(to,eo)};K(_l,to=>{t(on)&&to(Sl)})}p(Ea),f(Mo,Ea)};K(ss,Mo=>{(t(De)!=="SAVE"||t(on))&&Mo(Es)})}p(zs),W(()=>Zs=Pt(zs,1,"save-btn svelte-1kqquj1",null,Zs,{refused:t(on)})),Q("click",uo,hs),f(Ss,zs)};K(Js,Ss=>{E()&&Ss(ho)})}W(()=>{kn=Pt(tn,1,"annot-tab adjust-tab",null,kn,{on:E()}),H(tn,"aria-pressed",E()),H(tn,"aria-label",E()?"ADJUST on":"ADJUST off"),H(tn,"title",E()?"ADJUST — placing blocks by hand (click to stop)":"ADJUST — drag and resize blocks at exact pixels")}),Q("click",tn,()=>ra.update(Ss=>!Ss)),f(An,Xn)};K(wn,An=>{F()&&An(Ln)})}f(Fe,Yt)},printBtn:Fe=>{var Yt=qg();let wn;var Ln=h(Yt),An=d(Ln,2);{var Xn=tn=>{var kn=Kg(),Js=h(kn),ho=d(Js,2),Ss=d(ho,4),zs=d(Ss,2),Zs=d(zs,4),uo=d(Zs,2);p(kn),Q("click",Js,()=>Pe(!1)),Q("click",ho,()=>Pe(!0)),Q("click",Ss,()=>Ke("")),Q("click",zs,()=>Ke("?notes")),Q("click",Zs,()=>Ke("?grid")),Q("click",uo,()=>Ke("?grid&notes")),f(tn,kn)};K(An,tn=>{t(we)&&tn(Xn)})}p(Yt),W(()=>{wn=Pt(Yt,1,"print-flyout",null,wn,{open:t(we)}),H(Ln,"aria-expanded",t(we))}),Q("click",Ln,un(()=>s(we,!t(we)))),Q("mouseenter",Yt,()=>s(we,!0)),Q("mouseleave",Yt,()=>s(we,!1)),f(Fe,Yt)},captureItem:Fe=>{var Yt=Gg();let wn;var Ln=h(Yt);{var An=Xn=>{var tn=Wg(),kn=Ut(tn),Js=d(h(kn),2),ho=h(Js);{var Ss=ss=>{var Es=jg();Le(),f(ss,Es)},zs=ss=>{var Es=as();W(()=>xt(Es,t(cn))),f(ss,Es)};K(ho,ss=>{t(cn)==="CAPTURE"?ss(Ss):ss(zs,-1)})}p(Js),p(kn);var Zs=d(kn,2);{var uo=ss=>{var Es=Ug(),Mo=h(Es,!0);p(Es),W(()=>xt(Mo,t(sn))),f(ss,Es)};K(Zs,ss=>{t(sn)&&ss(uo)})}W(()=>kn.disabled=t(Nn)),Q("click",kn,Gn),f(Xn,tn)};K(Ln,Xn=>{t(Qt)&&Xn(An)})}p(Yt),W(()=>wn=Pt(Yt,1,"capture-btn svelte-1kqquj1",null,wn,{refused:!!t(sn)})),f(Fe,Yt)},overviewBtn:Fe=>{var Yt=Vg();Q("click",Yt,()=>{Ts.set(!0),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}),f(Fe,Yt)},sourceItem:Fe=>{var Yt=vi(),wn=Ut(Yt);{var Ln=tn=>{var kn=Yg();Q("click",kn,()=>si()),f(tn,kn)};K(wn,tn=>{nt()&&tn(Ln)})}var An=d(wn,2);{var Xn=tn=>{var kn=Qg();Q("click",kn,()=>La()),f(tn,kn)};K(An,tn=>{X()&&tn(Xn)})}f(Fe,Yt)},$$slots:{kioskItem:!0,barsItem:!0,pointerItem:!0,presentBtn:!0,adjustGroup:!0,printBtn:!0,captureItem:!0,overviewBtn:!0,sourceItem:!0}})};K(Lt,Se=>{gn()&&Se(me)})}var Ee=d(Lt,2);{var It=Se=>{cm(Se,{tocItem:Te=>{Vh(Te,{bar:!0,get pages(){return zt()},get deck(){return t(Vt)},get article(){return Un()},get articleText(){return As()},get articleHref(){return Zn()},get returnTo(){return t(_)}})},navGroup:Te=>{{let Mn=xn(()=>(t(T),rt(()=>t(T).first??""))),dn=xn(()=>(t(T),rt(()=>t(T).prev??""))),hn=xn(()=>(t(T),rt(()=>t(T).next??""))),qn=xn(()=>(t(T),rt(()=>t(T).last??"")));jl(Te,{deckLevel:!0,get firstLink(){return t(Mn)},get prevLink(){return t(dn)},get nextLink(){return t(hn)},get lastLink(){return t(qn)}})}},$$slots:{tocItem:!0,navGroup:!0}})};K(Ee,Se=>{Wn()&&Se(It)})}var ze=d(Ee,2);{var _e=Se=>{dm(Se,{get width(){return ge()},get height(){return xe()},get rect(){return t(Nt)}})};K(ze,Se=>{t(Tt)&&Se(_e)})}p(V),Ne(V,Se=>s(qe,Se),()=>t(qe)),W(()=>{ut=Pt(V,1,"overlay svelte-1kqquj1",null,ut,{"fade-chrome":Ps()}),ne(V,`--base-font:${En()??""};`)}),f(u,V)};K(je,u=>{t(ee)&&!t(_t)&&!t(et)&&(gn()||Wn())&&u(_s)})}var Rn=d(je,2);{var Qn=u=>{var V=Jg(),ut=Ut(V);eg(ut,{});var Lt=d(ut,2);ag(Lt,{});var me=d(Lt,2);{let It=xn(()=>t(w)??"");rg(me,{get pages(){return zt()},get currentSlide(){return t(It)},prefix:"./",get wpm(){return ct()}})}var Ee=d(me,2);{let It=xn(()=>gn()||Wn());Nv(Ee,{get offered(){return qt()},get firstSlide(){return t($)},get suppressed(){return t(L)},get bars(){return t(It)},get delayMs(){return Xt()},get force(){return t(R)},get themeClass(){return Pn()}})}f(u,V)};K(Rn,u=>{t(ee)&&ia&&!t(_t)&&!t(et)&&u(Qn)})}var pn=d(Rn,2);{var On=u=>{var V=Zg();f(u,V)};K(pn,u=>{y()&&!t(et)&&u(On)})}var Ls=d(pn,2);{var Cn=u=>{ov(u,{get shape(){return Me()},get size(){return Be()}})};K(Ls,u=>{t(lt)&&!t(et)&&u(Cn)})}var Yo=d(Ls,2);{var Co=u=>{var V=vi(),ut=Ut(V);jm(ut,{get pages(){return zt()},get width(){return ge()},get height(){return xe()}});var Lt=d(ut,2);{let me=xn(()=>t(w)??"");Yr(Lt,{get pages(){return zt()},get width(){return ge()},get height(){return xe()},get currentPath(){return t(me)},get deck(){return t(Vt)},get present(){return t(et)}})}f(u,V)};K(Yo,u=>{t(ee)&&t(et)&&u(Co)})}W(()=>{Po=Pt(ns,1,"viewport svelte-1kqquj1",null,Po,{zoom:!t(j),shot:t(gt)}),Vo=Pt(Xs,1,`container ${Pn()??""}`,"svelte-1kqquj1",Vo,{"fit-mode":t(j),"zoom-mode":!t(j),clean:t(_t),present:t(et),shot:t(gt),"fade-chrome":Ps(),"print-notes":t(pt)}),ne(Xs,`--canvas-w:${ge()??""}px; --canvas-h:${xe()??""}px; --aspect:${t(q)??""}; --base-font:${En()??""}; --print-scale:${t(vt),rt(()=>t(vt).scale)??""}; --print-w:${t(vt),rt(()=>t(vt).slideWidthPx)??""}px; --print-h:${t(vt),rt(()=>t(vt).slideHeightPx)??""}px; --print-notes-h:${t(vt),rt(()=>t(vt).notesHeightPx)??""}px;${Qe()?` --content-bg:${Qe()};`:""}${ps()?` --content-font:${ps()};`:""}`),b=Pt(co,1,"content svelte-1kqquj1",null,b,{fill:fn(),ready:t(ee)})}),Q("scroll",ns,ye),f(n,Wo),We(),U()}export{$b as S};
