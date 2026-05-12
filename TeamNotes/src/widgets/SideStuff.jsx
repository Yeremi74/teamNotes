export default function SideStuff(props) {
  const {
    users_arr,
    filterUserId,
    set_filter_user,
    onlyFavorites,
    set_only_favorites,
    allNotes_for_stats,
    onRefreshClick,
    loading_users,
    err_users,
  } = props

  const favCount = allNotes_for_stats.filter((x) => x.isFavorite).length

  return (
    <aside className="tn-sidebar">
      <div className="tn-side-block">
        <h3>Filters</h3>
        {loading_users ? (
          <p className="tn-muted">Loading users…</p>
        ) : err_users ? (
          <p className="tn-error">{String(err_users)}</p>
        ) : null}
        <label className="tn-label">Author</label>
        <select
          className="tn-select"
          value={filterUserId}
          onChange={(e) => set_filter_user(e.target.value)}
        >
          <option value="">Everyone</option>
          {users_arr.map((u) => (
            <option key={u.id} value={u.id}>
              {u.displayName}
            </option>
          ))}
        </select>
        <label className="tn-check">
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={(e) => set_only_favorites(e.target.checked)}
          />
          Favorites only
        </label>
      </div>
      <div className="tn-side-block">
        <h3>Workspace</h3>
        <p className="tn-muted">
          Favorites in workspace: <b>{favCount}</b>
        </p>
        <button type="button" className="tn-btn" onClick={() => onRefreshClick()}>
          Refresh data
        </button>
      </div>
      <div className="tn-side-block subtle">
        <p className="tn-tiny">
          Internal tool — do not paste customer PII into notes without approval.
        </p>
      </div>
    </aside>
  )
}
