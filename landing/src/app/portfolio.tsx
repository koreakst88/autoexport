import styles from "./studio.module.css";

const projects = [
  { id: "prigon", name: "Честный пригон", type: "Сайт · Автобизнес", detail: "Каталог автомобилей из-за рубежа и заявки на подбор.", href: "https://chestnyprigon.com", mobile: false },
  { id: "brils", name: "BRILS", type: "Сайт · Косметика", detail: "Коллекция корейской косметики и предложения для оптовых партнёров.", href: "https://brils.kr", mobile: false },
  { id: "shine-beauty", name: "Shine Beauty", type: "Приложение в Telegram · Красота", detail: "Онлайн-запись на услуги салона красоты.", href: "https://t.me/shine_beauty_bot", mobile: true },
  { id: "virazh", name: "Автошкола «Вираж»", type: "Приложение в Telegram · Обучение", detail: "Приложение для учеников автошколы.", href: "https://t.me/virazh_school_bot", mobile: true },
];

export default function Portfolio() {
  return (
    <section id="works" className={styles.works}>
      <h2>Избранные проекты</h2>
      <p>Часть моих работ в разных нишах.</p>
      <div className={styles.grid}>
        {projects.map(project => (
          <a className={styles.card} key={project.id} href={project.href} target="_blank" rel="noopener noreferrer">
            <div className={project.mobile ? styles.mobile : styles.desktop}>
              <img src={project.mobile ? `/mockups/telegram/${project.id}.png` : `/work/${project.id}.jpg`} alt={`${project.name} · ${project.mobile ? "экран приложения в Telegram" : "экран сайта"}`} loading="lazy" />
            </div>
            <div className={styles.copy}>
              <small>{project.type}</small>
              <h3>{project.name}</h3>
              <p>{project.detail}</p>
              <span>{project.mobile ? "Открыть в Telegram" : "Открыть сайт"} ↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
