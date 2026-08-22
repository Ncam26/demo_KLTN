import { CalendarCheck2, CalendarDays, ChevronRight } from 'lucide-react';

export function MyBookings({ bookings, setPage }) {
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
