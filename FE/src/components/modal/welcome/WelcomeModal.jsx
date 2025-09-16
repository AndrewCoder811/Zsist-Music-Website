import React, { useRef, useState } from "react";
import "./WelcomeModal.css";
import { FaLock, FaUser } from "react-icons/fa6";
import Swal from "sweetalert2";

function WelcomeModal({ onClose }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  /* hàm xử lý đăng nhập bên trong modal (Khi vừa vào trang web) */
  const handleLogin = async () => {
    /* Đăng nhập thành công */
    if (username === "Mespeace" && password === "mespeace811") {
      const loginResult = await Swal.fire({
        icon: "success",
        title: "Chào mừng bạn tới với thế giới của Mespeace :3",
        confirmButtonText: "Ukie",
        allowOutsideClick: false,
        allowEscapeKey: false,
        backdrop: true, // tùy chọn, tạo hiệu ứng mờ nền
      });
      if (loginResult.isConfirmed) {
        onClose();
      }
    } else if (username === "admin" && password === "123") {
      const loginResult = await Swal.fire({
        icon: "success",
        title: "Hello admin :3",
        confirmButtonText: "Ukie",
        allowOutsideClick: false,
        allowEscapeKey: false,
        backdrop: true, // tùy chọn, tạo hiệu ứng mờ nền
      });
      if (loginResult.isConfirmed) {
        onClose();
      }
      /* Đăng nhập thất bại */
    } else {
      setError("Sai tài khoản hoặc mật khẩu");
    }
  };

  /* tạo biến ref cho input mật khẩu */
  const passwordRef = useRef(null);
  return (
    <div className="popup-overlay">
      <div className="popup-modal">
        <div className="gretting">
          <h3 style={{ color: "green" }}>XIN CHÀO BẠN</h3>
          <p style={{ color: "red", fontWeight: "bold" }}>
            Tớ là Mespeace - Developer của trang web này
          </p>
          <p>Bạn hãy dùng tài khoản dưới đây để truy cập vào web nhé 😗</p>
        </div>

        <div className="login-info">
          <p style={{ color: "red" }}>
            Tài khoản: Mespeace / Mật khẩu: mespeace811
          </p>
        </div>

        <div className="login">
          <div className="input-wrapper">
            {/* input - tài khoản */}
            <FaUser className="input-icon" />
            <input
              type="text"
              placeholder="Tài khoản"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  passwordRef.current.focus();
                }
              }}
            />
          </div>
          <div className="input-wrapper">
            {/* input - mật khẩu */}
            <FaLock className="input-icon" />
            <input
              ref={passwordRef} /* gắn password ref cho input mật khẩu */
              type="password"
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              /* ấn enter tự động kích hoạt nút login */
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleLogin();
                }
              }}
            />
          </div>
          {error && <p className="error-msg">{error}</p>}
          <button onClick={handleLogin}>Đăng nhập</button>
        </div>
      </div>
    </div>
  );
}

export default WelcomeModal;
