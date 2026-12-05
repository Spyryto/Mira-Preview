(function(prefix,number,commit){
    'use strict';
    for(const name of ['localStorage','sessionStorage']){
      try{
        const native=window[name];
        const keys=()=>Array.from({length:native.length},(_,i)=>native.key(i)).filter(k=>k!==null&&k.startsWith(prefix));
        const api=Object.assign(Object.create(null),{
          getItem:k=>native.getItem(prefix+String(k)),
          setItem:(k,v)=>native.setItem(prefix+String(k),String(v)),
          removeItem:k=>native.removeItem(prefix+String(k)),
          clear:()=>keys().forEach(k=>native.removeItem(k)),
          key:i=>keys()[Number(i)]?.slice(prefix.length)??null
        });
        const proxy=new Proxy(Object.create(null),{
          get:(_,k)=>k==='length'?keys().length:k in api?api[k]:typeof k==='string'?api.getItem(k):undefined,
          set:(_,k,v)=>{api.setItem(k,v);return true;},
          deleteProperty:(_,k)=>{api.removeItem(k);return true;},
          ownKeys:()=>keys().map(k=>k.slice(prefix.length)),
          getOwnPropertyDescriptor:(_,k)=>typeof k==='string'&&api.getItem(k)!==null?{enumerable:true,configurable:true}:undefined
        });
        Object.defineProperty(window,name,{configurable:true,get:()=>proxy});
      }catch(error){console.warn('Preview storage namespace unavailable',name,error);}
    }
    const add=()=>{
      if(document.getElementById('mira-pr-preview-banner'))return;
      const host=document.createElement('div');host.id='mira-pr-preview-banner';
      host.style.cssText='all:initial;position:fixed;top:0;left:50%;transform:translateX(-50%);z-index:2147483646;max-width:95vw';
      const root=host.attachShadow({mode:'open'});
      const bar=document.createElement('div');
      bar.style.cssText='font:12px system-ui,sans-serif;color:#fff;background:#794800;border-radius:0 0 8px 8px;padding:4px 8px;display:flex;align-items:center;gap:8px;white-space:nowrap;box-shadow:0 1px 5px #0004';
      const a=document.createElement('a');a.textContent='Anteprima PR #'+number+' · '+commit.slice(0,7);a.href='https://github.com/Spyryto/Mira/pull/'+number;a.style.color='inherit';
      const close=document.createElement('button');close.type='button';close.textContent='×';close.setAttribute('aria-label','Nascondi banner anteprima');close.style.cssText='font:inherit;color:inherit;background:transparent;border:0;cursor:pointer;padding:4px 6px';close.onclick=()=>host.remove();
      bar.append(a,close);root.append(bar);document.body.append(host);
    };
    if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add,{once:true});else add();
  })("mira-preview-pr-301:","301","3f8b6258d1933368c3fa01ced83a7347b3cf175b");
