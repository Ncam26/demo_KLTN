import {
  BarChart3,
  Bot,
  Building2,
  CalendarCheck2,
  CalendarDays,
  ChevronRight,
  Users,
} from 'lucide-react';
import { isMaintenance } from '../../utils';
import { Stat } from './Stat';

export function AdminDashboard({ setAdminPage, courts, equipment }) {
  const openCount = courts.filter((item) => !isMaintenance(item)).length;
  const closedCount = courts.length - openCount;
  const repairing = equipment.filter(
    (item) => item.status === 'Đang sửa' || item.status === 'Hỏng'
  ).length;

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
          icon={Building2}
          label="Sân đang hoạt động"
          value={`${openCount} / ${courts.length}`}
          change={
            closedCount
              ? `${closedCount} sân đang bảo trì`
              : 'Tất cả sân đang hoạt động'
          }
          color="purple"
        />
        <Stat
          icon={BarChart3}
          label="Thiết bị cần xử lý"
          value={String(repairing)}
          change="Hỏng hoặc đang sửa"
          color="orange"
        />
      </section>

      <section className="admin-grid">
        <article className="today-bookings">
          <div className="card-title">
            <div>
              <h3>Lịch đặt sắp tới</h3>
              <p>Thứ Năm, 14 tháng 8</p>
            </div>
            <button onClick={() => setAdminPage('bookings')}>Xem tất cả</button>
          </div>

          {[
            ['17:00', 'Nguyễn Minh Anh', 'Sân 01', 'Đã xác nhận'],
            ['18:30', 'Trần áp lực', 'Sân 03', 'Đã xác nhận'],
            ['20:00', 'Nguyễn Tới Bến', 'Sân 02', 'Chờ thanh toán'],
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
