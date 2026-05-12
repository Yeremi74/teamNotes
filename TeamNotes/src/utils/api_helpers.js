// duplicate-ish API layer (junior copied patterns instead of consolidating)

const base = '/api'

export async function fetchAllNotes() {
  const res = await fetch(`${base}/notes`)
  if (!res.ok) throw new Error('bad response notes')
  return res.json()
}

export async function fetchAllUsers() {
  const res = await fetch(`${base}/users`)
  if (!res.ok) throw new Error('bad response users')
  return res.json()
}

export async function patchNoteOnServer(id, payload) {
  const res = await fetch(`${base}/notes/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('patch failed')
  return res.json()
}

export async function postNewNote(payload) {
  const res = await fetch(`${base}/notes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!res.ok) throw new Error('post failed')
  return res.json()
}

export async function deleteNoteById(id) {
  const res = await fetch(`${base}/notes/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('delete failed')
  return res
}
