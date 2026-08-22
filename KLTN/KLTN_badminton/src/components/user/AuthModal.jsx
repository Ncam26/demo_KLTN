import { useState } from 'react';
import { X, Zap } from 'lucide-react';

export function AuthModal({ mode, setMode, login, close }) {
  const [show, setShow] = useState(false);
  const [loginRole, setLoginRole] = useState('user');

  return (
    <div className="overlay">
      <section className="auth-modal" role="dialog" aria-modal="true">
        <button className="close" onClick={close}>
          <X size={18} />
        </button>

        <div className="auth-art">
          <span>
            <Zap size={21} fill="currentColor" />
          </span>
          <p>WELCOME TO</p>
          <h2>SÂN MINH TIẾN</h2>
          <div className="auth-ball">✦</div>
          <small>Đặt sân dễ hơn mỗi ngày</small>
        </div>

        <div className="auth-form">
          <div className="auth-tabs">
            <button
              className={mode === 'login' ? 'selected' : ''}
              onClick={() => setMode('login')}
            >
              Đăng nhập
            </button>
            <button
              className={mode === 'register' ? 'selected' : ''}
              onClick={() => setMode('register')}
            >
              Đăng ký
            </button>
          </div>

          <h2>
            {mode === 'login' ? 'Chào mừng trở lại!' : 'Tạo tài khoản mới'}
          </h2>
          <p>
            {mode === 'login'
              ? 'Đăng nhập để tiếp tục đặt sân.'
              : 'Sẵn sàng cho trận đấu tiếp theo?'}
          </p>

          {mode === 'login' && (
            <div className="role-choice">
              <button
                className={loginRole === 'user' ? 'selected' : ''}
                onClick={() => setLoginRole('user')}
              >
                Người dùng
              </button>
              <button
                className={loginRole === 'admin' ? 'selected' : ''}
                onClick={() => setLoginRole('admin')}
              >
                Quản trị viên
              </button>
            </div>
          )}

          {mode === 'register' && (
            <label>
              Họ và tên
              <input placeholder="Nguyễn Văn A" />
            </label>
          )}

          <label>
            Email
            <input type="email" placeholder="email@example.com" />
          </label>

          <label>
            Mật khẩu
            <div className="password">
              <input
                type={show ? 'text' : 'password'}
                placeholder="Tối thiểu 6 ký tự"
              />
              <button onClick={() => setShow(!show)}>
                {show ? 'Ẩn' : 'Hiện'}
              </button>
            </div>
          </label>

          {mode === 'login' && (
            <div className="form-options">
              <label>
                <input type="checkbox" /> Ghi nhớ tôi
              </label>
              <a href="#forgot">Quên mật khẩu?</a>
            </div>
          )}

          {mode === 'register' && (
            <label className="terms">
              <input type="checkbox" /> Tôi đồng ý với điều khoản
            </label>
          )}

          <button
            className="submit"
            onClick={() => login(mode === 'login' ? loginRole : 'user')}
          >
            {mode === 'login' ? 'Đăng nhập demo' : 'Tạo tài khoản'}
          </button>
        </div>
      </section>
    </div>
  );
}
