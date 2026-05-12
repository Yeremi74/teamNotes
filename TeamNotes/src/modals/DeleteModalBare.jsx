import { useState } from 'react'
import { deleteNoteById } from '../utils/api_helpers'

export default function DeleteModalBare({
  open,
  titlePreview,
  idToDelete,
  onClose,
  afterDeletedOk,
}) {
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(null)

  if (!open) return null

  const wrapStyle = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15,18,28,0.55)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
  }

  const cardStyle = {
    width: 'min(420px, 92vw)',
    background: '#141824',
    border: '1px solid #2a3148',
    borderRadius: 12,
    padding: 20,
    boxShadow: '0 18px 50px rgba(0,0,0,0.45)',
  }

  return (
    <div style={wrapStyle}>
      <div style={cardStyle}>
        <h3 style={{ marginTop: 0 }}>Delete note?</h3>
        <p className="tn-muted">
          This will remove <b>{titlePreview || 'this note'}</b> from Team Notes.
        </p>
        {busy ? <p className="tn-muted">Deleting…</p> : null}
        {err ? <p className="tn-error">{err}</p> : null}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 16 }}>
          <button
            type="button"
            className="tn-btn"
            disabled={busy}
            onClick={() => {
              setErr(null)
              onClose()
            }}
          >
            Cancel
          </button>
          <button
            type="button"
            className="tn-btn danger"
            disabled={busy}
            onClick={async () => {
              setBusy(true)
              setErr(null)
              try {
                await deleteNoteById(idToDelete)
                afterDeletedOk && afterDeletedOk(idToDelete)
                onClose()
              } catch (e) {
                setErr(e.message || 'delete failed')
              } finally {
                setBusy(false)
              }
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
