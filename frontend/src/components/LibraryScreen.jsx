export default function LibraryScreen({ stories, storageError, onOpen, onRemove, onCreateStory }) {
  return (
    <section className="screen library-screen">
      <header className="library-screen__intro">
        <h1 className="md-headline-large">Сказки на полке</h1>
        <p>Здесь хранятся сказки, которые вы сохранили на этом устройстве.</p>
      </header>

      {storageError && (
        <p className="library-screen__notice" role="status">
          Не удалось прочитать сохранённые сказки. Возможно, браузер запретил доступ к хранилищу.
        </p>
      )}

      {!stories.length ? (
        <div className="library-empty">
          <svg className="library-empty__books" viewBox="0 0 96 76" aria-hidden="true">
            <path d="M15 16q0-8 9-8h57v18H24q-9 0-9-10Z" fill="#bd6048" stroke="#233049" strokeWidth="3" strokeLinejoin="round" />
            <path d="M15 16q5 4 11 2h48" fill="none" stroke="#f2d89e" strokeWidth="3" />
            <path d="M8 41q0-8 9-8h65v18H17q-9 0-9-10Z" fill="#64816f" stroke="#233049" strokeWidth="3" strokeLinejoin="round" />
            <path d="M8 41q5 4 11 2h54" fill="none" stroke="#f2d89e" strokeWidth="3" />
            <path d="M22 61h60v11H22q-9 0-9-5.5t9-5.5Z" fill="#e9b64e" stroke="#233049" strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <h2 className="md-title-large">На полке пока пусто</h2>
          <p>Откройте сказку и нажмите «Сохранить на полку».</p>
          <button type="button" className="md-button md-button--filled md-button--large md-state" onClick={onCreateStory}>
            Создать сказку
          </button>
        </div>
      ) : (
        <ul className="library-list">
          {stories.map((story) => {
            const hero = story.picks?.find((pick) => pick.slot === "kto")?.label ?? "Семейная сказка";
            const excerpt = story.chapters?.[0]?.[0] ?? story.story;
            return (
              <li className="library-book" key={story.code}>
                <button type="button" className="library-book__open md-state" onClick={() => onOpen(story)}>
                  <span className="library-book__mark" aria-hidden="true">✦</span>
                  <span className="library-book__content">
                    <span className="library-book__title">История про {hero}</span>
                    <span className="library-book__excerpt">{excerpt}</span>
                    <span className="library-book__date">
                      {story.savedAt ? new Date(story.savedAt).toLocaleDateString("ru-RU") : "Сохранённая сказка"}
                    </span>
                  </span>
                  <span className="library-book__arrow" aria-hidden="true">›</span>
                </button>
                <button
                  type="button"
                  className="md-icon-button md-state library-book__remove"
                  onClick={() => onRemove(story.code)}
                  aria-label={`Удалить сказку про ${hero}`}
                  title="Убрать с полки"
                >
                  <span className="md-icon" aria-hidden="true">close</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
