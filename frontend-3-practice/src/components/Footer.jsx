import iconLocation from "../images/icon-location.svg";
import iconPhone from "../images/icon-phone.svg";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="footer-brand" href="#">
          BARBER
        </a>

        <div className="footer-contacts">
          <div className="footer-contact">
            <img
              className="footer-icon"
              src={iconLocation}
              alt=""
              width="16"
              height="16"
            />
            <span>ул. Примерная, 15, Москва</span>
          </div>
          <div className="footer-contact">
            <img
              className="footer-icon"
              src={iconPhone}
              alt=""
              width="16"
              height="16"
            />
            <a href="tel:+79991234567">+7 (999) 123-45-67</a>
          </div>
        </div>

        <div className="footer-meta">
          <p>© 2026 BARBER. Все права защищены.</p>
          <p className="footer-legal">
            Политика конфиденциальности · Публичная оферта
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
