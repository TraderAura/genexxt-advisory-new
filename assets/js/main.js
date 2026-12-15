(function(){
  var C = window.GENEXXT || {};
  // mobile menu
  var btn=document.querySelector('.menu-btn'), nav=document.getElementById('site-nav');
  if(btn&&nav){btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o);btn.textContent=o?'Close':'Menu';});}

  // contact details from site-config.js
  document.querySelectorAll('[data-c]').forEach(function(el){
    var k=el.getAttribute('data-c'), v;
    if(k==='phone'){v=C.phoneDisplay; if(el.tagName==='A')el.href='tel:'+C.phoneDial;}
    else if(k==='email'){v=C.email; if(el.tagName==='A')el.href='mailto:'+C.email;}
    else if(k==='whatsapp'){ if(el.tagName==='A')el.href='https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent('Hello Genexxt Advisory, I would like to discuss a project.'); return;}
    else if(k==='linkedin'){ if(C.linkedin){el.href=C.linkedin}else{el.style.display='none'} return;}
    else v=C[k];
    if(v&&k!=='phone'||k==='phone'||k==='email'){ if(v) el.textContent=v; }
  });

  // sector explorer
  var chips=document.querySelectorAll('.chip[data-f]'), sectors=document.querySelectorAll('.sector'), q=document.getElementById('sector-q');
  function applyFilter(){
    var act=document.querySelector('.chip[aria-pressed="true"]'), f=act?act.getAttribute('data-f'):'all', t=q?q.value.toLowerCase():'', n=0;
    sectors.forEach(function(s){
      var ok=(f==='all'||s.getAttribute('data-cluster')===f)&&(!t||s.textContent.toLowerCase().indexOf(t)>-1);
      s.hidden=!ok; if(ok)n++;
    });
    var c=document.getElementById('sector-count'); if(c)c.textContent=n+' of '+sectors.length+' sectors shown';
  }
  chips.forEach(function(c){c.addEventListener('click',function(){chips.forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');applyFilter();});});
  if(q)q.addEventListener('input',applyFilter);
  if(sectors.length)applyFilter();

  // team profiles
  var dlg=document.getElementById('profile');
  if(dlg){
    document.querySelectorAll('.member').forEach(function(m){
      m.addEventListener('click',function(){
        var d=document.getElementById('d-'+m.getAttribute('data-id'));
        document.getElementById('profile-content').innerHTML=d.innerHTML;
        if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');
      });
    });
    dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.classList.contains('close'))dlg.close();});
  }

  // enquiry form
  var form=document.getElementById('enquiry');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var fd=new FormData(form), st=document.getElementById('form-status');
      var body='Name: '+fd.get('name')+'\nCompany: '+(fd.get('company')||'-')+'\nPhone: '+(fd.get('phone')||'-')+'\nEmail: '+fd.get('email')+'\nInterested in: '+fd.get('topic')+'\n\n'+fd.get('message');
      if(C.formEndpoint){
        fetch(C.formEndpoint,{method:'POST',headers:{'Accept':'application/json'},body:fd}).then(function(r){
          if(r.ok){st.textContent='Thank you. We have received your enquiry and will reply shortly.';form.reset();}
          else{st.textContent='Could not send. Please call or WhatsApp us on '+C.phoneDisplay+'.';}
        }).catch(function(){st.textContent='Could not send. Please call or WhatsApp us on '+C.phoneDisplay+'.';});
      }else{
        window.location.href='mailto:'+C.email+'?subject='+encodeURIComponent('Website enquiry: '+fd.get('topic'))+'&body='+encodeURIComponent(body);
        st.textContent='Your email app should open with the message ready. Press send to complete your enquiry.';
      }
    });
  }
})();
