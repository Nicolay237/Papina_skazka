import illustration from "../assets/home-illustration.webp";

export default function HomeScreen({ onCreateStory, onChepukha, onLibrary }) {
  return (
    <section className="home-screen" aria-label="Главная">
      <div className="home-frame">
        <div
          className="home-artwork"
          role="img"
          aria-label="Папа с ребёнком читают сказку под одеялом. Рядом уснул кот."
          style={{ backgroundImage: `url(${illustration})` }}
        />
        <nav className="home-actions" aria-label="Разделы">
          <button type="button" className="home-action home-action--primary md-state" onClick={onCreateStory}>
            Создать сказку
          </button>
          <button type="button" className="home-action home-action--secondary md-state" onClick={onChepukha}>
            <span className="home-action__icon home-action__icon--paper" style={{ backgroundImage: `url(${illustration})` }} aria-hidden="true" />
            <span>Играть в чепуху</span>
          </button>
          <button type="button" className="home-action home-action--secondary md-state" onClick={onLibrary}>
            <span className="home-action__icon home-action__icon--books" style={{ backgroundImage: `url(${illustration})` }} aria-hidden="true" />
            <span>Моя библиотека</span>
          </button>
        </nav>
      </div>
    </section>
  );
}
