(() => {
  const cities = document.querySelectorAll('#places button');
  const zones = ['America/Mexico_City','Europe/Stockholm','America/Detroit','America/New_York'];
  const time = document.querySelector('.sky time');
  const orb = document.getElementById('orb');
  let selected = 3;
  function update() {
    const now = new Date();
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: zones[selected], hour:'2-digit', minute:'2-digit', hour12:true
    });
    time.textContent = fmt.format(now);
    time.dateTime = now.toISOString();
    const parts = Object.fromEntries(fmt.formatToParts(now).map(p => [p.type,p.value]));
    const hour = Number(parts.hour)%12 + (parts.dayPeriod==='PM' ? 12 : 0) + Number(parts.minute)/60;
    // Stylized twelve-hour arc, with the horizon at 6 am and 6 pm.
    const day = hour>=6 && hour<18;
    const u = ((hour+6)%12)/12;
    orb.setAttribute('transform', 'translate('+(17+146*u)+' '+(53-176*u*(1-u))+')');
    orb.querySelector('circle').style.display = day ? '' : 'none';
    orb.querySelector('path').style.display = day ? 'none' : '';
    cities.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===selected)));
  }
  function choose(i) {
    selected=i;
    try { sessionStorage.setItem('city', zones[i]); } catch {}
    update();
  }
  try {
    const saved = zones.indexOf(sessionStorage.getItem('city'));
    if (saved>=0) selected=saved;
  } catch {}
  cities.forEach((button,i)=>button.onclick=()=>choose(i));
  update();
  setInterval(update, 5000);
  document.addEventListener('visibilitychange', update);
})();
