import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from '../common/Icon.jsx';
import useMediaQuery from '../../hooks/useMediaQuery.js';
import { useSite } from '../../cms/SiteContext.jsx';

const MOBILE_QUERY = '(max-width: 780px)';

export default function Header() {
  const { pathname } = useLocation();
  const { site, navigation } = useSite();
  const { contact, logo, headerCta } = site;
  const { servicesMenu, mainLinks } = navigation;
  const servicePaths = useMemo(
    () => new Set(servicesMenu.flatMap((item) => [item.to, ...(item.children || []).map((child) => child.to)])),
    [servicesMenu]
  );
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const servicesTriggerRef = useRef(null);
  const menuToggleRef = useRef(null);
  const closeTimer = useRef();

  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    setOpenSubmenu(null);
  }, []);

  // Close everything after navigating and when switching between mobile/desktop layouts.
  useEffect(closeAll, [pathname, isMobile, closeAll]);

  // Shadow under the sticky header once the page scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Click outside closes menus; Escape closes and returns focus.
  useEffect(() => {
    const onPointer = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) closeAll();
    };
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      if (servicesOpen) {
        setServicesOpen(false);
        setOpenSubmenu(null);
        servicesTriggerRef.current?.focus();
      } else if (menuOpen) {
        closeAll();
        menuToggleRef.current?.focus();
      }
    };
    document.addEventListener('click', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [closeAll, menuOpen, servicesOpen]);

  // Lock page scrolling behind the open mobile menu.
  useEffect(() => {
    document.body.classList.toggle('nav-locked', menuOpen && isMobile);
    return () => document.body.classList.remove('nav-locked');
  }, [menuOpen, isMobile]);

  const hoverOpen = () => {
    if (isMobile) return;
    clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const hoverClose = () => {
    if (isMobile) return;
    closeTimer.current = setTimeout(() => {
      setServicesOpen(false);
      setOpenSubmenu(null);
    }, 150);
  };

  const onSubmenuLinkClick = (event, label) => {
    // On touch/mobile the parent link toggles its submenu instead of navigating.
    if (!isMobile) return;
    event.preventDefault();
    setOpenSubmenu((current) => (current === label ? null : label));
  };

  const onTriggerKeyDown = (event) => {
    if (event.key !== 'ArrowDown') return;
    event.preventDefault();
    setServicesOpen(true);
    requestAnimationFrame(() => document.querySelector('#services-menu a')?.focus());
  };

  const servicesActive = servicePaths.has(pathname);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="top" ref={headerRef}>
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="SkyView Technology home">
          <img src={logo} width="206" height="60" alt="SkyView Technology" />
        </Link>

        <nav
          className={`main-navigation${menuOpen ? ' is-open' : ''}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Home
          </NavLink>

          <div className="nav-dropdown" onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
            <button
              ref={servicesTriggerRef}
              className={`nav-trigger${servicesActive ? ' active' : ''}`}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((open) => !open)}
              onKeyDown={onTriggerKeyDown}
            >
              Services <span className="down-chevron" aria-hidden="true" />
            </button>

            <div className="dropdown-menu" id="services-menu" hidden={!servicesOpen}>
              <ul className="services-nav-list">
                {servicesMenu.map((item) => {
                  const hasChildren = Boolean(item.children);
                  const isOpen = openSubmenu === item.label;
                  const isActive =
                    pathname === item.to || item.children?.some((child) => child.to === pathname);
                  const classes = ['services-nav-item'];
                  if (hasChildren) classes.push('has-submenu');
                  if (isOpen) classes.push('is-open');
                  if (isActive) classes.push('is-active');

                  return (
                    <li className={classes.join(' ')} key={item.label}>
                      <Link
                        to={item.to}
                        className="services-nav-link"
                        aria-haspopup={hasChildren || undefined}
                        aria-expanded={hasChildren ? isOpen : undefined}
                        onClick={hasChildren ? (event) => onSubmenuLinkClick(event, item.label) : undefined}
                      >
                        <span>{item.label}</span>
                        {hasChildren && <Icon name="chevronDown" className="submenu-arrow" />}
                      </Link>
                      {hasChildren && (
                        <ul className="services-submenu" aria-label={item.label}>
                          {item.children.map((child) => (
                            <li key={child.label}>
                              <NavLink to={child.to} className={({ isActive: a }) => (a ? 'active' : undefined)}>
                                {child.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {mainLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? 'active' : undefined)}>
              {link.label}
            </NavLink>
          ))}

          {/* The phone number has no room in the small-screen header bar, so the drawer repeats it. */}
          <div className="mobile-nav-actions">
            <a className="phone-link" href={contact.phoneHref}>
              <Icon name="phone" />
              <span>{contact.phoneDisplay}</span>
            </a>
          </div>
        </nav>

        <div className="header-actions">
          <a className="phone-link" href={contact.phoneHref}>
            <Icon name="phone" />
            <span>{contact.phoneDisplay}</span>
          </a>
          <Link className="button button-navy header-cta" to={headerCta.to}>
            {headerCta.label} <Icon name="arrow" />
          </Link>
        </div>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => {
            setMenuOpen((open) => !open);
            setServicesOpen(false);
            setOpenSubmenu(null);
          }}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
