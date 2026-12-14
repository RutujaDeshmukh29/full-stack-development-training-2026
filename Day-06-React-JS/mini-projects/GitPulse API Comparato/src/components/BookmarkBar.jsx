export default function BookmarkBar({
  bookmarks = [],
  onSelectBookmark,
  onRemoveBookmark,
  activeA = '',
  activeB = '',
}) {
  const normA = activeA.trim().toLowerCase();
  const normB = activeB.trim().toLowerCase();

  return (
    <section className="bookmark-strip" aria-label="Bookmarked developers">
      <div className="bookmark-strip-label">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l2.92 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.08-1.01L12 2z" />
        </svg>
        <span>Saved</span>
      </div>

      {bookmarks.length === 0 ? (
        <span className="bookmark-empty">
          Star any developer profile below to pin quick-load chips here.
        </span>
      ) : (
        <div className="bookmark-list">
          {bookmarks.map((item) => {
            const login = typeof item === 'string' ? item : item?.login || '';
            if (!login) return null;

            const avatarUrl = typeof item === 'object' && item ? item.avatar_url : null;
            const normLogin = login.toLowerCase();
            const isA = Boolean(normA && normLogin === normA);
            const isB = Boolean(normB && normLogin === normB);

            return (
              <div
                key={login}
                className={`bookmark-chip ${isA ? 'is-active-a' : ''} ${isB ? 'is-active-b' : ''}`}
              >
                <button
                  type="button"
                  className="bookmark-select"
                  onClick={() => onSelectBookmark?.(login)}
                  title={`Load @${login} into comparison`}
                >
                  {avatarUrl && (
                    <img src={avatarUrl} alt="" className="bookmark-avatar" loading="lazy" />
                  )}
                  <span className="bookmark-login">@{login}</span>
                  {isA && <span className="bookmark-slot-tag slot-a">A</span>}
                  {isB && <span className="bookmark-slot-tag slot-b">B</span>}
                </button>
                <button
                  type="button"
                  className="bookmark-remove"
                  onClick={() => onRemoveBookmark?.(login)}
                  aria-label={`Remove @${login} from bookmarks`}
                  title={`Remove @${login}`}
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
