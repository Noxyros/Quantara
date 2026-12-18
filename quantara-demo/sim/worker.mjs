import { loadPyodide } from './pyodide.mjs'
const load = async () => {
  const url = new URL('.', import.meta.url).href
  const manifest = await (await fetch(url + 'files.json')).json()
  const [py, files] = await Promise.all([
    loadPyodide({ indexURL: url }),
    Promise.all(
      manifest.map(async ({ file, path }) => {
        const r = await fetch(url + file)
        if (!r.ok) throw Error('Berkas simulasi tidak tersedia.')
        return [path, new Uint8Array(await r.arrayBuffer())]
      }),
    ),
  ])
  for (const [path, bytes] of files) {
    const dest = '/quantara/' + path
    py.FS.mkdirTree(dest.slice(0, dest.lastIndexOf('/')))
    py.FS.writeFile(dest, bytes)
  }
  py.runPython(
    "import sys;sys.path.insert(0,'/quantara/apps/api');from quantara.browser import dispatch",
  )
  return py.globals.get('dispatch')
}
const ready = load()
const db = () =>
  new Promise((resolve, reject) => {
    const open = indexedDB.open('quantara.synthetic.v1', 1)
    open.onupgradeneeded = () => open.result.createObjectStore('sim')
    open.onerror = () => reject(open.error)
    open.onsuccess = () => resolve(open.result)
  })
const read = (db, key) =>
  new Promise((resolve, reject) => {
    const req = db.transaction('sim').objectStore('sim').get(key)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
const save = (db, old, result, path, reset) =>
  new Promise((resolve, reject) => {
    const tx = db.transaction('sim', 'readwrite'),
      store = tx.objectStore('sim')
    tx.oncomplete = () => resolve()
    tx.onabort = () => reject(Error('Penyimpanan gagal atau sesi berubah di tab lain. Muat ulang.'))
    const req = store.get('stamp')
    req.onsuccess = () => {
      if (req.result !== old) {
        tx.abort()
        return
      }
      if (reset) store.clear()
      const [s, meta] = result.current
      store.put(crypto.randomUUID(), 'stamp')
      store.put(meta, 'profile')
      store.put(s.id, 'active')
      store.put(s, 'session/' + s.id)
      if (path === 'lab') store.put(result.reply, 'lab/' + result.reply.id)
    }
  })
let training = new Map()
async function run({ path, body, practice, pref }) {
  const dispatch = await ready
  const storage = practice ? null : await db()
  try {
    if (practice && path === 'begin') training = new Map()
    const get = (key) => (practice ? training.get(key) : read(storage, key))
    if (path.startsWith('lab/')) return await get(path)
    const stamp = await get('stamp')
    const active = await get('active')
    const reset = path === 'reset'
    const profile = await get('profile')
    const current = active && !reset ? [await get('session/' + active), profile] : null
    const restore = body?.action === 'restore' ? await get('session/' + body.id) : null
    const result = JSON.parse(
      dispatch(JSON.stringify({ current, restore, path, body, practice, pref: pref || profile?.pref })),
    )
    if (result.error) throw Error(result.error)
    if (practice) {
      const [s, meta] = result.current
      training.set('active', s.id)
      training.set('profile', meta)
      training.set('session/' + s.id, s)
      if (path === 'lab') training.set('lab/' + result.reply.id, result.reply)
    } else if (!current || path !== 'state') await save(storage, stamp, result, path, reset)
    return result.reply
  } finally {
    storage?.close()
  }
}
let queue = Promise.resolve()
self.onmessage = ({ data }) => {
  queue = queue.then(async () => {
    try {
      self.postMessage({ id: data.id, result: await run(data) })
    } catch (e) {
      self.postMessage({
        id: data.id,
        error:
          e.name === 'Error'
            ? e.message
            : 'Mesin simulasi tidak dapat dibuka. Periksa penyimpanan browser dan muat ulang.',
      })
    }
  })
}
