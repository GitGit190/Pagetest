# Khôi phục Week3

Dựng lại từ nhật ký của chat Week3 và bộ khung React + TypeScript của Vite còn lưu trên máy. Giữ cấu trúc `src/pages`, `src/component`, `src/layout`, `src/assets`, dữ liệu mẫu và điều hướng cho 37 màn hình theo plan. Nội dung chỉnh sửa Team gồm tên 12.6 px, email 10 px, cùng nhóm Role/Delete/Edit với gap 17 px. Style dùng chung nằm trong `src/index.css`. ECharts dùng nhãn trục 16 px và marker trên biểu đồ Gender.

## Phần thiếu hoặc dựng lại

- Các SVG sau dùng hình thay thế từ Lucide với `currentColor` vì nhật ký không có nguyên văn các đường vẽ gốc. `click.svg`, `cloud.svg`, `desktop.svg`, `laptop.svg`, `more.svg`, `notification.svg`, `pdf.svg`, `phone.svg`, `plus.svg`, `sale.svg`, `setting.svg`, `tablet.svg`, `user.svg`.
- Bản Design Audit HTML giữ danh sách 37 frame và các số đo đọc lại được. Dữ liệu layer đầy đủ và mẫu chi tiết Kanban chưa khôi phục được. Trình nhập JSON và plugin trong `figma-audit-export/` được giữ để nạp lại dữ liệu.
- Một số phần của Dashboard, Analytics và cấu hình ECharts đã được ghép lại từ phiên bản trong nhật ký. Bản khôi phục có thể khác về chi tiết hình ảnh, trình bày hoặc dữ liệu mẫu. Những thay đổi chỉ có trên ổ D và chưa xuất hiện trong chat không có trong bản này.
- `package-lock.json` được tái tạo từ npm cache. `node_modules`, bản build, lịch sử Git và dữ liệu lưu cục bộ của trình duyệt không được chép.

## Chạy dự án

```powershell
Set-Location C:\DTBK\Week3
npm ci
npm run dev
```

Đã chạy `npm run build` và `npm run lint` trên bản khôi phục trước khi chép.
