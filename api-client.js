const API_BASE=window.CARGOBID_API_BASE||"/api";
async function api(path,options={}){const h={"Content-Type":"application/json",...(options.headers||{})},t=localStorage.getItem("cargobid_token");if(t)h.Authorization="Bearer "+t;const r=await fetch(API_BASE+path,{...options,headers:h}),d=await r.json().catch(()=>({}));if(!r.ok)throw Error(d.error||"Request failed");return d}
async function apiLogin(email,password){const d=await api("/auth/login",{method:"POST",body:JSON.stringify({email,password})});localStorage.setItem("cargobid_token",d.token);return d}
async function apiRegister(payload){const d=await api("/auth/register",{method:"POST",body:JSON.stringify(payload)});localStorage.setItem("cargobid_token",d.token);return d}
