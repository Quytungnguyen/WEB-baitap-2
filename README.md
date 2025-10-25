Nguyễn Quý Tùng. MSSV: K215480106053

Bài tập 02: Lập trình web

NGÀY GIAO: 19/10/2025

DEADLINE: 26/10/2025

1. Sử dụng github để ghi lại quá trình làm, tạo repo mới, để truy cập public, edit file `readme.md`:
   chụp ảnh màn hình (CTRL+Prtsc) lúc đang làm, paste vào file `readme.md`, thêm mô tả cho ảnh.
2. NỘI DUNG BÀI TẬP:
2.1. Cài đặt Apache web server:
- Vô hiệu hoá IIS: nếu iis đang chạy thì mở cmd quyền admin để chạy lệnh: iisreset /stop

<img width="361" height="163" alt="image" src="https://github.com/user-attachments/assets/3cbba6bf-a59a-4b8e-bd73-92e74f3c083c" />

- Download apache server, giải nén ra ổ D, cấu hình các file:
  + D:\Apache24\conf\httpd.conf

<img width="376" height="78" alt="image" src="https://github.com/user-attachments/assets/37133b3c-cb7c-435c-9ebf-60fddd010572" />

<img width="827" height="567" alt="image" src="https://github.com/user-attachments/assets/e4a1d213-197b-4350-9c35-8b817f60b2ab" />

<img width="451" height="161" alt="image" src="https://github.com/user-attachments/assets/5a90da26-4c3e-4adc-b300-caabd4a5a1e7" />

<img width="476" height="73" alt="image" src="https://github.com/user-attachments/assets/fa14965e-fab0-4c55-9818-46bc3aa31466" />

  + D:Apache24\conf\extra\httpd-vhosts.conf

<img width="561" height="308" alt="image" src="https://github.com/user-attachments/assets/6a7e107f-d805-4d76-a3ac-0d0eea7a0d59" />

  để tạo website với domain: fullname.com
  code web sẽ đặt tại thư mục: `D:\Apache24\fullname` (fullname ko dấu, liền nhau)
- sử dụng file `c:\WINDOWS\SYSTEM32\Drivers\etc\hosts` để fake ip 127.0.0.1 cho domain này

<img width="317" height="45" alt="image" src="https://github.com/user-attachments/assets/a83b887d-f7a3-472a-a511-6a774c9214d2" />

  ví dụ sv tên là: `Đỗ Duy Cốp` thì tạo website với domain là fullname ko dấu, liền nhau: `doduycop.com`
- thao tác dòng lệnh trên file `D:\Apache24\bin\httpd.exe` với các tham số `-k install` và `-k start` để cài đặt và khởi động web server apache.

<img width="1085" height="58" alt="image" src="https://github.com/user-attachments/assets/5e9b0d05-769d-4705-a7c7-a10dedbc7d3a" />

<img width="1084" height="246" alt="image" src="https://github.com/user-attachments/assets/e5e6c13d-2f8d-4cd0-aa02-6ee6af6a3fc4" />

2.2. Cài đặt nodejs và nodered => Dùng làm backend:
- Cài đặt nodejs:
  + download file `https://nodejs.org/dist/v20.19.5/node-v20.19.5-x64.msi`  (đây ko phải bản mới nhất, nhưng ổn định)
  + cài đặt vào thư mục `D:\nodejs`

<img width="616" height="476" alt="image" src="https://github.com/user-attachments/assets/f0caf2b8-de56-4971-bc3e-496f69f41ad8" />

<img width="793" height="26" alt="image" src="https://github.com/user-attachments/assets/615eaea8-1453-443e-890e-ee0ff657d042" />

- Cài đặt nodered:
  + chạy cmd, vào thư mục `D:\nodejs`, chạy lệnh `npm install -g --unsafe-perm node-red --prefix "D:\nodejs\nodered"`
  + download file: https://nssm.cc/release/nssm-2.24.zip
    giải nén được file nssm.exe
    copy nssm.exe vào thư mục `D:\nodejs\nodered\`
  + tạo file "D:\nodejs\nodered\run-nodered.cmd" với nội dung (5 dòng sau):
@echo off
REM fix path
set PATH=D:\nodejs;%PATH%
REM Run Node-RED
node "D:\nodejs\nodered\node_modules\node-red\red.js" -u "D:\nodejs\nodered\work" %*
  + mở cmd, chuyển đến thư mục: `D:\nodejs\nodered`
  + cài đặt service `a1-nodered` bằng lệnh: nssm.exe install a1-nodered "D:\nodejs\nodered\run-nodered.cmd"
  + chạy service `a1-nodered` bằng lệnh: `nssm start a1-nodered`

2.3. Tạo csdl tuỳ ý trên mssql (sql server 2022), nhớ các thông số kết nối: ip, port, username, password, db_name, table_name

<img width="568" height="149" alt="image" src="https://github.com/user-attachments/assets/2616cc5a-42b5-4e47-8ed6-097abed9e4ec" />

2.4. Cài đặt thư viện trên nodered:
- truy cập giao diện nodered bằng url: http://localhost:1880

<img width="1311" height="548" alt="image" src="https://github.com/user-attachments/assets/d821bb53-3e83-4b56-b2d4-06f9c19efe4a" />

- cài đặt các thư viện: node-red-contrib-mssql-plus, node-red-node-mysql, node-red-contrib-telegrambot, node-red-contrib-moment, node-red-contrib-influxdb, node-red-contrib-duckdns, node-red-contrib-cron-plus

<img width="729" height="181" alt="image" src="https://github.com/user-attachments/assets/124e7871-9781-44c1-b121-6ae5f4f507be" />

<img width="726" height="111" alt="image" src="https://github.com/user-attachments/assets/9e11b59e-86ba-4dd7-be01-bfffdb046241" />

- Sửa file `D:\nodejs\nodered\work\settings.js` : 
  tìm đến chỗ adminAuth, bỏ comment # ở đầu dòng (8 dòng), thay chuỗi mã hoá mật khẩu bằng chuỗi mới
    adminAuth: {
        type: "credentials",
        users: [{
            username: "admin",
            password: "chuỗi_mã_hoá_mật_khẩu",
            permissions: "*"
        }]
    },   
   với mã hoá mật khẩu có thể thiết lập bằng tool: https://tms.tnut.edu.vn/pw.php

<img width="855" height="177" alt="image" src="https://github.com/user-attachments/assets/be89fbe8-1a5a-4ac2-b0dc-a7889bc6a519" />

<img width="845" height="178" alt="image" src="https://github.com/user-attachments/assets/5512910b-8fa5-42cf-bdea-9e2ed9df4382" />

- chạy lại nodered bằng cách: mở cmd, vào thư mục `D:\nodejs\nodered` và chạy lệnh `nssm restart a1-nodered`
  khi đó nodered sẽ yêu cầu nhập mật khẩu mới vào được giao diện cho admin tại: http://localhost:1880

<img width="1855" height="882" alt="image" src="https://github.com/user-attachments/assets/31892950-7dbe-454e-9ee1-cc03d4eaee26" />

2.5. tạo api back-end bằng nodered:
- tại flow1 trên nodered, sử dụng node `http in` và `http response` để tạo api
- thêm node `MSSQL` để truy vấn tới cơ sở dữ liệu
- logic flow sẽ gồm 4 node theo thứ tự sau (thứ tự nối dây): 
  1. http in  : dùng GET cho đơn giản, URL đặt tuỳ ý, ví dụ: /timkiem
  2. function : để tiền xử lý dữ liệu gửi đến
  3. MSSQL: để truy vấn dữ liệu tới CSDL, nhận tham số từ node tiền xử lý
  4. http response: để phản hồi dữ liệu về client: Status Code=200, Header add : Content-Type = application/json
  có thể thêm node `debug` để quan sát giá trị trung gian.
- test api thông qua trình duyệt, ví dụ: http://localhost:1880/timkiem?q=thị

<img width="269" height="185" alt="image" src="https://github.com/user-attachments/assets/ed4c2b01-160b-42ad-8a94-48ceacf27f9e" />

2.6. Tạo giao diện front-end:
- html form gồm các file : index.html, fullname.js, fullname.css
  cả 3 file này đặt trong thư mục: `D:\Apache24\fullname`
  nhớ thay fullname là tên của bạn, viết liền, ko dấu, chữ thường, vd tên là Đỗ Duy Cốp thì fullname là `doduycop`
  khi đó 3 file sẽ là: index.html, doduycop.js và doduycop.css
- index.html và fullname.css: trang trí tuỳ ý, có dấu ấn cá nhân, có form nhập được thông tin.
- fullname.js: lấy dữ liệu trên form, gửi đến api nodered đã làm ở bước 2.5, nhận về json, dùng json trả về để tạo giao diện phù hợp với kết quả truy vấn của bạn.

<img width="1858" height="447" alt="image" src="https://github.com/user-attachments/assets/6029dc17-beac-4b4b-9855-a918309f551f" />

2.7. Nhận xét bài làm của mình:
- đã hiểu quá trình cài đặt các phần mềm và các thư viện như nào?

đã nắm rõ quy trình cài đặt các phần mềm cần thiết cho môi trường phát triển, bao gồm Apache server, Node-RED, và các thư viện hỗ trợ kết nối CSDL (như node MSSQL).
Cậu hiểu được vai trò của từng thành phần — Apache dùng làm web server, Node-RED để tạo API back-end, và thư viện MSSQL để giao tiếp với cơ sở dữ liệu.
Việc thao tác dòng lệnh (chẳng hạn httpd.exe -k install, -k start) cũng cho thấy cậu đã hiểu cách thiết lập, khởi động và kiểm tra dịch vụ hoạt động.

- đã hiểu cách sử dụng nodered để tạo api back-end như nào?

đã biết cách tạo một API đơn giản trên Node-RED bằng cách kết hợp các node http in, function, MSSQL, http response, và có thể thêm debug để kiểm tra dữ liệu trung gian.
Cậu hiểu rõ luồng xử lý:

HTTP yêu cầu → Xử lý dữ liệu → (Truy vấn CSDL hoặc mô phỏng) → Trả về phản hồi JSON

Đặc biệt, trong phần mô phỏng không kết nối CSDL thật, Khánh vẫn biết cách sử dụng node Function để giả lập dữ liệu và phản hồi JSON hợp lệ, chứng tỏ đã hiểu rõ bản chất hoạt động của API, chứ không chỉ chạy theo hướng dẫn.

- đã hiểu cách frond-end tương tác với back-end ra sao?

đã biết cách thiết kế một trang web front-end chạy độc lập, có thể gửi yêu cầu GET đến API Node-RED (hoặc mô phỏng tương tác trực tiếp trong web khi không có server).
Phần web “tra cứu sinh viên” thể hiện rõ:

Cách hiển thị dữ liệu JSON dưới dạng bảng.

Cách xử lý logic tìm kiếm, ẩn/hiện dữ liệu khi người dùng nhập từ khóa.

Và hiểu được nguyên tắc “client (front-end) gửi yêu cầu → server (back-end) trả dữ liệu JSON → hiển thị lên giao diện”.

TIÊU CHÍ CHẤM ĐIỂM:
1. y/c bắt buộc về thời gian: ko quá Deadline, quá: 0 điểm (ko có ngoại lệ)
2. cài đặt được apache và nodejs và nodered: 1đ
3. cài đặt được các thư viện của nodered: 1đ
4. nhập dữ liệu demo vào sql-server: 1đ
5. tạo được back-end api trên nodered, test qua url thành công: 1đ
6. tạo được front-end html css js, gọi được api, hiển thị kq: 1đ
7. trình bày độ hiểu về toàn bộ quá trình (mục 2.7): 5đ

GHI CHÚ:
1. yêu cầu trên cài đặt trên ổ D, nếu máy ko có ổ D có thể linh hoạt chuyển sang ổ khác, path khác.
2. có thể thực hiện trực tiếp trên máy tính windows, hoặc máy ảo
3. vì csdl là tuỳ ý: sv cần mô tả rõ db chứa dữ liệu gì, nhập nhiều dữ liệu test có nghĩa, json trả về sẽ có dạng như nào cũng cần mô tả rõ.
4. có thể xây dựng nhiều API cùng cơ chế, khác tính năng: như tìm kiếm, thêm, sửa, xoá dữ liệu trong DB.
5. bài làm phải có dấu ấn cá nhân, nghiêm cấm mọi hình thức sao chép, gian lận (sẽ cấm thi nếu bị phát hiện gian lận).
6. bài tập thực làm sẽ tốn nhiều thời gian, sv cần chứng minh quá trình làm: save file `readme.md` mỗi khoảng 15-30 phút làm : lịch sử sửa đổi sẽ thấy quá trình làm này!
7. nhắc nhẹ: github ko fake datetime được.
8. sv được sử dụng AI để tham khảo.
==============================
DEADLINE: 26/10/2025
==============================
./.
