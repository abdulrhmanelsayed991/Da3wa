(function(){try{
var SB="https://czwtwqoqdoskrbpxrqsm.supabase.co",KEY="sb_publishable_gW0_i5hy6fMAaTMOK_e4kQ_oxz8y11J";
var id;try{id=localStorage.getItem("vid");if(!id){id=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now().toString(36));localStorage.setItem("vid",id)}}catch(e){id="anon"+Math.random().toString(36).slice(2,12)}
var m=location.pathname.match(/^\/amany(\d+)/);var d=m?m[1]:(location.pathname==="/"||location.pathname==="/index.html"?"home":null);
if(!d)return;
fetch(SB+"/rest/v1/rpc/track_visit",{method:"POST",keepalive:true,headers:{apikey:KEY,Authorization:"Bearer "+KEY,"Content-Type":"application/json"},body:JSON.stringify({p_design:d,p_visitor:id.slice(0,64)})}).catch(function(){});
}catch(e){}})();
