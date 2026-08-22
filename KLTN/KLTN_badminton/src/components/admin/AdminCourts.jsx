import { useState } from 'react';
import { Plus, Wrench, X } from 'lucide-react';
import { REPAIR_REASONS } from '../../data';
import { formatDate, isMaintenance, today } from '../../utils';

export function AdminCourts({ courts, saveCourts, showNotice }) {
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    reason: REPAIR_REASONS[0],
    description: '',
    startDate: '',
    endDate: '',
  });

  function openRepair(item) {
    setEditing(item);
    setForm({
      reason: item.maintenance?.reason || REPAIR_REASONS[0],
      description: item.maintenance?.description || '',
      startDate: item.maintenance?.startDate || today(),
      endDate: item.maintenance?.endDate || today(),
    });
  }

  function saveRepair(event) {
    event.preventDefault();
    if (!form.reason || !form.startDate || !form.endDate) {
      showNotice('Vui lòng điền lý do và thời gian bảo trì.');
      return;
    }
    if (form.endDate < form.startDate) {
      showNotice('Ngày kết thúc phải sau hoặc bằng ngày bắt đầu.');
      return;
    }

    saveCourts(
      courts.map((item) =>
        item.id === editing.id
          ? {
              ...item,
              status: 'Bảo trì',
              maintenanceSource: 'court',
              maintenance: { ...form },
            }
          : item
      )
    );
    setEditing(null);
    showNotice(`Đã đưa ${editing.name} vào bảo trì. Sân này không nhận đặt.`);
  }

  function reopenCourt(item) {
    saveCourts(
      courts.map((court) =>
        court.id === item.id
          ? {
              ...court,
              status: 'Hoạt động',
              maintenance: null,
              maintenanceSource: null,
            }
          : court
      )
    );
    showNotice(`Đã mở lại ${item.name}. Khách có thể đặt sân.`);
  }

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

      <div className="admin-table court-admin-table">
        {courts.map((item) => (
          <article key={item.id}>
            <img src={item.image} alt={item.name} />
            <div>
              <b>{item.name}</b>
              <p>{item.area}</p>
              {isMaintenance(item) && item.maintenance && (
                <p className="repair-meta">
                  {item.maintenance.reason} · {formatDate(item.maintenance.startDate)} –{' '}
                  {formatDate(item.maintenance.endDate)}
                </p>
              )}
            </div>
            <strong>{item.price.toLocaleString('vi-VN')}đ/giờ</strong>
            <span
              className={item.status === 'Hoạt động' ? 'success' : 'maintenance'}
            >
              {item.status}
            </span>
            <div className="court-actions">
              <button type="button" onClick={() => openRepair(item)}>
                <Wrench size={14} /> {isMaintenance(item) ? 'Sửa phiếu' : 'Bảo trì'}
              </button>
              {isMaintenance(item) && (
                <button
                  type="button"
                  className="reopen"
                  onClick={() => reopenCourt(item)}
                >
                  Mở lại
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      {editing && (
        <div className="overlay" onClick={() => setEditing(null)}>
          <section
            className="repair-modal"
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="close" onClick={() => setEditing(null)}>
              <X size={18} />
            </button>
            <p className="eyebrow green">SỬA CHỮA SÂN</p>
            <h2>{editing.name}</h2>
            <p className="repair-intro">
              Khi lưu phiếu này, sân chuyển sang bảo trì và khách không đặt được.
            </p>
            <form onSubmit={saveRepair}>
              <label>
                Lý do bảo trì
                <select
                  value={form.reason}
                  onChange={(event) =>
                    setForm({ ...form, reason: event.target.value })
                  }
                >
                  {REPAIR_REASONS.map((reason) => (
                    <option key={reason} value={reason}>
                      {reason}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Mô tả công việc
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Ví dụ: thay lớp sơn, kiểm tra đèn sân 1..."
                />
              </label>
              <div className="repair-dates">
                <label>
                  Ngày bắt đầu
                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(event) =>
                      setForm({ ...form, startDate: event.target.value })
                    }
                  />
                </label>
                <label>
                  Ngày kết thúc
                  <input
                    type="date"
                    value={form.endDate}
                    onChange={(event) =>
                      setForm({ ...form, endDate: event.target.value })
                    }
                  />
                </label>
              </div>
              <div className="repair-actions">
                <button
                  type="button"
                  className="ghost"
                  onClick={() => setEditing(null)}
                >
                  Hủy
                </button>
                <button type="submit">Lưu và ngưng nhận đặt</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
