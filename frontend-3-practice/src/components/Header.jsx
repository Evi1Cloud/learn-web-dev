function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#">
        BARBER
      </a>
      <nav className="topbar-nav" aria-label="Главное меню">
        <a className="topbar-link" href="#">
          Главная
        </a>
        <a className="topbar-link" href="#">
          Услуги
        </a>
        <a className="topbar-link" href="#">
          О нас
        </a>
        <a className="topbar-link" href="#">
          Контакты
        </a>
      </nav>
    </header>
  );
}

export default Header;
