import { useState } from 'react';
import { Wrench, X } from 'lucide-react';
import { EQUIPMENT_REASONS } from '../../data';
import {
  equipmentStatusClass,
  formatDate,
  formatMoney,
  today,
} from '../../utils';

const emptyForm = {
  reason: EQUIPMENT_REASONS[0],
  description: '',
  startDate: '',
  endDate: '',
  cost: '',
  technician: '',
  blocksCourt: false,
};

export function AdminEquipment({
  courts,
  equipment,
  saveEquipmentTicket,
  completeEquipment,
  showNotice,
}) {
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const visible = equipment.filter(
    (item) => filter === 'all' || String(item.courtId) === filter
  );

  function courtName(courtId) {
    return courts.find((item) => item.id === courtId)?.name || 'Chưa gán sân';
  }

  function openTicket(item) {
    setEditing(item);
    setForm({
      reason: item.ticket?.reason || EQUIPMENT_REASONS[0],
      description: item.ticket?.description || '',
      startDate: item.ticket?.startDate || today(),
      endDate: item.ticket?.endDate || today(),
      cost: item.ticket?.cost || '',
      technician: item.ticket?.technician || '',
      blocksCourt: item.ticket?.blocksCourt || false,
    });
  }

  function saveTicket(event) {
    event.preventDefault();
    if (!form.reason || !form.startDate || !form.endDate) {
      showNotice('Vui lòng điền lý do và thời gian sửa chữa.');
      return;
    }
    if (form.endDate < form.startDate) {
      showNotice('Ngày kết thúc phải sau hoặc bằng ngày bắt đầu.');
      return;
    }

    saveEquipmentTicket(editing.id, { ...form });
    setEditing(null);
    showNotice(
      form.blocksCourt
        ? `Đã tạo phiếu sửa ${editing.name} và tạm khóa đặt sân.`
        : `Đã tạo phiếu sửa ${editing.name}. Sân vẫn nhận đặt.`
    );
  }

  return (
    <section>
      <div className="admin-heading">
        <div>
          <p className="eyebrow green">SỬA CHỮA THIẾT BỊ</p>
          <h2>Tài sản và phiếu sửa</h2>
        </div>
        <select
          className="filter-select"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">Tất cả sân</option>
          {courts.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>
      </div>

      <p className="repair-intro admin-hint">
        Phiếu sửa thiết bị khác bảo trì sân: chỉ khóa đặt khi tick “ảnh hưởng khả năng chơi”
        (lưới, đèn, máy lạnh...). Vợt thuê hỏng thì sân vẫn mở.
      </p>

      <div className="admin-table equipment-table">
        {visible.map((item) => (
          <article key={item.id}>
            <div>
              <b>
                {item.name} <small>{item.code}</small>
              </b>
              <p>
                {courtName(item.courtId)} · {item.category}
              </p>
              {item.ticket && (
                <p className="repair-meta">
                  {item.ticket.reason} · {formatDate(item.ticket.startDate)} –{' '}
                  {formatDate(item.ticket.endDate)}
                  {item.ticket.cost ? ` · ${formatMoney(item.ticket.cost)}` : ''}
                </p>
              )}
            </div>
            <span className={equipmentStatusClass(item.status)}>{item.status}</span>
            <div className="court-actions">
              <button type="button" onClick={() => openTicket(item)}>
                <Wrench size={14} /> {item.ticket ? 'Sửa phiếu' : 'Báo hỏng'}
              </button>
              {item.status !== 'Tốt' && (
                <button
                  type="button"
                  className="reopen"
                  onClick={() => completeEquipment(item)}
                >
                  Hoàn tất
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
            <p className="eyebrow green">PHIẾU SỬA THIẾT BỊ</p>
            <h2>{editing.name}</h2>
            <p className="repair-intro">
              {courtName(editing.courtId)} · {editing.code}
            </p>
            <form onSubmit={saveTicket}>
              <label>
                Lý do hỏng
                <select
                  value={form.reason}
                  onChange={(event) =>
                    setForm({ ...form, reason: event.target.value })
                  }
                >
                  {EQUIPMENT_REASONS.map((reason) => (
                    <option key={reason} value={reason}>
                      {reason}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Mô tả / hướng xử lý
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(event) =>
                    setForm({ ...form, description: event.target.value })
                  }
                  placeholder="Ví dụ: thay bóng đèn hàng giữa, căng lại lưới..."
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
                  Ngày xong dự kiến
                  <input
                    type="date"
                    value={form.endDate}
                    onChange={(event) =>
                      setForm({ ...form, endDate: event.target.value })
                    }
                  />
                </label>
              </div>
              <div className="repair-dates">
                <label>
                  Người sửa
                  <input
                    value={form.technician}
                    onChange={(event) =>
                      setForm({ ...form, technician: event.target.value })
                    }
                    placeholder="Tên kỹ thuật viên"
                  />
                </label>
                <label>
                  Chi phí (đ)
                  <input
                    type="number"
                    min="0"
                    value={form.cost}
                    onChange={(event) =>
                      setForm({ ...form, cost: event.target.value })
                    }
                    placeholder="0"
                  />
                </label>
              </div>
              <label className="terms">
                <input
                  type="checkbox"
                  checked={form.blocksCourt}
                  onChange={(event) =>
                    setForm({ ...form, blocksCourt: event.target.checked })
                  }
                />
                Ảnh hưởng khả năng chơi — tạm khóa đặt sân này
              </label>
              <div className="repair-actions">
                <button
                  type="button"
                  className="ghost"
                  onClick={() => setEditing(null)}
                >
                  Hủy
                </button>
                <button type="submit">Lưu phiếu sửa</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </section>
  );
}
