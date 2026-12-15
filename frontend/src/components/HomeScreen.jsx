import illustration from "../assets/home-illustration.webp";

function PaperFace() {
  return (
    <svg viewBox="0 0 64 48" aria-hidden="true" className="home-action__icon home-action__icon--paper">
      <path d="M13 8 51 9 49 40 14 39Z" fill="#f2d89e" stroke="#21324c" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="m14 8 8-5 36 2-7 5" fill="#f7e9c8" stroke="#21324c" strokeWidth="2" strokeLinejoin="round" />
      <path d="m22 13-7-5m36 1 7-4" fill="none" stroke="#21324c" strokeWidth="2" strokeLinecap="round" />
      <path d="m24 19 5 3m12-3-5 3M27 31q7 8 14 0" fill="none" stroke="#21324c" strokeWidth="2.5" strokeLinecap="round" />
      <path d="m8 18-4-3m5 10-5-1m46-9 5-4m-3 13 5-2" fill="none" stroke="#b45b47" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Books() {
  return (
    <svg viewBox="0 0 64 48" aria-hidden="true" className="home-action__icon home-action__icon--books">
      <path d="M15 10q0-5 5-5h32v11H20q-5 0-5-6Z" fill="#bd6048" stroke="#21324c" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M15 10q3 3 7 1h27" fill="none" stroke="#f2d89e" strokeWidth="2" />
      <path d="M10 26q0-5 5-5h36v11H15q-5 0-5-6Z" fill="#64816f" stroke="#21324c" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M10 26q3 3 7 1h29" fill="none" stroke="#f2d89e" strokeWidth="2" />
      <path d="M18 37h34v7H18q-5 0-5-3.5t5-3.5Z" fill="#e9b64e" stroke="#21324c" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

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
            <PaperFace />
            <span>Играть в чепуху</span>
          </button>
          <button type="button" className="home-action home-action--secondary md-state" onClick={onLibrary}>
            <Books />
            <span>Моя библиотека</span>
          </button>
        </nav>
      </div>
    </section>
  );
}
