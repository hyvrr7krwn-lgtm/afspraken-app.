/* Limited GA4 measurement; opt-out; short-lived first-party analytics cookies; no ad storage. */
(function analytics(window,document,navigator,location,localStorage,Element){
  'use strict';
  const ID='G-5W335LC7TM',KEY='vdw-stats-optout',disableKey='ga-disable-'+ID, PREFIX='vdwapp';
  const choice=document.getElementById('stats-preference'),status=document.getElementById('stats-status');
  let optedOut=true,storageOK=false;
  try {optedOut=localStorage.getItem(KEY)==='1';storageOK=true;}catch{}
  const browserOptOut=()=>navigator.globalPrivacyControl===true||navigator.doNotTrack==='1'||window.doNotTrack==='1';
  const permitted=()=>storageOK&&!optedOut&&!browserOptOut()&&location.hostname==='app.vanderweltweewielers.nl'&&location.protocol==='https:';
  function refreshPreference(){
    if(choice){choice.checked=!permitted();choice.disabled=!storageOK||browserOptOut();}
    if(status)status.textContent=!storageOK?'Statistieken uit: uw voorkeur kan niet worden opgeslagen.':browserOptOut()?'Statistieken uit vanwege de privacyvoorkeur van uw browser.':!permitted()?'Gebruiksstatistieken uitgeschakeld.':'Beperkte gebruiksstatistieken ingeschakeld.';
  }
  function clearAnalyticsCookies(){
    try {
      for(const entry of document.cookie.split(';')){
        const name=entry.trim().split('=')[0];
        if(name!==PREFIX+'_ga'&&!name.startsWith(PREFIX+'_ga_'))continue;
        document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      }
    }catch{}
  }
  window[disableKey]=!permitted();
  if(!permitted())clearAnalyticsCookies();
  refreshPreference();
  choice?.addEventListener('change',()=>{
    optedOut=choice.checked;window[disableKey]=true;
    if(optedOut)clearAnalyticsCookies();
    try{localStorage.setItem(KEY,optedOut?'1':'0');}catch{storageOK=false;optedOut=true;clearAnalyticsCookies();refreshPreference();return;}
    refreshPreference();location.reload();
  });
  window.addEventListener('storage',e=>{if(e.key===KEY||e.key===null){window[disableKey]=true;location.reload();}});
  window.addEventListener('pageshow',e=>{if(e.persisted){window[disableKey]=true;location.reload();}});
  if(!permitted())return;
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments);}
  gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  gtag('set','ads_data_redaction',true);
  gtag('set','url_passthrough',false);
  gtag('js',new Date());
  const context={page_location:'https://app.vanderweltweewielers.nl/',page_referrer:'',page_title:'Afspraken-app'};
  gtag('config',ID,{...context,send_page_view:true,allow_google_signals:false,allow_ad_personalization_signals:false,cookie_prefix:PREFIX,cookie_domain:'none',cookie_path:'/',cookie_expires:86400,cookie_update:false,cookie_flags:'SameSite=Lax;Secure',ignore_referrer:true});
  const tag=document.createElement('script');
  tag.async=true;tag.referrerPolicy='no-referrer';tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;
  tag.onerror=()=>{if(status&&permitted())status.textContent='Gebruiksstatistieken ingeschakeld; de verbinding met Google wordt geblokkeerd of is niet beschikbaar.';};
  document.head.appendChild(tag);
  const event=name=>{if(permitted()&&!window[disableKey])gtag('event',name,{...context,send_to:ID});};
  const exact={'#planner':'reparatie_open','#proefrit':'proefrit_open','#private-shopping':'private_shopping_open','#beoordelingen':'beoordelingen_open','https://www.vanderweltweewielers.nl/verhuur/#idRentalContent':'fietsverhuur_klik'};
  document.addEventListener('click',e=>{
    if(!(e.target instanceof Element))return;
    if(e.target.closest('#install-top')){event('installatie_klik');return;}
    const link=e.target.closest('a[href]');if(!link)return;
    const href=link.getAttribute('href')||'';
    if(Object.prototype.hasOwnProperty.call(exact,href)){event(exact[href]);return;}
    const low=href.toLowerCase();
    if(low.includes('plan-it-online.nl/planitonline/frontend/'))event('reparatie_extern_klik');
    else if(low.includes('proefritreserverenmartinvanderwel'))event('proefrit_vanderwel_klik');
    else if(low.includes('proefrititaliancycleexperience'))event('proefrit_italian_klik');
    else if(low.includes('privateshopping')&&low.includes('martinvanderwel'))event('private_vanderwel_klik');
    else if(low.includes('priviteshoppingitaliancycleexperience'))event('private_italian_klik');
    else if(link.classList.contains('review-read')||link.classList.contains('review-write')){
      const provider=low.includes('google.com')?'google':low.includes('trustpilot.com')?'trustpilot':low.includes('5sterrenspecialist.nl')?'5sterren':null;
      if(provider)event('review_'+provider+'_'+(link.closest('.review-italian')?'italian':'vanderwel')+'_'+(link.classList.contains('review-write')?'schrijven':'lezen'));
    }
  },true);
  event('app_open');
})(window,document,navigator,location,{getItem:k=>window.localStorage.getItem(k),setItem:(k,v)=>window.localStorage.setItem(k,v)},Element);
