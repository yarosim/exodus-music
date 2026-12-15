// UTM capture: remember first-touch utm_* for the session and pass it to Stripe Payment Links
(function(){var q=new URLSearchParams(location.search),k=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'],u={};
try{var s=JSON.parse(sessionStorage.getItem('exu')||'{}');k.forEach(function(x){if(q.get(x))s[x]=q.get(x)});sessionStorage.setItem('exu',JSON.stringify(s));u=s}catch(e){}
document.querySelectorAll('a[data-buy]').forEach(function(a){try{var url=new URL(a.href);k.forEach(function(x){if(u[x])url.searchParams.set(x,u[x])});
var ref=[a.dataset.buy,u.utm_source||'direct',u.utm_content||''].join('_').replace(/[^A-Za-z0-9_-]/g,'').slice(0,200);url.searchParams.set('client_reference_id',ref);a.href=url.toString()}catch(e){}});
// 30-second previews
var cur=null,btn=null;document.querySelectorAll('.play').forEach(function(b){b.addEventListener('click',function(){
if(btn===b&&cur&&!cur.paused){cur.pause();b.classList.remove('on');b.textContent='▶';return}
if(cur){cur.pause();btn.classList.remove('on');btn.textContent='▶'}cur=new Audio(b.dataset.src);btn=b;cur.play();b.classList.add('on');b.textContent='❚❚';
cur.onended=function(){b.classList.remove('on');b.textContent='▶'}})})})();
