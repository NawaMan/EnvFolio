import"./CWj6FrbW.js";import"./DyMKM0B5.js";import{B as c,f as e,i as s,au as p,ag as E,av as r,ai as P}from"./BwTncavC.js";import{S as j}from"./DB6KSdT2.js";import{N as g}from"./DtoDP1rm.js";import{S}from"./ZbtIqMja.js";import{F as y}from"./D0tkTrhX.js";var $=s(`<div></div> <div class="copy svelte-1aydj5q"><code class="svelte-1aydj5q">cp .env.template .env</code> · then fill it in, by hand</div> <div></div> <div class="file filled svelte-1aydj5q"><div class="fname svelte-1aydj5q">.env</div> <pre class="svelte-1aydj5q"><code class="svelte-1aydj5q">LOG_LEVEL=info
PORT=8080
DB_HOST=localhost
DB_NAME=myapp_dev
DB_USER=app
<span class="s">DB_PASSWORD=DEMO-db-password-0000</span>
<span class="s">PASSWORD_PEPPER=DEMO-pepper-0000</span>
<span class="s">TOKEN_KEY=DEMO-token-key-0000</span>
SUPPORT_EMAIL=support@example.com</code></pre></div>`,1),O=s('<div class="why svelte-1aydj5q"><span class="mark svelte-1aydj5q">✗</span> filled in by hand, by each of you <br/> &nbsp;&nbsp;&nbsp;&nbsp; (mistake prone)</div> <div class="why svelte-1aydj5q"><span class="mark svelte-1aydj5q">✗</span> need to sync when the template changed <br/> &nbsp;&nbsp;&nbsp;&nbsp; (also mistake prone)</div> <div class="why svelte-1aydj5q"><span class="mark svelte-1aydj5q">✗</span> the secrets, in plain text, on your disk <br/> &nbsp;&nbsp;&nbsp;&nbsp; (ready to leak)</div>',1),q=s(`<div class="files svelte-1aydj5q"><div class="file svelte-1aydj5q"><div class="fname svelte-1aydj5q">.env.template <span class="ok svelte-1aydj5q">✓ in git</span></div> <pre class="svelte-1aydj5q"><code class="svelte-1aydj5q">LOG_LEVEL=info
PORT=8080
DB_HOST=localhost
DB_NAME=myapp_dev
DB_USER=
DB_PASSWORD=
PASSWORD_PEPPER=
TOKEN_KEY=
SUPPORT_EMAIL=support@example.com</code></pre></div> <!></div> <!>`,1),k=s("<p>Most apps read their configuration from environment variables, often from a `.env` file.</p> <p><b>section 2</b></p> <p>A project keeps a template of it. Then you -- a developer -- copy it to `.env`, and type the values in by hand.</p> <p>Everybody on the team has to do the same thing, by hand.</p> <p><b>section 3</b></p> <p>And when the template changes, each of you brings your own `.env` up to date, by hand.</p> <p>Worst, the secrets are now in plain text, on your disk -- ready to be leaked.</p>",1),D=s("<!> <!>",1);function x(m){var d=D(),i=c(d);j(i,{kicker:"the problem",title:"The <code>.env</code> file",size:120,children:(a,_)=>{S(a,{transition:"fly",duration:.5,children:(t,R)=>{var v=q(),o=c(v),h=p(E(o),2);y(h,{style:"display: flex; flex-direction: column; gap: 16px",children:(l,u)=>{var n=$();r(6),e(l,n)},$$slots:{default:!0}}),P(o);var b=p(o,2);y(b,{style:"display: flex; flex-direction: column; gap: 16px",children:(l,u)=>{var n=O();r(4),e(l,n)},$$slots:{default:!0}}),e(t,v)},$$slots:{default:!0}})},$$slots:{default:!0}});var f=p(i,2);g(f,{children:(a,_)=>{var t=k();r(12),e(a,t)},$$slots:{default:!0}}),e(m,d)}const W=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"}));export{W as _,x as a};
