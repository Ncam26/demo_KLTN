import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  BarChart3,
  BellRing,
  Bot,
  Building2,
  CalendarCheck2,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  FileBarChart,
  Heart,
  LayoutDashboard,
  MapPin,
  Menu,
  Plus,
  Search,
  Sparkles,
  Star,
  UserRound,
  Users,
  X,
  Zap,
} from 'lucide-react';
import './styles.css';

const courts = [
  {
    id: 1,
    name: 'Sân Minh Tiến',
    area: 'Quận 7, TP. Hồ Chí Minh',
    price: 85000,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1626224583764-847ea6d7f3b3?auto=format&fit=crop&w=900&q=80',
    status: 'Hoạt động',
  },
  {
    id: 2,
    name: 'VietSmash Badminton',
    area: 'Quận 4, TP. Hồ Chí Minh',
    price: 100000,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1593341646782-e0b495cff86d?auto=format&fit=crop&w=900&q=80',
    status: 'Hoạt động',
  },
  {
    id: 3,
    name: 'Tân Phú Sports Center',
    area: 'Tân Phú, TP. Hồ Chí Minh',
    price: 70000,
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1594736797933-d0dc4d63e7f1?auto=format&fit=crop&w=900&q=80',
    status: 'Bảo trì',
  },
];

const days = [
  'Hôm nay\n14 Th8',
  'Ngày mai\n15 Th8',
  'Thứ Bảy\n16 Th8',
  'Chủ Nhật\n17 Th8',
];
const times = ['06:00', '07:30', '09:00', '17:00', '18:30', '20:00'];

export function App() {
  const [role, setRole] = useState('guest');
  const [userPage, setUserPage] = useState('home');
  const [adminPage, setAdminPage] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [search, setSearch] = useState('');
  const [court, setCourt] = useState(courts[0]);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('18:30');
  const [favorites, setFavorites] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [notice, setNotice] = useState('');

  const filteredCourts = useMemo(
    () =>
      courts.filter((item) =>
        `${item.name} ${item.area}`.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  function showNotice(text) {
    setNotice(text);
    setTimeout(() => setNotice(''), 3000);
  }

  function selectCourt(item) {
    setCourt(item);
    setUserPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function addBooking() {
    const newBooking = {
      id: Date.now(),
      court: court.name,
      day: days[day].replace('\n', ', '),
      time,
      price: court.price,
      status: 'Đã xác nhận',
    };

    setBookings([newBooking, ...bookings]);
    showNotice('Đặt sân thành công. Nhắc lịch sẽ được gửi trước giờ chơi.');
  }

  function login(nextRole) {
    setRole(nextRole);
    setAuthOpen(false);
    showNotice(
      nextRole === 'admin' ? 'Đã vào trang quản trị.' : 'Đăng nhập thành công.'
    );
  }

  if (role === 'admin') {
    return (
      <AdminApp
        adminPage={adminPage}
        setAdminPage={setAdminPage}
        logout={() => setRole('guest')}
        showNotice={showNotice}
      />
    );
  }

  return (
    <>
      <UserHeader
        page={userPage}
        setPage={setUserPage}
        openAuth={() => setAuthOpen(true)}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        isUser={role === 'user'}
        logout={() => setRole('guest')}
      />

      {userPage === 'home' && (
        <HomePage
          search={search}
          setSearch={setSearch}
          courts={filteredCourts}
          selectCourt={selectCourt}
          favorites={favorites}
          setFavorites={setFavorites}
        />
      )}
      {userPage === 'booking' && (
        <BookingPage
          court={court}
          setCourt={setCourt}
          day={day}
          setDay={setDay}
          time={time}
          setTime={setTime}
          addBooking={addBooking}
        />
      )}
      {userPage === 'bookings' && (
        <MyBookings bookings={bookings} setPage={setUserPage} />
      )}
      {userPage === 'profile' && (
        <Profile
          isUser={role === 'user'}
          openAuth={() => setAuthOpen(true)}
        />
      )}

      {notice && (
        <div className="toast">
          <Check size={16} /> {notice}
        </div>
      )}
      {authOpen && (
        <AuthModal
          mode={authMode}
          setMode={setAuthMode}
          login={login}
          close={() => setAuthOpen(false)}
        />
      )}
    </>
  );
}

function UserHeader({
  page,
  setPage,
  openAuth,
  mobileOpen,
  setMobileOpen,
  isUser,
  logout,
}) {
  const links = [
    ['home', 'Trang chủ'],
    ['booking', 'Đặt sân'],
    ['bookings', 'Lịch của tôi'],
    ['profile', 'Tài khoản'],
  ];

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
        <button
          className="avatar"
          onClick={openAuth}
          aria-label="Đăng nhập"
        >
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

function HomePage({
  search,
  setSearch,
  courts,
  selectCourt,
  favorites,
  setFavorites,
}) {
  function toggleFavorite(id) {
    setFavorites(
      favorites.includes(id)
        ? favorites.filter((item) => item !== id)
        : [...favorites, id]
    );
  }

  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">
            <Sparkles size={14} /> HỆ THỐNG ĐẶT SÂN CẦU LÔNG THÔNG MINH
          </p>
          <h1>
            Đặt sân dễ hơn.<br />
            <em>Chơi vui hơn.</em>
          </h1>
          <p className="hero-copy">
            Tìm sân, xem lịch trống và nhận gợi ý khung giờ phù hợp bằng AI chỉ trong vài phút.
          </p>
          <div className="search-box">
            <Search size={20} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Nhập tên sân hoặc khu vực"
            />
            <button
              onClick={() =>
                document
                  .getElementById('court-list')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Tìm sân
            </button>
          </div>
          <div className="quick-info">
            <span>
              <b>500+</b> sân đối tác
            </span>
            <span>
              <b>10.000+</b> lượt đặt mỗi tháng
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="floating-pill first">
            <Star size={15} fill="currentColor" /> 4.8 đánh giá
          </div>
          <div className="floating-pill second">
            <BellRing size={15} /> Có nhắc lịch tự động
          </div>
          <div className="shuttle">✦</div>
          <div className="mini-court">
            <div className="court-line one" />
            <div className="court-line two" />
            <div className="court-line three" />
            <span>
              READY<br />
              TO PLAY
            </span>
          </div>
        </div>
      </section>

      <section className="ai-box">
        <div className="ai-icon">
          <Bot size={25} />
        </div>
        <div>
          <p className="eyebrow green">GỢI Ý THÔNG MINH</p>
          <h2>AI gợi ý giờ chơi phù hợp</h2>
          <p>
            Dựa vào lịch sử đặt sân và thời gian rảnh của bạn, hệ thống đề xuất:{' '}
            <b>18:30 – 19:30 tại Sân Minh Tiến.</b>
          </p>
        </div>
        <button onClick={() => selectCourt(courts[0] || courts[0])}>
          Xem gợi ý <ChevronRight size={16} />
        </button>
      </section>

      <section className="court-section" id="court-list">
        <div className="section-heading">
          <div>
            <p className="eyebrow green">SÂN NỔI BẬT</p>
            <h2>Chọn sân hợp gu của bạn</h2>
          </div>
          <p>{courts.length} sân đang hiển thị</p>
        </div>
        <div className="court-grid">
          {courts.map((item) => (
            <CourtCard
              key={item.id}
              court={item}
              selectCourt={selectCourt}
              favorite={favorites.includes(item.id)}
              toggleFavorite={toggleFavorite}
            />
          ))}
        </div>
        {!courts.length && (
          <p className="no-result">
            Không tìm thấy sân phù hợp. Bạn thử tên khu vực khác nhé.
          </p>
        )}
      </section>

      <section className="how-it-works">
        <div>
          <p className="eyebrow light">NHANH, GỌN, DỄ</p>
          <h2>3 bước để vào sân</h2>
          <p>Không cần gọi điện, không cần chờ đợi.</p>
        </div>
        <div className="steps">
          {[
            [Search, 'Tìm sân', 'Xem sân gần bạn và mức giá.'],
            [CalendarDays, 'Chọn giờ', 'Xem lịch trống và chọn khung giờ.'],
            [
              BellRing,
              'Nhận nhắc lịch',
              'Hệ thống gửi nhắc lịch trước giờ chơi.',
            ],
          ].map(([Icon, title, text], index) => (
            <article key={title}>
              <b>0{index + 1}</b>
              <Icon />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function CourtCard({ court, selectCourt, favorite, toggleFavorite }) {
  return (
    <article className="court-card">
      <div className="image-wrap">
        <img src={court.image} alt={court.name} />
        <span className="distance">
          <MapPin size={13} /> {court.area.split(',')[0]}
        </span>
        <button
          className={favorite ? 'heart liked' : 'heart'}
          onClick={() => toggleFavorite(court.id)}
        >
          <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="court-info">
        <div className="rating">
          <Star size={14} fill="currentColor" /> {court.rating}{' '}
          <span>(125 lượt)</span>
        </div>
        <h3>{court.name}</h3>
        <p>
          <MapPin size={15} /> {court.area}
        </p>
        <div className="tags">
          <span>Giữ xe</span>
          <span>Phòng thay đồ</span>
        </div>
        <div className="card-bottom">
          <strong>
            {court.price.toLocaleString('vi-VN')}đ <small>/ giờ</small>
          </strong>
          <button onClick={() => selectCourt(court)}>
            Đặt sân <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}

function BookingPage({
  court,
  setCourt,
  day,
  setDay,
  time,
  setTime,
  addBooking,
}) {
  return (
    <main className="page">
      <div className="page-label">
        TRANG CHỦ <ChevronRight size={13} /> ĐẶT SÂN
      </div>
      <div className="page-title">
        <div>
          <p className="eyebrow green">ĐẶT SÂN ONLINE</p>
          <h1>Chọn lịch chơi của bạn</h1>
        </div>
        <span>⚡ Xác nhận trong vài giây</span>
      </div>

      <div className="booking-layout">
        <aside className="court-list">
          {courts.map((item) => (
            <button
              key={item.id}
              className={court.id === item.id ? 'selected' : ''}
              onClick={() => setCourt(item)}
            >
              <img src={item.image} alt="" />
              <span>
                <b>{item.name}</b>
                <small>
                  <MapPin size={12} /> {item.area.split(',')[0]}
                </small>
                <strong>{item.price.toLocaleString('vi-VN')}đ/giờ</strong>
              </span>
            </button>
          ))}
        </aside>

        <section className="booking-card">
          <div className="booking-cover">
            <img src={court.image} alt={court.name} />
            <span>Được yêu thích</span>
          </div>
          <div className="booking-title">
            <div>
              <h2>{court.name}</h2>
              <p>
                <MapPin size={15} /> {court.area}
              </p>
            </div>
            <div className="rating">
              <Star size={14} fill="currentColor" /> {court.rating}
            </div>
          </div>

          <h3>Chọn ngày</h3>
          <div className="days">
            {days.map((item, index) => (
              <button
                key={item}
                onClick={() => setDay(index)}
                className={day === index ? 'chosen' : ''}
              >
                {item.split('\n').map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </button>
            ))}
          </div>

          <h3>Chọn khung giờ</h3>
          <div className="times">
            {times.map((item) => (
              <button
                key={item}
                className={time === item ? 'chosen' : ''}
                onClick={() => setTime(item)}
              >
                <Clock3 size={15} />
                {item}
              </button>
            ))}
          </div>

          <div className="summary">
            <div>
              <span>Thời gian đã chọn</span>
              <b>
                {days[day].replace('\n', ', ')} · {time}
              </b>
            </div>
            <strong>{court.price.toLocaleString('vi-VN')}đ</strong>
            <button onClick={addBooking}>
              Xác nhận đặt sân <ChevronRight size={16} />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}

function MyBookings({ bookings, setPage }) {
  return (
    <main className="page">
      <div className="page-title">
        <div>
          <p className="eyebrow green">LỊCH CỦA BẠN</p>
          <h1>Lịch đặt sân</h1>
        </div>
      </div>

      {bookings.length ? (
        <div className="booking-history">
          {bookings.map((item) => (
            <article key={item.id}>
              <div className="calendar-icon">
                <CalendarCheck2 size={23} />
              </div>
              <div>
                <b>{item.court}</b>
                <p>
                  {item.day} · {item.time}
                </p>
              </div>
              <span>{item.status}</span>
              <strong>{item.price.toLocaleString('vi-VN')}đ</strong>
            </article>
          ))}
        </div>
      ) : (
        <section className="empty">
          <div className="empty-icon">
            <CalendarDays size={33} />
          </div>
          <h2>Chưa có lịch đặt nào</h2>
          <p>Hãy chọn một sân thật ưng ý cho trận đấu tiếp theo.</p>
          <button onClick={() => setPage('booking')}>
            Tìm sân ngay <ChevronRight size={16} />
          </button>
        </section>
      )}
    </main>
  );
}

function Profile({ isUser, openAuth }) {
  return (
    <main className="page">
      <div className="page-title">
        <div>
          <p className="eyebrow green">TÀI KHOẢN</p>
          <h1>Thông tin cá nhân</h1>
        </div>
      </div>

      <section className="profile">
        <div className="profile-avatar">
          <UserRound size={31} />
        </div>
        <div>
          <h2>{isUser ? 'Nguyễn Minh Anh' : 'Khách chơi sân'}</h2>
          <p>
            {isUser
              ? 'minhanh@example.com · Khách hàng thân thiết'
              : 'Đăng nhập để lưu sân yêu thích và xem lịch đặt.'}
          </p>
        </div>
        {!isUser && <button onClick={openAuth}>Đăng nhập</button>}
      </section>

      <section className="reminder-card">
        <BellRing size={22} />
        <div>
          <h3>Nhắc lịch tự động</h3>
          <p>
            Chúng tôi sẽ gửi thông báo trước giờ chơi 30 phút qua email hoặc SMS.
          </p>
        </div>
        <span>Đang bật</span>
      </section>
    </main>
  );
}

function AuthModal({ mode, setMode, login, close }) {
  const [show, setShow] = useState(false);
  const [loginRole, setLoginRole] = useState('user');

  return (
    <div className="overlay">
      <section className="auth-modal" role="dialog" aria-modal="true">
        <button className="close" onClick={close}>
          <X size={18} />
        </button>

        <div className="auth-art">
          <span>
            <Zap size={21} fill="currentColor" />
          </span>
          <p>WELCOME TO</p>
          <h2>SÂN MINH TIẾN</h2>
          <div className="auth-ball">✦</div>
          <small>Đặt sân dễ hơn mỗi ngày</small>
        </div>

        <div className="auth-form">
          <div className="auth-tabs">
            <button
              className={mode === 'login' ? 'selected' : ''}
              onClick={() => setMode('login')}
            >
              Đăng nhập
            </button>
            <button
              className={mode === 'register' ? 'selected' : ''}
              onClick={() => setMode('register')}
            >
              Đăng ký
            </button>
          </div>

          <h2>
            {mode === 'login' ? 'Chào mừng trở lại!' : 'Tạo tài khoản mới'}
          </h2>
          <p>
            {mode === 'login'
              ? 'Đăng nhập để tiếp tục đặt sân.'
              : 'Sẵn sàng cho trận đấu tiếp theo?'}
          </p>

          {mode === 'login' && (
            <div className="role-choice">
              <button
                className={loginRole === 'user' ? 'selected' : ''}
                onClick={() => setLoginRole('user')}
              >
                Người dùng
              </button>
              <button
                className={loginRole === 'admin' ? 'selected' : ''}
                onClick={() => setLoginRole('admin')}
              >
                Quản trị viên
              </button>
            </div>
          )}

          {mode === 'register' && (
            <label>
              Họ và tên
              <input placeholder="Nguyễn Văn A" />
            </label>
          )}

          <label>
            Email
            <input type="email" placeholder="email@example.com" />
          </label>

          <label>
            Mật khẩu
            <div className="password">
              <input
                type={show ? 'text' : 'password'}
                placeholder="Tối thiểu 6 ký tự"
              />
              <button onClick={() => setShow(!show)}>
                {show ? 'Ẩn' : 'Hiện'}
              </button>
            </div>
          </label>

          {mode === 'login' && (
            <div className="form-options">
              <label>
                <input type="checkbox" /> Ghi nhớ tôi
              </label>
              <a href="#forgot">Quên mật khẩu?</a>
            </div>
          )}

          {mode === 'register' && (
            <label className="terms">
              <input type="checkbox" /> Tôi đồng ý với điều khoản
            </label>
          )}

          <button
            className="submit"
            onClick={() => login(mode === 'login' ? loginRole : 'user')}
          >
            {mode === 'login' ? 'Đăng nhập demo' : 'Tạo tài khoản'}
          </button>
        </div>
      </section>
    </div>
  );
}

function AdminApp({ adminPage, setAdminPage, logout, showNotice }) {
  const menus = [
    ['dashboard', LayoutDashboard, 'Tổng quan'],
    ['courts', Building2, 'Quản lý sân'],
    ['bookings', CalendarDays, 'Lịch đặt sân'],
    ['customers', Users, 'Khách hàng'],
    ['reports', FileBarChart, 'Báo cáo thống kê'],
  ];

  return (
    <div className="admin-app">
      <aside className="admin-sidebar">
        <button className="brand">
          <span>
            <Zap size={17} fill="currentColor" />
          </span>
          SÂN MINH TIẾN
        </button>
        <p>QUẢN TRỊ HỆ THỐNG</p>
        {menus.map(([key, Icon, label]) => (
          <button
            className={adminPage === key ? 'active' : ''}
            onClick={() => setAdminPage(key)}
            key={key}
          >
            <Icon size={18} /> {label}
          </button>
        ))}
        <button className="logout" onClick={logout}>
          <UserRound size={18} /> Về trang người dùng
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-top">
          <div>
            <p>Xin chào,</p>
            <h1>Quản trị viên</h1>
          </div>
          <div>
            <button>
              <BellRing size={19} />
              <span>3</span>
            </button>
            <div className="admin-avatar">A</div>
          </div>
        </header>

        {adminPage === 'dashboard' && (
          <AdminDashboard setAdminPage={setAdminPage} />
        )}
        {adminPage === 'courts' && <AdminCourts showNotice={showNotice} />}
        {adminPage === 'bookings' && <AdminBookings />}
        {adminPage === 'customers' && <AdminCustomers />}
        {adminPage === 'reports' && <AdminReports />}
      </main>
    </div>
  );
}

function AdminDashboard({ setAdminPage }) {
  return (
    <>
      <section className="admin-heading">
        <div>
          <p className="eyebrow green">TỔNG QUAN HÔM NAY</p>
          <h2>Quản lý sân thông minh</h2>
        </div>
        <button onClick={() => setAdminPage('bookings')}>
          <CalendarDays size={16} /> Xem lịch hôm nay
        </button>
      </section>

      <section className="stat-grid">
        <Stat
          icon={CalendarCheck2}
          label="Lịch đặt hôm nay"
          value="28"
          change="+12% so với hôm qua"
          color="green"
        />
        <Stat
          icon={Users}
          label="Khách hàng mới"
          value="16"
          change="+4 khách hôm nay"
          color="blue"
        />
        <Stat
          icon={BarChart3}
          label="Doanh thu hôm nay"
          value="2.850.000đ"
          change="+18% so với hôm qua"
          color="orange"
        />
        <Stat
          icon={Building2}
          label="Sân đang hoạt động"
          value="8 / 10"
          change="2 sân đang bảo trì"
          color="purple"
        />
      </section>

      <section className="admin-grid">
        <article className="today-bookings">
          <div className="card-title">
            <div>
              <h3>Lịch đặt sắp tới</h3>
              <p>Thứ Năm, 14 tháng 8</p>
            </div>
            <button onClick={() => setAdminPage('bookings')}>
              Xem tất cả
            </button>
          </div>

          {[
            ['17:00', 'Nguyễn Minh Anh', 'Sân 01', 'Đã xác nhận'],
            ['18:30', 'Trần Quốc Huy', 'Sân 03', 'Đã xác nhận'],
            ['20:00', 'Lê Thu Hà', 'Sân 02', 'Chờ thanh toán'],
          ].map((item) => (
            <div className="schedule-row" key={item[1]}>
              <b>{item[0]}</b>
              <div>
                <strong>{item[1]}</strong>
                <span>{item[2]}</span>
              </div>
              <em className={item[3].includes('Chờ') ? 'waiting' : ''}>
                {item[3]}
              </em>
            </div>
          ))}
        </article>

        <article className="ai-admin">
          <Bot size={28} />
          <p>GỢI Ý TỪ AI</p>
          <h3>Khung giờ 18:30 đang có nhu cầu cao</h3>
          <span>
            Bạn nên mở thêm ưu đãi cho khung giờ 20:00 để cân bằng lịch đặt.
          </span>
          <button>
            Áp dụng gợi ý <ChevronRight size={16} />
          </button>
        </article>
      </section>
    </>
  );
}

function Stat({ icon: Icon, label, value, change, color }) {
  return (
    <article className={`stat ${color}`}>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{change}</small>
      </div>
      <i>
        <Icon size={21} />
      </i>
    </article>
  );
}

function AdminCourts({ showNotice }) {
  return (
    <section>
      <div className="admin-heading">
        <div>
          <p className="eyebrow green">QUẢN LÝ SÂN</p>
          <h2>Danh sách sân</h2>
        </div>
        <button onClick={() => showNotice('Đã mở form thêm sân mới.')}>
          <Plus size={16} /> Thêm sân
        </button>
      </div>

      <div className="admin-table">
        {courts.map((item) => (
          <article key={item.id}>
            <img src={item.image} alt={item.name} />
            <div>
              <b>{item.name}</b>
              <p>{item.area}</p>
            </div>
            <strong>{item.price.toLocaleString('vi-VN')}đ/giờ</strong>
            <span
              className={
                item.status === 'Hoạt động' ? 'success' : 'maintenance'
              }
            >
              {item.status}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

function AdminBookings() {
  return (
    <section>
      <div className="admin-heading">
        <div>
          <p className="eyebrow green">QUẢN LÝ LỊCH SÂN</p>
          <h2>Tất cả lịch đặt</h2>
        </div>
      </div>
      <div className="admin-table">
        <article>
          <div>
            <b>Sân Minh Tiến</b>
            <p>14 Th8, 18:30 · Nguyễn Minh Anh</p>
          </div>
          <strong>85.000đ</strong>
          <span className="success">Đã xác nhận</span>
        </article>
      </div>
    </section>
  );
}

function AdminCustomers() {
  return (
    <section>
      <div className="admin-heading">
        <div>
          <p className="eyebrow green">KHÁCH HÀNG</p>
          <h2>Danh sách khách hàng</h2>
        </div>
      </div>
      <div className="admin-table">
        <article>
          <div>
            <b>Nguyễn Minh Anh</b>
            <p>minhanh@example.com</p>
          </div>
          <span>12 lượt đặt</span>
        </article>
      </div>
    </section>
  );
}

function AdminReports() {
  return (
    <section>
      <div className="admin-heading">
        <div>
          <p className="eyebrow green">BÁO CÁO</p>
          <h2>Thống kê doanh thu</h2>
        </div>
      </div>
      <div className="admin-grid">
        <article className="stat green">
          <div>
            <span>Doanh thu tháng này</span>
            <strong>85.500.000đ</strong>
          </div>
        </article>
      </div>
    </section>
  );
}

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}