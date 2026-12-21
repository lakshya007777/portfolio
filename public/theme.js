// Set the saved palette before first paint. The interactive homepage handles its own toggle.
try {
  document.documentElement.classList.toggle('dark', localStorage.getItem('theme') === 'dark')
} catch {}
if (document.documentElement.hasAttribute('data-static')) {
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('button[aria-label="Dark mode"]')
    if (!toggle) return
    const update = () => toggle.setAttribute('aria-pressed', String(document.documentElement.classList.contains('dark')))
    update()
    toggle.addEventListener('click', () => {
      const dark = document.documentElement.classList.toggle('dark')
      update()
      try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch {}
    })
  })
}
