export function AdminBookings() {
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
