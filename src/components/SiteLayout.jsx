import { imageUrl } from '../utils/assets';

import React from 'react';
import { useLocation } from 'react-router-dom';
import { TranslatedMarkup, useLanguage } from '../i18n/Language';
import ta from '../i18n/ta.json';

export function SiteHeader() {
  const { language, setLanguage } = useLanguage();
  const location = useLocation();

  const [menu, setMenu] = React.useState(false);
  const [programme, setProgramme] = React.useState(false);

  const mastheadRef = React.useRef(null);
  const isProgrammePage = ['/contests', '/showcase', '/expo', '/roundtable']
    .includes(location.pathname);
  const isCurrentPage = path => location.pathname === path;

  React.useEffect(() => {
    const isHome = location.pathname === '/';

    document.body.classList.toggle('home', isHome);

    const updateScrollState = () => {
      mastheadRef.current?.classList.toggle(
        'scrolled',
        window.scrollY > 24
      );
    };

    updateScrollState();

    window.addEventListener('scroll', updateScrollState, {
      passive: true
    });

    return () => {
      window.removeEventListener('scroll', updateScrollState);
      document.body.classList.remove('home');
    };
  }, [location.pathname]);

  React.useEffect(() => {
    setMenu(false);
    setProgramme(false);
  }, [location.pathname]);

  React.useEffect(() => {
    const countdown = document.querySelector('[data-countdown]');
    if (!countdown) return;

    const target = Date.parse(countdown.getAttribute('data-target') || '');
    if (!Number.isFinite(target)) {
      console.error('Countdown is missing a valid opening date.');
      return;
    }

    const updateCountdown = () => {
      const remaining = Math.max(0, target - Date.now());
      const values = {
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining % 86400000) / 3600000),
        minutes: Math.floor((remaining % 3600000) / 60000),
        seconds: Math.floor((remaining % 60000) / 1000)
      };

      for (const [unit, value] of Object.entries(values)) {
        const element = countdown.querySelector(`[data-countdown-${unit}]`);
        if (element) element.textContent = String(value).padStart(2, '0');
      }

      if (remaining === 0) {
        const label = countdown.querySelector('[data-countdown-label]');
        if (label) {
          label.textContent = language === 'ta'
            ? ta['Event has started']
            : 'Event has started';
        }
      }
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, [language, location.pathname]);

  const closeMenus = () => {
    setMenu(false);
    setProgramme(false);
  };

  return (
    <TranslatedMarkup>
    <div className="masthead" ref={mastheadRef}>
      <header className="site-header">
        <div className="wrap header-inner">

          {/* Brand */}
          <a className="brand" href="#/" onClick={closeMenus}>
            <img
              className="brand-mark"
              src={imageUrl("mark.svg")}
              alt=""
              width="44"
              height="44"
            />

            <span className="brand-text">
              <strong>Clean Tamil Nadu</strong>
              <em>Confluence 2027</em>
            </span>
          </a>

          {/* Mobile Menu Button */}
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menu}
            aria-controls="site-nav"
            onClick={() => setMenu(value => !value)}
          >
            <span
              className="nav-toggle-bars"
              aria-hidden="true"
            ></span>

            <span className="sr-only">Menu</span>
          </button>

          {/* Navigation */}
          <nav
            id="site-nav"
            className={'site-nav' + (menu ? ' is-open' : '')}
            aria-label="Primary"
          >
            <a href="#/" aria-current={isCurrentPage('/') ? 'page' : undefined} onClick={closeMenus}>Home</a>

            <a href="#/about" aria-current={isCurrentPage('/about') ? 'page' : undefined} onClick={closeMenus}>About</a>

            <a href="#/agenda" aria-current={isCurrentPage('/agenda') ? 'page' : undefined} onClick={closeMenus}>Agenda</a>

            <a href="#/speakers" aria-current={isCurrentPage('/speakers') ? 'page' : undefined} onClick={closeMenus}>Speakers</a>

            {/* Programme Dropdown */}
            <div className={'nav-drop' + (programme ? ' open' : '')}>
              <button
                className={'nav-drop-btn' + (isProgrammePage ? ' is-current' : '')}
                type="button"
                aria-expanded={programme}
                onClick={() => setProgramme(value => !value)}
              >
                Programme
              </button>

              <div
                className={
                  'nav-drop-panel' +
                  (programme ? ' is-open' : '')
                }
              >
                <a href="#/contests" aria-current={isCurrentPage('/contests') ? 'page' : undefined} onClick={closeMenus}>
                  Contests
                </a>

                <a href="#/showcase" aria-current={isCurrentPage('/showcase') ? 'page' : undefined} onClick={closeMenus}>
                  Innovation Showcase
                </a>

                <a href="#/expo" aria-current={isCurrentPage('/expo') ? 'page' : undefined} onClick={closeMenus}>
                  Green Expo
                </a>

                <a href="#/roundtable" aria-current={isCurrentPage('/roundtable') ? 'page' : undefined} onClick={closeMenus}>
                  Roundtable
                </a>
              </div>
            </div>

            <a href="#/partners" aria-current={isCurrentPage('/partners') ? 'page' : undefined} onClick={closeMenus}>
              Partners
            </a>

            <a href="#/venue" aria-current={isCurrentPage('/venue') ? 'page' : undefined} onClick={closeMenus}>
              Venue &amp; Travel
            </a>

            <a
              className="btn btn-gold btn-sm nav-register"
              href="#/register"
              aria-current={isCurrentPage('/register') ? 'page' : undefined}
              onClick={closeMenus}
            >
              Register
            </a>
          </nav>

          {/* Language Switch */}
          <div
            className="lang-switch"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              className={language === 'en' ? 'is-active' : ''}
              aria-pressed={language === 'en'}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>

            <button
              type="button"
              className={language === 'ta' ? 'is-active' : ''}
              aria-pressed={language === 'ta'}
              onClick={() => setLanguage('ta')}
            >
              தமிழ்
            </button>
          </div>

        </div>
      </header>
    </div>
    </TranslatedMarkup>
  );
}


export function SiteFooter() {
  return (
    <TranslatedMarkup>
    <footer className="site-footer">

      <div className="wrap footer-grid">

        {/* Footer Brand */}
        <div>
          <a className="brand brand-footer" href="#/">
            <img
              className="brand-mark"
              src={imageUrl("mark.svg")}
              alt=""
              width="44"
              height="44"
            />

            <span className="brand-text">
              <strong>Clean Tamil Nadu</strong>
              <em>Confluence 2027</em>
            </span>
          </a>

          <p>
            A district-hosted gathering for cleanliness,
            sustainable communities and practical green ideas,
            set in Kanniyakumari.
          </p>
        </div>

        {/* Explore */}
        <div>
          <h2>Explore</h2>

          <a href="#/about">About</a>
          <a href="#/agenda">Agenda</a>
          <a href="#/speakers">Speakers</a>
          <a href="#/partners">Partners</a>
          <a href="#/venue">Venue &amp; Travel</a>
        </div>

        {/* Programme */}
        <div>
          <h2>Programme</h2>

          <a href="#/contests">Contests</a>
          <a href="#/showcase">Innovation Showcase</a>
          <a href="#/expo">Green Expo</a>
          <a href="#/roundtable">Roundtable</a>
        </div>

        {/* Event Desk */}
        <div>
          <h2>Event desk</h2>

          <a href="#/register">Registration</a>
          <a href="#/checkin">Check-in</a>
          <a href="#/admin">Admin dashboard</a>

          <p className="fine">
            Registration and check-in details are saved locally
            in this browser and are not submitted to event organizers.
          </p>
        </div>

      </div>

      {/* Footer Bottom */}
      <div className="wrap footer-base">

        <p>
          Clean Tamil Nadu Confluence 2027 · Rohini College of
          Engineering &amp; Technology, Junction, Kanyakumari Main
          Road, near Anjugramam, Palkulam, Anjugramam,
          Tamil Nadu 629401, India · 29–30 January 2027
        </p>

        <p>
          © <span data-year="">2027</span> · Opens at 9:00 AM IST ·
          Programme details, venue hall, speakers and partners
          will be announced as confirmed
        </p>

      </div>

    </footer>
    </TranslatedMarkup>
  );
}
