import Link from "next/link";
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link className="brand" href="/" aria-label="KoreDigital — на главную">
          <img
            src="/koredigital-mark.svg"
            alt=""
            width={24}
            height={29}
            className="brand-mark"
          />
          <span className="brand-name" translate="no">
            KoreDigital
          </span>
        </Link>

        <nav className="footer-nav" aria-label="Разделы сайта">
          <Link href="/">Главная</Link>
          <Link href="/auto">Автобизнес</Link>
          <Link href="/projects">Проекты</Link>
        </nav>

        <span className="footer-copy">© 2026 KoreDigital</span>
      </div>
    </footer>
  );
}
