import { useState } from 'react'

export default function NoteTile(props) {
  const {
    note,
    users_arr,
    gridOrList,
    editingInlineId,
    setEditingInlineId,
    onSaveInline,
    onToggleFav,
    onRequestDelete,
  } = props

  const [draftTitle, setDraftTitle] = useState(note.title)
  const [draftBody, setDraftBody] = useState(note.body)

  const isEditing = editingInlineId === note.id

  const authorLabel =
    users_arr.find((u) => u.id === note.userId)?.displayName || note.userId || 'Unknown'

  return (
    <article className={gridOrList === 'grid' ? 'tn-card' : 'tn-rowcard'}>
      <div className="tn-card-top">
        <div style={{ flex: 1 }}>
          {isEditing ? (
            <>
              <input
                className="tn-input"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
              />
            </>
          ) : (
            <h3
              className="tn-card-title"
              onClick={() => {
                // business-ish logic in JSX-ish flow
                if (!isEditing) {
                  setDraftTitle(note.title)
                  setDraftBody(note.body)
                }
              }}
            >
              {note.title}
            </h3>
          )}
          <p className="tn-meta">
            {authorLabel} ·{' '}
            {note.updatedAt
              ? new Date(note.updatedAt).toLocaleString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })
              : '—'}
          </p>
        </div>
        <button
          type="button"
          className={'tn-iconbtn' + (note.isFavorite ? ' on' : '')}
          title="Favorite"
          onClick={() => onToggleFav(note)}
        >
          ★
        </button>
      </div>
      {isEditing ? (
        <textarea
          className="tn-textarea"
          rows={gridOrList === 'list' ? 4 : 5}
          value={draftBody}
          onChange={(e) => setDraftBody(e.target.value)}
        />
      ) : (
        <p className="tn-card-body">{note.body}</p>
      )}
      <div className="tn-card-actions">
        {isEditing ? (
          <>
            <button
              type="button"
              className="tn-btn primary"
              onClick={() => {
                onSaveInline(note.id, { title: draftTitle, body: draftBody })
                setEditingInlineId(null)
              }}
            >
              Save
            </button>
            <button
              type="button"
              className="tn-btn"
              onClick={() => {
                setDraftTitle(note.title)
                setDraftBody(note.body)
                setEditingInlineId(null)
              }}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              className="tn-btn"
              onClick={() => {
                setDraftTitle(note.title)
                setDraftBody(note.body)
                setEditingInlineId(note.id)
              }}
            >
              Edit inline
            </button>
            <button
              type="button"
              className="tn-btn danger"
              onClick={() => onRequestDelete(note)}
            >
              Delete
            </button>
          </>
        )}
      </div>
    </article>
  )
}
