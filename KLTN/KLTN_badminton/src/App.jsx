import { useMemo, useState } from 'react';
import { days, initialCourts, initialEquipment } from './data';
import { isMaintenance } from './utils';
import { AdminApp } from './components/admin/AdminApp';
import { Toast } from './components/Toast';
import { AuthModal } from './components/user/AuthModal';
import { BookingPage } from './components/user/BookingPage';
import { HomePage } from './components/user/HomePage';
import { MyBookings } from './components/user/MyBookings';
import { Profile } from './components/user/Profile';
import { UserHeader } from './components/user/UserHeader';

export function App() {
  const [role, setRole] = useState('guest');
  const [userPage, setUserPage] = useState('home');
  const [adminPage, setAdminPage] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [search, setSearch] = useState('');
  const [courtList, setCourtList] = useState(initialCourts);
  const [court, setCourt] = useState(initialCourts[0]);
  const [equipment, setEquipment] = useState(initialEquipment);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('18:30');
  const [favorites, setFavorites] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [notice, setNotice] = useState('');

  const filteredCourts = useMemo(
    () =>
      courtList.filter((item) =>
        `${item.name} ${item.area}`.toLowerCase().includes(search.toLowerCase())
      ),
    [search, courtList]
  );

  function showNotice(text) {
    setNotice(text);
    setTimeout(() => setNotice(''), 3000);
  }

  function saveCourts(nextList) {
    setCourtList(nextList);
    setCourt((current) => nextList.find((item) => item.id === current.id) || nextList[0]);
  }

  function applyEquipmentCourts(nextEquipment, nextCourts = courtList) {
    const blockedIds = new Set(
      nextEquipment
        .filter((item) => item.ticket?.blocksCourt && item.status === 'Đang sửa')
        .map((item) => item.courtId)
    );

    const synced = nextCourts.map((item) => {
      const blocking = nextEquipment.find(
        (eq) =>
          eq.courtId === item.id &&
          eq.ticket?.blocksCourt &&
          eq.status === 'Đang sửa'
      );

      if (blocking) {
        return {
          ...item,
          status: 'Bảo trì',
          maintenanceSource: item.maintenanceSource || 'equipment',
          maintenance: item.maintenance || {
            reason: blocking.ticket.reason,
            description: blocking.ticket.description,
            startDate: blocking.ticket.startDate,
            endDate: blocking.ticket.endDate,
          },
        };
      }

      if (item.maintenanceSource === 'equipment' && !blockedIds.has(item.id)) {
        return {
          ...item,
          status: 'Hoạt động',
          maintenance: null,
          maintenanceSource: null,
        };
      }

      return item;
    });

    setEquipment(nextEquipment);
    saveCourts(synced);
  }

  function saveEquipmentTicket(id, ticket) {
    const nextEquipment = equipment.map((item) =>
      item.id === id
        ? {
            ...item,
            status: 'Đang sửa',
            ticket,
          }
        : item
    );
    applyEquipmentCourts(nextEquipment);
  }

  function completeEquipment(target) {
    const nextEquipment = equipment.map((item) =>
      item.id === target.id
        ? { ...item, status: 'Tốt', ticket: null }
        : item
    );
    applyEquipmentCourts(nextEquipment);
    showNotice(`Đã hoàn tất sửa ${target.name}.`);
  }

  function selectCourt(item) {
    if (isMaintenance(item)) {
      showNotice('Sân đang bảo trì, tạm thời không nhận đặt.');
      return;
    }
    setCourt(item);
    setUserPage('booking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function addBooking() {
    if (isMaintenance(court)) {
      showNotice('Sân đang bảo trì, không thể đặt sân.');
      return;
    }

    setBookings([
      {
        id: Date.now(),
        court: court.name,
        day: days[day].replace('\n', ', '),
        time,
        price: court.price,
        status: 'Đã xác nhận',
      },
      ...bookings,
    ]);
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
      <>
        <AdminApp
          adminPage={adminPage}
          setAdminPage={setAdminPage}
          logout={() => setRole('guest')}
          showNotice={showNotice}
          courts={courtList}
          saveCourts={saveCourts}
          equipment={equipment}
          saveEquipmentTicket={saveEquipmentTicket}
          completeEquipment={completeEquipment}
        />
        <Toast notice={notice} />
      </>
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
          courts={courtList}
          court={court}
          setCourt={setCourt}
          day={day}
          setDay={setDay}
          time={time}
          setTime={setTime}
          addBooking={addBooking}
          showNotice={showNotice}
        />
      )}
      {userPage === 'bookings' && (
        <MyBookings bookings={bookings} setPage={setUserPage} />
      )}
      {userPage === 'profile' && (
        <Profile isUser={role === 'user'} openAuth={() => setAuthOpen(true)} />
      )}

      <Toast notice={notice} />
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
