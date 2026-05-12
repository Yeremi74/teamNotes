import { useEffect, useMemo, useState } from 'react'
import HeaderBar from '../HeaderBar.jsx'
import SideStuff from '../widgets/SideStuff.jsx'
import NotesGridArea from './NotesGridArea.jsx'
import NoteTile from './note_tile.jsx'
import EditNotePopup from '../modals/EditNotePopup.jsx'
import DeleteModalBare from '../modals/DeleteModalBare.jsx'
import { get_notes_from_server, get_users_from_server } from '../helpers/api.js'
import {
  fetchAllNotes,
  patchNoteOnServer,
  postNewNote,
} from '../utils/api_helpers.js'

const APP_TITLE = 'Team Notes'

function LocalStatsStrip({ notes, users, onlyFavorites, filterUserId }) {
  const total = notes.length
  const favs = notes.filter((n) => n.isFavorite).length
  const activeUserName =
    users.find((u) => u.id === filterUserId)?.displayName || 'All authors'

  return (
    <div className="tn-strip">
      <span>
        Showing <b>{total}</b> notes
      </span>
      <span className="tn-dot">·</span>
      <span>
        Favorites in view: <b>{favs}</b>
      </span>
      <span className="tn-dot">·</span>
      <span>
        Lens: <b>{onlyFavorites ? 'Favorites only' : 'Everything'}</b> /{' '}
        <b>{activeUserName}</b>
      </span>
    </div>
  )
}

function MiniErrorBanner({ message, onRetry }) {
  if (!message) return null
  return (
    <div
      style={{
        background: '#3a1212',
        border: '1px solid #7a2323',
        color: '#ffd6d6',
        padding: '10px 14px',
        borderRadius: 8,
        marginBottom: 12,
        display: 'flex',
        justifyContent: 'space-between',
        gap: 12,
        alignItems: 'center',
      }}
    >
      <span>{message}</span>
      <button type="button" className="tn-btn" onClick={() => onRetry && onRetry()}>
        Retry
      </button>
    </div>
  )
}

function MiniErrorBanner_copy({ message, onRetry }) {
  if (!message) return null
  return (
    <div
      style={{
        background: '#2a123a',
        border: '1px solid #5a237a',
        color: '#eed6ff',
        padding: '10px 14px',
        borderRadius: 8,
        marginBottom: 12,
        display: 'flex',
        justifyContent: 'space-between',
        gap: 12,
        alignItems: 'center',
      }}
    >
      <span>{message}</span>
      <button type="button" className="tn-btn" onClick={() => onRetry && onRetry()}>
        Retry
      </button>
    </div>
  )
}

export default function TeamNotesPage() {
  const [allNotes, setAllNotes] = useState([])
  const [allUsers, setAllUsers] = useState([])

  const [loadingNotes, setLoadingNotes] = useState(true)
  const [loadingUsers, setLoadingUsers] = useState(true)
  const [errNotes, setErrNotes] = useState(null)
  const [errUsers, setErrUsers] = useState(null)

  const [searchInput, setSearchInput] = useState('')
  const [filterUserId, set_filter_user] = useState('')
  const [onlyFavorites, set_only_favorites] = useState(false)
  const [gridOrList, setGridOrList] = useState('grid')

  const [refreshTrigger, bumpRefresh] = useState(0)

  const [editingInlineId, setEditingInlineId] = useState(null)

  const [popupMode, setPopupMode] = useState(null)
  const [popupInitial, setPopupInitial] = useState(null)

  const [deleteOpen, setDeleteOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState({ id: null, title: '' })

  const [quickCreateOpen, setQuickCreateOpen] = useState(false)
  const [qcTitle, setQcTitle] = useState('')
  const [qcBody, setQcBody] = useState('')
  const [qcUser, setQcUser] = useState('')
  const [qcFav, setQcFav] = useState(false)
  const [qcBusy, setQcBusy] = useState(false)
  const [qcErr, setQcErr] = useState(null)

  const loadNotes_primary = async () => {
    setLoadingNotes(true)
    setErrNotes(null)
    try {
      const data = await fetchAllNotes()
      setAllNotes(Array.isArray(data) ? data : [])
    } catch (e) {
      setErrNotes(e.message || 'failed notes')
    } finally {
      setLoadingNotes(false)
    }
  }

  const loadUsers_secondary = async () => {
    setLoadingUsers(true)
    setErrUsers(null)
    try {
      const data = await get_users_from_server()
      setAllUsers(Array.isArray(data) ? data : [])
    } catch (e) {
      setErrUsers(e.message || 'failed users')
    } finally {
      setLoadingUsers(false)
    }
  }

  useEffect(() => {
    loadNotes_primary()
    loadUsers_secondary()
  }, [])

  useEffect(() => {
    let alive = true
    const id = setTimeout(() => {
      ;(async () => {
        try {
          const again = await get_notes_from_server()
          if (!alive) return
          setAllNotes(Array.isArray(again) ? again : [])
          setErrNotes(null)
        } catch (e) {
          if (!alive) return
          setErrNotes(e.message || 'failed notes')
        }
      })()
    }, 350)
    return () => {
      alive = false
      clearTimeout(id)
    }
  }, [searchInput])

  useEffect(() => {
    if (!allUsers.length) return
    if (!qcUser) {
      setQcUser(allUsers[0].id)
    }
  }, [allUsers, qcUser])

  useEffect(() => {
    bumpRefresh((x) => x + 1)
  }, [filterUserId, onlyFavorites])

  const filteredNotes = useMemo(() => {
    const q = searchInput.trim().toLowerCase()
    return allNotes
      .filter((n) => {
        if (!filterUserId) return true
        return n.userId === filterUserId
      })
      .filter((n) => {
        if (!onlyFavorites) return true
        return !!n.isFavorite
      })
      .filter((n) => {
        if (!q) return true
        return (
          (n.title || '').toLowerCase().includes(q) ||
          (n.body || '').toLowerCase().includes(q)
        )
      })
  }, [allNotes, filterUserId, onlyFavorites, searchInput])

  const openCreatePopup = () => {
    setPopupMode('create')
    setPopupInitial(null)
  }

  const openEditPopupFor = (note) => {
    setPopupMode('edit')
    setPopupInitial(note)
  }

  const handleSavedFromPopup = (saved) => {
    setAllNotes((prev) => {
      const idx = prev.findIndex((p) => p.id === saved.id)
      if (idx === -1) return [...prev, saved]
      const copy = [...prev]
      copy[idx] = saved
      return copy
    })
    bumpRefresh((x) => x + 1)
  }

  const handleToggleFav = async (note) => {
    try {
      const saved = await patchNoteOnServer(note.id, {
        isFavorite: !note.isFavorite,
        updatedAt: new Date().toISOString(),
      })
      setAllNotes((prev) => prev.map((n) => (n.id === saved.id ? saved : n)))
    } catch {
      setErrNotes('Could not update favorite')
    }
  }

  const handleSaveInline = async (id, payload) => {
    try {
      const saved = await patchNoteOnServer(id, {
        ...payload,
        updatedAt: new Date().toISOString(),
      })
      setAllNotes((prev) => prev.map((n) => (n.id === saved.id ? saved : n)))
    } catch {
      setErrNotes('Inline save failed')
    }
  }

  const onRequestDelete = (note) => {
    setDeleteTarget({ id: note.id, title: note.title })
    setDeleteOpen(true)
  }

  const overlayStyleDup1 = {
    position: 'fixed',
    inset: 0,
    background: 'rgba(15,18,28,0.55)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 45,
  }

  return (
    <div className="tn-shell">
      <HeaderBar
        appTitleText={APP_TITLE}
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        gridOrList={gridOrList}
        setGridOrList={setGridOrList}
        notesCount_display={filteredNotes.length}
        onClickNewNoteButton={() => {
          setQuickCreateOpen(true)
          setQcErr(null)
          setQcTitle('')
          setQcBody('')
          setQcFav(false)
        }}
        loadingFlag={loadingNotes}
      />

      <div className="tn-body">
        <SideStuff
          users_arr={allUsers}
          filterUserId={filterUserId}
          set_filter_user={set_filter_user}
          onlyFavorites={onlyFavorites}
          set_only_favorites={set_only_favorites}
          allNotes_for_stats={allNotes}
          onRefreshClick={() => {
            loadNotes_primary()
            loadUsers_secondary()
            bumpRefresh((x) => x + 1)
          }}
          loading_users={loadingUsers}
          err_users={errUsers}
        />

        <main className="tn-main">
          <MiniErrorBanner
            message={errNotes}
            onRetry={() => {
              loadNotes_primary()
            }}
          />
          <MiniErrorBanner_copy
            message={errUsers}
            onRetry={() => {
              loadUsers_secondary()
            }}
          />

          <LocalStatsStrip
            notes={filteredNotes}
            users={allUsers}
            onlyFavorites={onlyFavorites}
            filterUserId={filterUserId}
          />

          <div className="tn-toolbar">
            <button type="button" className="tn-btn" onClick={() => openCreatePopup()}>
              Create (modal)
            </button>
            <button
              type="button"
              className="tn-btn"
              onClick={() => {
                setQuickCreateOpen(true)
                setQcErr(null)
              }}
            >
              Quick create (duplicate UI)
            </button>
            <span className="tn-muted" style={{ marginLeft: 'auto' }}>
              Tip: inline edits PATCH immediately on save.
            </span>
          </div>

          <NotesGridArea
            notesFromParent={filteredNotes}
            users_arr={allUsers}
            gridOrList={gridOrList}
            searchInput={searchInput}
            loadingNotes={loadingNotes}
            errNotes={errNotes}
            refreshTrigger={refreshTrigger}
            editingInlineId={editingInlineId}
            setEditingInlineId={setEditingInlineId}
            onSaveInline={(id, payload) => {
              handleSaveInline(id, payload)
            }}
            onToggleFav={(n) => {
              handleToggleFav(n)
            }}
            onRequestDelete={(n) => {
              onRequestDelete(n)
            }}
            NoteTileComponent={NoteTile}
          />

          <section className="tn-bottom">
            <h4>Shortcuts (informal)</h4>
            <ul className="tn-muted tn-listmini">
              <li>Search refetches notes on every change (intentionally noisy).</li>
              <li>Grid area also pings /api/notes when refreshTrigger changes.</li>
              <li>Two different modal flows can create notes with overlapping fields.</li>
            </ul>
            <div className="tn-row">
              {filteredNotes.slice(0, 3).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className="tn-btn"
                  onClick={() => openEditPopupFor(n)}
                >
                  Edit “{n.title.length > 22 ? n.title.slice(0, 22) + '…' : n.title}”
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>

      {popupMode ? (
        <EditNotePopup
          mode={popupMode}
          initial={popupInitial}
          users_arr={allUsers}
          onClose={() => {
            setPopupMode(null)
            setPopupInitial(null)
          }}
          onSaved={(saved) => {
            handleSavedFromPopup(saved)
          }}
        />
      ) : null}

      <DeleteModalBare
        open={deleteOpen}
        titlePreview={deleteTarget.title}
        idToDelete={deleteTarget.id}
        onClose={() => {
          setDeleteOpen(false)
          setDeleteTarget({ id: null, title: '' })
        }}
        afterDeletedOk={(id) => {
          setAllNotes((prev) => prev.filter((n) => n.id !== id))
          bumpRefresh((x) => x + 1)
        }}
      />

      {quickCreateOpen ? (
        <div style={overlayStyleDup1}>
          <div
            style={{
              width: 'min(520px, 94vw)',
              background: '#141824',
              border: '1px solid #2a3148',
              borderRadius: 12,
              padding: 20,
              boxShadow: '0 18px 50px rgba(0,0,0,0.45)',
            }}
          >
            <h3 style={{ marginTop: 0 }}>Quick create (duplicate form)</h3>
            {qcBusy ? <p className="tn-muted">Saving…</p> : null}
            {qcErr ? <p className="tn-error">{qcErr}</p> : null}
            <label className="tn-label">Title</label>
            <input
              className="tn-input"
              value={qcTitle}
              onChange={(e) => setQcTitle(e.target.value)}
            />
            <label className="tn-label">Body</label>
            <textarea
              className="tn-textarea"
              rows={5}
              value={qcBody}
              onChange={(e) => setQcBody(e.target.value)}
            />
            <label className="tn-label">Author</label>
            <select
              className="tn-select"
              value={qcUser}
              onChange={(e) => setQcUser(e.target.value)}
            >
              {allUsers.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.displayName}
                </option>
              ))}
            </select>
            <label className="tn-check" style={{ marginTop: 10 }}>
              <input type="checkbox" checked={qcFav} onChange={(e) => setQcFav(e.target.checked)} />
              Favorite
            </label>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 16 }}>
              <button
                type="button"
                className="tn-btn"
                disabled={qcBusy}
                onClick={() => {
                  setQuickCreateOpen(false)
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="tn-btn primary"
                disabled={qcBusy}
                onClick={async () => {
                  setQcBusy(true)
                  setQcErr(null)
                  try {
                    if (!qcTitle.trim()) {
                      setQcErr('Title required')
                      setQcBusy(false)
                      return
                    }
                    const saved = await postNewNote({
                      title: qcTitle.trim(),
                      body: qcBody,
                      userId: qcUser || allUsers[0]?.id,
                      isFavorite: qcFav,
                      updatedAt: new Date().toISOString(),
                    })
                    setAllNotes((prev) => [...prev, saved])
                    setQuickCreateOpen(false)
                    bumpRefresh((x) => x + 1)
                  } catch (e) {
                    setQcErr(e.message || 'save failed')
                  } finally {
                    setQcBusy(false)
                  }
                }}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
