import { ChevronRight, Heart, MapPin, Star, Wrench } from 'lucide-react';
import { formatDate, isMaintenance } from '../../utils';

export function CourtCard({ court, selectCourt, favorite, toggleFavorite }) {
  const closed = isMaintenance(court);

  return (
    <article className={`court-card${closed ? ' closed' : ''}`}>
      <div className="image-wrap">
        <img src={court.image} alt={court.name} />
        {closed && <span className="court-status-badge">Bảo trì</span>}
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
        {closed && court.maintenance && (
          <p className="repair-note">
            <Wrench size={14} /> {court.maintenance.reason}
            {court.maintenance.endDate
              ? ` · dự kiến xong ${formatDate(court.maintenance.endDate)}`
              : ''}
          </p>
        )}
        <div className="tags">
          <span>Giữ xe</span>
          <span>Phòng thay đồ</span>
        </div>
        <div className="card-bottom">
          <strong>
            {court.price.toLocaleString('vi-VN')}đ <small>/ giờ</small>
          </strong>
          <button disabled={closed} onClick={() => selectCourt(court)}>
            {closed ? 'Đang bảo trì' : 'Đặt sân'}
            {!closed && <ChevronRight size={15} />}
          </button>
        </div>
      </div>
    </article>
  );
}
