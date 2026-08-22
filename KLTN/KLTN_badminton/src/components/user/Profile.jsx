import { BellRing, UserRound } from 'lucide-react';

export function Profile({ isUser, openAuth }) {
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
