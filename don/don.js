(() => {
  const $ = id => document.getElementById(id);
  const en = document.documentElement.lang === 'en';
  const t = (fr, eng) => en ? eng : fr;
  const money = n => new Intl.NumberFormat(en ? 'en-IE' : 'fr-FR', {style:'currency',currency:'EUR'}).format(n / 100);
  const input = $('don-amount'), form = $('don-form'), start = $('don-start'), pay = $('don-pay'), status = $('don-status'), check = $('don-check');
  let stripe, elements, intentId, requestId, requestedAmount, busy = false;
  let monthlyAvailable=false, checkout, monthlyId, monthlyRequestId, monthlyRequestedAmount;
  const monthlyPanel=$('don-recurring'), monthlyCheck=$('don-monthly-check');
  const frequency=()=>form.querySelector('[name=frequency]:checked').value;
  const monthly=()=>frequency()==='monthly';
  function updateStart(){start.disabled=busy||!stripe||(monthly()&&!monthlyAvailable);}
  const perMonth=()=>t(' / mois',' / month');
  function amount() { const n = Number(input.value); return input.validity.valid && Number.isFinite(n) ? Math.round(n*100) : null; }
  function sync() { const n=amount(); $('don-total').textContent=n === null ? '—' : money(n); $('don-period').hidden=!monthly(); $('don-monthly-note').hidden=!monthly(); $('don-total-label').textContent=monthly()?t('Votre don mensuel','Your monthly donation'):t('Votre don','Your donation'); document.querySelectorAll('[data-amount]').forEach(b=>{const selected=n===Number(b.dataset.amount)*100;if(!selected)b.classList.remove('don-splash');b.setAttribute('aria-pressed',String(selected));}); updateStart(); }
  const query = new URLSearchParams(location.search);
  const initial = query.get('montant');
  if (initial !== null && /^\d{1,5}(\.\d{1,2})?$/.test(initial) && Number(initial)>=1 && Number(initial)<=10000) input.value=initial;
  if(query.get('frequence')==='mensuel')form.querySelector('[value=monthly]').checked=true;
  sync(); input.addEventListener('input', sync);
  form.querySelectorAll('[name=frequency]').forEach(r=>r.addEventListener('change',()=>{sync();say(!stripe?unavailable:monthly()&&!monthlyAvailable?monthlyUnavailable:'');}));
  document.querySelectorAll('[data-amount]').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.amount;sync();b.classList.remove('don-splash');void b.offsetWidth;b.classList.add('don-splash');}));
  async function api(path, body) {
    const r=await fetch('/api/don/'+path, body===undefined ? {} : {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
    if(!r.ok) throw new Error('API'); return r.json();
  }
  function say(message) {status.textContent=message;}
  const unavailable=t('Les dons en ligne sont momentanément indisponibles. Merci de réessayer ultérieurement.','Online donations are temporarily unavailable. Please try again later.');
  const monthlyUnavailable=t('Les dons mensuels sont momentanément indisponibles.','Monthly donations are temporarily unavailable.');
  async function verify(id) {
    intentId=id; form.hidden=true; $('don-payment').hidden=false; pay.disabled=true; check.hidden=false;
    try {
      const r=await api('status',{id});
      if(r.status==='succeeded') {
        $('don-payment').hidden=true; $('don-success').hidden=false; say('');
        $('don-receipt').textContent=r.live ? t('Votre don de '+money(r.amount)+' a bien été reçu.','Your donation of '+money(r.amount)+' has been received.') : t('Paiement de test confirmé. Aucun débit réel.','Test payment confirmed. No real charge.');
        try{sessionStorage.removeItem('pro-don-intent');}catch{}
      } else if (r.status==='processing') say(t('Votre paiement est en cours de traitement.','Your payment is being processed.'));
      else if (['requires_payment_method','requires_confirmation','canceled'].includes(r.status)) {
        say(t('Le paiement n’a pas été effectué. Vous pouvez réessayer.','Payment was not completed. You can try again.'));
        if(elements && r.status!=='canceled') {pay.disabled=false;check.hidden=true;}
        else { $('don-payment').hidden=true;form.hidden=false;start.disabled=!stripe;requestId=null;try{sessionStorage.removeItem('pro-don-intent');}catch{} }
      } else say(t('Le paiement nécessite une vérification supplémentaire.','Your payment requires further verification.'));
    } catch {say(t('Impossible de vérifier le paiement. Vérifiez son état avant de recommencer.','Unable to verify payment. Check its status before trying again.'));}
  }
  function loadStripe(){return new Promise((resolve,reject)=>{if(window.Stripe)return resolve(); const s=document.createElement('script');s.src='https://js.stripe.com/v3/';s.onload=resolve;s.onerror=reject;document.head.append(s);});}
  function forgetMonthly(){try{sessionStorage.removeItem('pro-don-monthly');}catch{}}
  async function verifyMonthly(id){
    monthlyId=id;form.hidden=true;monthlyPanel.hidden=false;monthlyCheck.hidden=false;
    try{
      const r=await api('monthly-status',{id});
      if(r.status==='succeeded'){
        if(checkout){checkout.destroy();checkout=null;}monthlyPanel.hidden=true;$('don-success').hidden=false;say('');forgetMonthly();
        $('don-receipt').textContent=r.live?t('Votre premier don de '+money(r.amount)+' a été reçu. Votre soutien mensuel est activé.','Your first donation of '+money(r.amount)+' has been received. Your monthly support is active.'):t('Paiement de test confirmé. Aucun débit réel.','Test payment confirmed. No real charge.');
      }else if(r.status==='open'&&checkout){monthlyCheck.hidden=true;say('');}
      else if(['open','expired'].includes(r.status)){
        monthlyPanel.hidden=true;form.hidden=false;form.querySelector('[value=monthly]').checked=true;sync();forgetMonthly();monthlyRequestId=null;
        say(t('Aucun don mensuel confirmé. Vous pouvez reprendre votre inscription.','No monthly donation confirmed. You can restart your donation.'));
      }else say(t('Votre don mensuel est en cours de vérification.','Your monthly donation is being verified.'));
    }catch{say(t('Impossible de vérifier le paiement. Vérifiez son état avant de recommencer.','Unable to verify payment. Check its status before trying again.'));}
  }
  async function createMonthly(n){
    if(!monthlyRequestId||monthlyRequestedAmount!==n){monthlyRequestId=crypto.randomUUID();monthlyRequestedAmount=n;}
    const r=await api('monthly-create',{amount:n,requestId:monthlyRequestId,language:en?'en':'fr'});monthlyId=r.id;
    checkout=await stripe.initEmbeddedCheckout({fetchClientSecret:async()=>r.clientSecret,onComplete:()=>verifyMonthly(r.id)});
    $('don-recurring-summary').textContent=t('Votre don mensuel : ','Your monthly donation: ')+money(n)+perMonth();
    form.hidden=true;monthlyPanel.hidden=false;monthlyCheck.hidden=true;
    try{sessionStorage.setItem('pro-don-monthly',r.id);}catch{}
    checkout.mount('#don-checkout');say('');
  }
  monthlyCheck.addEventListener('click',()=>{if(monthlyId&&!busy){busy=true;monthlyCheck.disabled=true;verifyMonthly(monthlyId).finally(()=>{busy=false;monthlyCheck.disabled=false;updateStart();});}});
  async function init(){
    let returned=query.get('payment_intent'), returnedMonthly=query.get('session_id');
    if(returnedMonthly){const url=new URL(location.href);url.searchParams.delete('session_id');history.replaceState(null,'',url);}
    if(returned){const url=new URL(location.href);['payment_intent','payment_intent_client_secret','redirect_status'].forEach(k=>url.searchParams.delete(k));history.replaceState(null,'',url);}
    try {const config=await api('config');if(!config.available)throw new Error('unavailable');await loadStripe();stripe=Stripe(config.publicKey,{locale:en?'en':'fr'});monthlyAvailable=!!config.monthlyAvailable; if(config.portalUrl){$('don-manage').href=config.portalUrl;$('don-manage').hidden=false;}updateStart(); if(monthly()&&!monthlyAvailable)say(monthlyUnavailable);
      if(!returnedMonthly){try{returnedMonthly=sessionStorage.getItem('pro-don-monthly');}catch{}}
      if(returnedMonthly){await verifyMonthly(returnedMonthly);return;}
      if(!returned){try{returned=sessionStorage.getItem('pro-don-intent');}catch{}}
      if(returned)await verify(returned);
    }catch{say(unavailable);start.disabled=true;}
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault(); if(busy||!stripe||(monthly()&&!monthlyAvailable)||!form.reportValidity())return;const n=amount();if(n===null)return;
    busy=true;start.disabled=true;say(t('Préparation du paiement…','Preparing payment…'));
    try{
      if(monthly()){await createMonthly(n);return;}
      if(!requestId||requestedAmount!==n){requestId=crypto.randomUUID();requestedAmount=n;}
      const r=await api('create',{amount:n,requestId});intentId=r.id;
      elements=stripe.elements({clientSecret:r.clientSecret,locale:en?'en':'fr',appearance:{theme:'stripe',variables:{colorPrimary:'#004269',colorText:'#004269',colorDanger:'#b01a21',borderRadius:'4px'}}});
      $('don-summary').textContent=t('Votre don : ','Your donation: ')+money(n);
      form.hidden=true;$('don-payment').hidden=false;pay.disabled=true;check.hidden=true;
      const el=elements.create('payment',{layout:'tabs'});el.on('ready',()=>{pay.disabled=false;say('');});el.on('loaderror',()=>{say(unavailable);check.hidden=false;});el.mount('#payment-element');
    }catch{if(checkout){checkout.destroy();checkout=null;}monthlyPanel.hidden=true;form.hidden=false;say(unavailable);}finally{busy=false;updateStart();}
  });
  $('don-payment-form').addEventListener('submit',async e=>{
    e.preventDefault();if(busy||!elements||!intentId)return;busy=true;pay.disabled=true;say(t('Confirmation du paiement…','Confirming payment…'));
    try{sessionStorage.setItem('pro-don-intent',intentId);}catch{}
    try {
      const returnUrl=new URL(location.href);returnUrl.search='';returnUrl.hash='';returnUrl.searchParams.set('lang',en?'en':'fr');
      const result=await stripe.confirmPayment({elements,confirmParams:{return_url:returnUrl.href},redirect:'if_required'});
      if(result.error){say(result.error.message||t('Le paiement n’a pas abouti.','Payment was unsuccessful.'));pay.disabled=false;check.hidden=false;}
      else await verify(intentId);
    }catch{say(t('La confirmation a été interrompue. Vérifiez votre paiement.','Confirmation was interrupted. Check your payment.'));check.hidden=false;}
    finally{busy=false;}
  });
  check.addEventListener('click',()=>{if(intentId&&!busy){busy=true;check.disabled=true;verify(intentId).finally(()=>{busy=false;check.disabled=false;});}});
  init();
})();
