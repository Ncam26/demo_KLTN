import { Menu, UserRound, Zap } from 'lucide-react';

const links = [
  ['home', 'Trang chủ'],
  ['booking', 'Đặt sân'],
  ['bookings', 'Lịch của tôi'],
  ['profile', 'Tài khoản'],
];

export function UserHeader({
  page,
  setPage,
  openAuth,
  mobileOpen,
  setMobileOpen,
  isUser,
  logout,
}) {
  function changePage(nextPage) {
    setPage(nextPage);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <header className="topbar">
      <button className="brand" onClick={() => changePage('home')}>
        <span>
          <Zap size={17} fill="currentColor" />
        </span>
        SÂN MINH TIẾN
      </button>

      <nav>
        {links.map(([key, label]) => (
          <button
            key={key}
            className={page === key ? 'active' : ''}
            onClick={() => changePage(key)}
          >
            {label}
          </button>
        ))}
      </nav>

      {isUser ? (
        <button className="user-button" onClick={logout}>
          <UserRound size={17} /> Minh Anh
        </button>
      ) : (
        <button className="avatar" onClick={openAuth} aria-label="Đăng nhập">
          <UserRound size={18} />
        </button>
      )}

      <button
        className="menu-button"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <Menu />
      </button>

      {mobileOpen && (
        <div className="mobile-menu">
          {links.map(([key, label]) => (
            <button key={key} onClick={() => changePage(key)}>
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
