import {
  BellRing,
  Building2,
  CalendarDays,
  FileBarChart,
  LayoutDashboard,
  UserRound,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import { AdminBookings } from './AdminBookings';
import { AdminCourts } from './AdminCourts';
import { AdminCustomers } from './AdminCustomers';
import { AdminDashboard } from './AdminDashboard';
import { AdminEquipment } from './AdminEquipment';
import { AdminReports } from './AdminReports';

const menus = [
  ['dashboard', LayoutDashboard, 'Tổng quan'],
  ['courts', Building2, 'Quản lý sân'],
  ['equipment', Wrench, 'Sửa chữa thiết bị'],
  ['bookings', CalendarDays, 'Lịch đặt sân'],
  ['customers', Users, 'Khách hàng'],
  ['reports', FileBarChart, 'Báo cáo thống kê'],
];

export function AdminApp({
  adminPage,
  setAdminPage,
  logout,
  showNotice,
  courts,
  saveCourts,
  equipment,
  saveEquipmentTicket,
  completeEquipment,
}) {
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
          <AdminDashboard
            setAdminPage={setAdminPage}
            courts={courts}
            equipment={equipment}
          />
        )}
        {adminPage === 'courts' && (
          <AdminCourts
            courts={courts}
            saveCourts={saveCourts}
            showNotice={showNotice}
          />
        )}
        {adminPage === 'equipment' && (
          <AdminEquipment
            courts={courts}
            equipment={equipment}
            saveEquipmentTicket={saveEquipmentTicket}
            completeEquipment={completeEquipment}
            showNotice={showNotice}
          />
        )}
        {adminPage === 'bookings' && <AdminBookings />}
        {adminPage === 'customers' && <AdminCustomers />}
        {adminPage === 'reports' && <AdminReports />}
      </main>
    </div>
  );
}
