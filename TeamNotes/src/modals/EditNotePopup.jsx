import { useEffect, useState } from 'react'
import { patchNoteOnServer, postNewNote } from '../utils/api_helpers'

export default function EditNotePopup({
  mode,
  initial,
  users_arr,
  onClose,
  onSaved,
}) {
  const [t, setT] = useState('')
  const [b, setB] = useState('')
  const [uid, setUid] = useState('')
  const [fav, setFav] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)

  useEffect(() => {
    if (mode === 'edit' && initial) {
      setT(initial.title || '')
      setB(initial.body || '')
      setUid(initial.userId || '')
      setFav(!!initial.isFavorite)
    } else {
      setT('')
      setB('')
      setUid(users_arr[0]?.id || '')
      setFav(false)
    }
  }, [mode, initial, users_arr])

  const overlay = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15,18,28,0.55)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 40,
  }

  const card = {
    width: 'min(520px, 94vw)',
    background: '#141824',
    border: '1px solid #2a3148',
    borderRadius: 12,
    padding: 20,
    boxShadow: '0 18px 50px rgba(0,0,0,0.45)',
  }

  return (
    <div style={overlay}>
      <div style={card}>
        <h3 style={{ marginTop: 0 }}>{mode === 'edit' ? 'Edit note' : 'Create note'}</h3>
        {busy ? <p className="tn-muted">Saving…</p> : null}
        {err ? <p className="tn-error">{err}</p> : null}
        <label className="tn-label">Title</label>
        <input
          className="tn-input"
          value={t}
          onChange={(e) => setT(e.target.value)}
        />
        <label className="tn-label">Body</label>
        <textarea
          className="tn-textarea"
          rows={5}
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
        <label className="tn-label">Author</label>
        <select
          className="tn-select"
          value={uid}
          onChange={(e) => setUid(e.target.value)}
        >
          {users_arr.map((u) => (
            <option key={u.id} value={u.id}>
              {u.displayName}
            </option>
          ))}
        </select>
        <label className="tn-check" style={{ marginTop: 10 }}>
          <input type="checkbox" checked={fav} onChange={(e) => setFav(e.target.checked)} />
          Favorite
        </label>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 16 }}>
          <button
            type="button"
            className="tn-btn"
            disabled={busy}
            onClick={() => onClose()}
          >
            Cancel
          </button>
          <button
            type="button"
            className="tn-btn primary"
            disabled={busy}
            onClick={async () => {
              setBusy(true)
              setErr(null)
              try {
                if (!t.trim()) {
                  setErr('Title required')
                  setBusy(false)
                  return
                }
                if (mode === 'edit' && initial) {
                  const saved = await patchNoteOnServer(initial.id, {
                    title: t.trim(),
                    body: b,
                    userId: uid,
                    isFavorite: fav,
                    updatedAt: new Date().toISOString(),
                  })
                  onSaved && onSaved(saved)
                } else {
                  const saved = await postNewNote({
                    title: t.trim(),
                    body: b,
                    userId: uid,
                    isFavorite: fav,
                    updatedAt: new Date().toISOString(),
                  })
                  onSaved && onSaved(saved)
                }
                onClose()
              } catch (e) {
                setErr(e.message || 'save failed')
              } finally {
                setBusy(false)
              }
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}
