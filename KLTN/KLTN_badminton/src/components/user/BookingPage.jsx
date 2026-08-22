import { ChevronRight, Clock3, MapPin, Star, Wrench } from 'lucide-react';
import { days, times } from '../../data';
import { formatDate, isMaintenance } from '../../utils';

export function BookingPage({
  courts,
  court,
  setCourt,
  day,
  setDay,
  time,
  setTime,
  addBooking,
  showNotice,
}) {
  const closed = isMaintenance(court);

  function pickCourt(item) {
    setCourt(item);
    if (isMaintenance(item)) {
      showNotice('Sân đang bảo trì, không thể chọn khung giờ.');
    }
  }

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
              className={`${court.id === item.id ? 'selected' : ''} ${
                isMaintenance(item) ? 'unavailable' : ''
              }`}
              onClick={() => pickCourt(item)}
            >
              <img src={item.image} alt="" />
              <span>
                <b>{item.name}</b>
                <small>
                  <MapPin size={12} /> {item.area.split(',')[0]}
                </small>
                {isMaintenance(item) ? (
                  <strong className="repair-label">Đang bảo trì</strong>
                ) : (
                  <strong>{item.price.toLocaleString('vi-VN')}đ/giờ</strong>
                )}
              </span>
            </button>
          ))}
        </aside>

        <section className="booking-card">
          <div className="booking-cover">
            <img src={court.image} alt={court.name} />
            <span>{closed ? 'Đang bảo trì' : 'Được yêu thích'}</span>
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

          {closed && court.maintenance && (
            <div className="maintenance-banner">
              <Wrench size={18} />
              <div>
                <b>{court.maintenance.reason}</b>
                <p>
                  {court.maintenance.description || 'Sân tạm ngưng nhận đặt.'}
                  {court.maintenance.startDate && court.maintenance.endDate
                    ? ` Thời gian: ${formatDate(court.maintenance.startDate)} – ${formatDate(court.maintenance.endDate)}.`
                    : ''}
                </p>
              </div>
            </div>
          )}

          <h3>Chọn ngày</h3>
          <div className="days">
            {days.map((item, index) => (
              <button
                key={item}
                disabled={closed}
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
                disabled={closed}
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
                {closed
                  ? 'Sân đang bảo trì'
                  : `${days[day].replace('\n', ', ')} · ${time}`}
              </b>
            </div>
            <strong>{court.price.toLocaleString('vi-VN')}đ</strong>
            <button disabled={closed} onClick={addBooking}>
              {closed ? 'Không thể đặt sân' : 'Xác nhận đặt sân'}
              {!closed && <ChevronRight size={16} />}
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
