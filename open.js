// For people who saved WatchLater before it moved: opens the newest version of the app right here, so their icon keeps working.
const home = 'https://watchlater-app.github.io/'
fetch(home, { cache: 'no-cache' }).then((r) => (r.ok ? r.text() : Promise.reject())).then((text) => {
  const page = new DOMParser().parseFromString(text, 'text/html')
  const at = (path) => new URL(path, home).href
  for (const old of page.querySelectorAll('link[rel=stylesheet]')) {
    document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', crossOrigin: '', href: at(old.getAttribute('href')) }))
  }
  for (const old of page.querySelectorAll('script[type=module][src]')) {
    document.head.append(Object.assign(document.createElement('script'), { type: 'module', crossOrigin: '', src: at(old.getAttribute('src')) }))
  }
}).catch(() => {
  const line = document.querySelector('.first')
  line.textContent = "Can't connect. Check your internet, then "
  line.append(Object.assign(document.createElement('a'), { href: '', textContent: 'try again' }), '.')
})
