const users = [
  {
    username: "tacgia",
    password: "123",
    role: "tacgia",
    name: "Tác giả IT NEWS",
    avatar: "img/{2BD12B83-E135-4ADC-8AF0-361ACD8FC5C4}.png"
  },

  {
    username: "docgia",
    password: "123",
    role: "docgia",
    name: "Độc giả IT NEWS",
    avatar: "img/{74813ADB-C6AB-4D59-9259-3F947E312511}.png"
  }
];

// ĐĂNG NHẬP

function login(event) {
  event.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) {
    alert("Sai tài khoản hoặc mật khẩu!");
    return;
  }

  localStorage.setItem(
    "currentUser",
    JSON.stringify(user)//lưu user vào localStorage dưới dạng chuỗi JSON để duy trì đăng nhập
  );
//phân role để vào trang web tương ứng với vai trò
  if (user.role === "tacgia") {
    window.location.href =
      "indexNguoiVietBao.html";
  } else {
    window.location.href =
      "indexNguoidung.html";
  }
}

// LẤY USER

function getCurrentUser() {
  return JSON.parse(
    localStorage.getItem("currentUser")
  );
}

// HIỂN THỊ USER
function showUserInfo() {

  const user = getCurrentUser();

  const userBox =
    document.getElementById("user-info");

  const userIcon =
    document.getElementById("user-icon");

  if (!userBox || !userIcon) return;

  // CHƯA LOGIN icon sẽ là ảnh mặc định và click vào sẽ chuyển đến trang đăng nhập
  if (!user) {

    userIcon.src =
    "img/nguoidung.png";

    userIcon.onclick = function () {
      window.location.href ="DangNhap.html";
    };

    userBox.innerHTML = "";

    return;
}
  // ĐÃ LOGIN hiển thị tên và avatar của user, click vào sẽ hiện thông tin tài khoản và nút đăng xuất
  userIcon.src = user.avatar;
  userBox.innerHTML = `
    <div class="account-box">

      <p class="account-name">
        ${user.name}
      </p>

      <button onclick="logout()">
        Đăng xuất
      </button>

    </div>
  `;
}
// ĐĂNG XUẤT trả về trang chủ

function logout() {
  localStorage.removeItem("currentUser");

  window.location.href = "index.html";
}

// COMMENT 
function setupComment() {

  const input =
    document.querySelector(".comment-input");

  const commentList =
    document.querySelector(".comment-list");

  if (!input || !commentList) return;

  input.addEventListener("keypress", function (e) {
    // Khi nhấn Enter sẽ thêm bình luận mới vào danh sách bình luận
    if (e.key === "btn-login") {

      const user = getCurrentUser();
      // Nếu chưa đăng nhập sẽ hiển thị thông báo yêu cầu đăng nhập để bình luận
      if (!user) {
        alert(
          "Bạn cần đăng nhập để bình luận!"
        );
        return;
      }

      const text = input.value.trim();

      if (text === "") return;

      const comment =
        document.createElement("div");

      comment.classList.add("comment-item");

    comment.innerHTML = `
      <img src="${user.avatar}" class="comment-avatar">
      <div class="comment-body">
          <p class="comment-user">
            ${user.name}:
            <span class="comment-text">
            ${text}
            </span>
          </p>

        <div class="comment-action">
          <img src="img/pngtree-vector-like-icon-png-image_695362-removebg-preview.png" class="like-icon">
          <span class="like-count">
            0
          </span>
          <span class="reply-btn">
            Trả lời
          </span>
        </div>
      </div>
    `;
    commentList.appendChild(comment); input.value = "";
    }
  });
}


// Khởi chạy
window.addEventListener(
"DOMContentLoaded",
() => {
  showUserInfo();
  setupComment();
  const user =
  getCurrentUser();
  const input =
  document.querySelector(".comment-input");
  if(input){
  if(!user){
  input.disabled = true;
  input.placeholder ="Đăng nhập để bình luận";}}
});


