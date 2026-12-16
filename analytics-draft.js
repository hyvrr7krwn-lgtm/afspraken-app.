/* GA4 draft: NOT loaded by index.html. Do not enable until privacy review,
   GA4 account settings and a browser/network test are completed.
   Consent Mode denied is not by itself a legal basis for data collection. */
(() => {
  'use strict';
  const ENABLED = false;
  const ID = 'G-5W335LC7TM';
  if (!ENABLED || location.hostname !== 'app.vanderweltweewielers.nl') return;
  window.dataLayer = window.dataLayer || [];
  function gtag(){ window.dataLayer.push(arguments); }
  gtag('consent','default',{
    analytics_storage:'denied',ad_storage:'denied',
    ad_user_data:'denied',ad_personalization:'denied'
  });
  gtag('set','ads_data_redaction',true);
  gtag('set','url_passthrough',false);
  gtag('js',new Date());
  gtag('config',ID,{
    send_page_view:false,allow_google_signals:false,
    allow_ad_personalization_signals:false,
    page_location:'https://app.vanderweltweewielers.nl/',
    page_referrer:'',page_title:'Afspraken-app'
  });
  const tag=document.createElement('script');
  tag.async=true;
  tag.src='https://www.googletagmanager.com/gtag/js?id='+ID;
  document.head.appendChild(tag);
  const event=(name)=>gtag('event',name,{send_to:ID});
  const exact={
    '#planner':'reparatie_open',
    '#proefrit':'proefrit_open',
    '#private-shopping':'private_shopping_open',
    '#beoordelingen':'beoordelingen_open',
    'https://www.vanderweltweewielers.nl/verhuur/#idRentalContent':'fietsverhuur_klik'
  };
  document.addEventListener('click',e=>{
    if (!(e.target instanceof Element)) return;
    if(e.target.closest('#install-top')){event('installatie_klik');return;}
    const a=e.target.closest('a[href]');
    if(!a)return;
    const href=a.getAttribute('href');
    if(Object.hasOwn(exact,href)){event(exact[href]);return;}
    if(href.includes('plan-it-online.nl/planitonline/frontend/')){event('reparatie_extern_klik');return;}
    const low=href.toLowerCase();
    if(low.includes('proefritreserverenmartinvanderwel'))event('proefrit_vanderwel_klik');
    else if(low.includes('proefrititaliancycleexperience'))event('proefrit_italian_klik');
    else if(low.includes('privateshopping')&&low.includes('martinvanderwel'))event('private_vanderwel_klik');
    else if(low.includes('priviteshoppingitaliancycleexperience'))event('private_italian_klik');
    else if(a.classList.contains('review-read')||a.classList.contains('review-write')){
      const provider=low.includes('google.com')?'google':low.includes('trustpilot.com')?'trustpilot':low.includes('5sterrenspecialist.nl')?'5sterren':null;
      if(provider)event('review_'+provider+'_'+(a.closest('.review-italian')?'italian':'vanderwel')+'_'+(a.classList.contains('review-write')?'schrijven':'lezen'));
    }
  },true);
  event('app_open');
})();
