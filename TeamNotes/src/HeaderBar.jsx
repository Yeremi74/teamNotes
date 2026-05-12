// was HeaderBar.js — tooling required .jsx for JSX parse in this Vite setup

export default function HeaderBar(props) {
  const {
    appTitleText,
    searchInput,
    setSearchInput,
    gridOrList,
    setGridOrList,
    notesCount_display,
    onClickNewNoteButton,
    loadingFlag,
  } = props

  return (
    <header className="tn-header">
      <div className="tn-header-left">
        <h1 className="tn-title">{appTitleText}</h1>
        <span className="tn-subtle">
          {loadingFlag ? 'loading…' : `${notesCount_display} notes visible`}
        </span>
      </div>
      <div className="tn-header-mid">
        <input
          className="tn-input tn-search"
          placeholder="Search notes…"
          value={searchInput}
          onChange={(e) => {
            setSearchInput(e.target.value)
          }}
        />
      </div>
      <div className="tn-header-right">
        <div className="tn-toggle">
          <button
            type="button"
            className={gridOrList === 'grid' ? 'tn-btn active' : 'tn-btn'}
            onClick={() => setGridOrList('grid')}
          >
            Grid
          </button>
          <button
            type="button"
            className={gridOrList === 'list' ? 'tn-btn active' : 'tn-btn'}
            onClick={() => setGridOrList('list')}
          >
            List
          </button>
        </div>
        <button type="button" className="tn-btn primary" onClick={onClickNewNoteButton}>
          + New note
        </button>
      </div>
    </header>
  )
}
