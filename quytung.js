document.getElementById("formTimKiem").addEventListener("submit", async (e) => {
  e.preventDefault();

  const masv = document.getElementById("masv").value.trim();
  const ketquaDiv = document.getElementById("ketqua");

  if (!masv) {
    ketquaDiv.innerHTML = "<p style='color:red'>Vui lòng nhập mã sinh viên!</p>";
    return;
  }

  ketquaDiv.innerHTML = "<p>Đang tìm kiếm...</p>";

  try {
    // Gửi yêu cầu GET tới API Node-RED
    const res = await fetch(`http://localhost:1880/timkiem?q=${encodeURIComponent(masv)}`);
    if (!res.ok) throw new Error("Lỗi khi truy cập API!");

    const data = await res.json(); // Dữ liệu trả về dạng JSON
    console.log("Kết quả nhận được:", data);

    if (!data || data.length === 0) {
      ketquaDiv.innerHTML = "<p style='color:red'>Không tìm thấy sinh viên!</p>";
      return;
    }

    // Hiển thị kết quả
    ketquaDiv.innerHTML = "";
    data.forEach((sv) => {
      const div = document.createElement("div");
      div.classList.add("sinhvien");
      div.innerHTML = `
        <p><b>Mã SV:</b> ${sv.MaSV}</p>
        <p><b>Họ tên:</b> ${sv.HoTen}</p>
        <p><b>Ngành:</b> ${sv.Nganh}</p>
        <p><b>Ngày sinh:</b> ${sv.NgaySinh}</p>
      `;
      ketquaDiv.appendChild(div);
    });

  } catch (err) {
    console.error(err);
    ketquaDiv.innerHTML = "<p style='color:red'>Lỗi kết nối tới server Node-RED!</p>";
  }
});
