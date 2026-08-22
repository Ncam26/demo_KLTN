import {
  BellRing,
  Bot,
  CalendarDays,
  ChevronRight,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import { isMaintenance } from '../../utils';
import { CourtCard } from './CourtCard';

export function HomePage({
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
        <button
          onClick={() => {
            const suggested =
              courts.find((item) => !isMaintenance(item)) || courts[0];
            selectCourt(suggested);
          }}
        >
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
            [BellRing, 'Nhận nhắc lịch', 'Hệ thống gửi nhắc lịch trước giờ chơi.'],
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
