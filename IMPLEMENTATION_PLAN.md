# Kế hoạch triển khai 37 màn hình Figma bằng React

Triển khai theo năm segment, mỗi lần một segment. [Figma Design Audit](figma-design-audit.html) cung cấp danh mục frame, node ID, cấu trúc layer và các thông số đã xác minh. Đối chiếu font, màu, asset và trạng thái còn thiếu với Figma trước khi code màn hình liên quan. Bản đầu dùng dữ liệu mẫu vì chưa có API. [File Figma](https://www.figma.com/design/a1iDABntTwsXRi4wbAjRaH/Untitled?node-id=207-1072)

## Quy trình cho agent chạy Goal

1. Mỗi lần chỉ triển khai segment người dùng giao. Bắt đầu với Home nếu chưa có segment nào được duyệt. Kiểm tra code đã được duyệt và tận dụng component, CSS, fixture đã có trước khi tạo mới.
2. Implement đúng các màn hình trong segment. Kiểm tra sơ bằng `npm run build`, mở các route vừa làm, xem bố cục ở 1440 px, rồi thử một chiều rộng lớn hơn và một chiều rộng nhỏ hơn để kiểm tra giới hạn kích thước. Thử nhanh luồng chính và báo lại các chỗ chưa có dữ liệu hoặc chưa kiểm chứng. QA chi tiết do người dùng thực hiện.
3. **Xong một segment thì dừng và trả kết quả.** Nêu route để người dùng tự test, các component hoặc class đã dùng lại, và các phần có khả năng reuse ở segment kế tiếp. Chờ người dùng test, xác nhận và giao segment tiếp theo. Quy tắc này áp dụng cả với lượt tự tiếp tục trong chế độ Goal. Khi chưa có xác nhận, giữ nguyên điểm dừng.
4. Duy trì trạng thái cho từng segment. Chỉ coi toàn bộ dự án hoàn thành sau khi đủ năm segment và người dùng đã xác nhận kết quả. Ưu tiên DRY và KISS. Trích phần trùng khi đã có nơi dùng thực tế, với API đơn giản và tên rõ nghĩa.

## Công nghệ

| Công nghệ | Phạm vi dùng |
| --- | --- |
| React, TypeScript, Vite, npm | SPA theo template React + TypeScript của `npm create vite@latest` |
| `react-router-dom` | Import `BrowserRouter`, `Routes`, `Route`, `NavLink` và hooks điều hướng từ `react-router-dom` |
| Tailwind CSS v4, `@tailwindcss/vite`, CSS Modules | `src/index.css` giữ token, typography và các class bố cục dùng chung. `.module.css` giữ style của page hoặc component. |
| Redux Toolkit, React Redux | State dùng ở nhiều nơi hoặc qua nhiều route khi có nhu cầu thực tế. Giữ state nhỏ trong component và bộ lọc cần chia sẻ trong URL. |
| React Hook Form, Zod, `@hookform/resolvers` | State form, schema và thông báo lỗi của các luồng có nhập liệu |
| Apache ECharts | Biểu đồ dashboard và báo cáo. Import các loại chart cần dùng từ `echarts/core` và các module tương ứng. |
| SVGR, `vite-plugin-svgr` | Import SVG từ Figma bằng hậu tố `?react` |
| ESLint, Prettier | Giữ quy ước lint và format nhất quán trên nền template Vite |

[Vite](https://vite.dev/guide/) · [react-router-dom](https://www.npmjs.com/package/react-router-dom) · [Tailwind CSS](https://tailwindcss.com/docs/functions-and-directives) · [Redux Toolkit](https://redux.js.org/introduction/installation/) · [React Hook Form](https://react-hook-form.com/docs/useform) · [ECharts](https://echarts.apache.org/handbook/en/basics/import/) · [SVGR cho Vite](https://github.com/pd4d10/vite-plugin-svgr)

## Cấu trúc thư mục

Giữ entry point và cấu hình theo Vite. Cây minh họa các thư mục sẽ xuất hiện theo từng segment khi có code dùng đến.

```text
project/
├── public/
├── src/
│   ├── assets/
│   ├── component/                 # Dùng từ ít nhất hai thư mục page
│   │   ├── PageChart.tsx
│   │   └── PageChart.css
│   ├── layout/
│   │   ├── DashboardLayout.tsx
│   │   └── DashboardLayout.css
│   ├── mock-data/                 # Dữ liệu mẫu dùng ở nhiều page
│   ├── pages/
│   │   ├── home/                  # Dashboard và Analytics
│   │   ├── pages/                 # Profile, Users, Account, Projects và các trang độc lập
│   │   ├── applications/          # Kanban, Wizard, Data tables, Calendar
│   │   ├── e-commerce/            # Products và Orders
│   │   └── authentication/        # Sign Up, Sign In, Forgot Password
│   ├── type/                      # Kiểu dữ liệu dùng ở nhiều page
│   ├── App.tsx                      # Route và layout cấp ứng dụng
│   ├── index.css
│   ├── main.tsx
│   └── store.ts                     # Thêm khi có state dùng chung
├── index.html
├── package.json
└── vite.config.ts
```

- Các page trong `src/pages/` được gom theo nhóm và nhóm con trên Sidebar. Schema, fixture, chart options và CSS riêng nằm cạnh page sử dụng. Các bước Wizard hoặc biến thể của cùng một page có thể cùng thư mục, với route riêng để kiểm tra từng frame.
- `src/component/` nằm ngang hàng với `src/pages/`. Chỉ chuyển component vào đây khi ít nhất hai page thực sự dùng nó. Component và CSS của nó nằm cạnh nhau.
- Ưu tiên tìm icon tương ứng trong `src/assets/` trước khi dùng icon thư viện. Import SVG qua SVGR bằng hậu tố `?react`. Icon đơn sắc dùng `currentColor` và lấy màu từ CSS của nơi sử dụng. Dùng icon thư viện khi assets chưa có icon tương ứng.
- Dùng `src/layout/` cho khung trang như `DashboardLayout`. Thêm `src/mock-data/` và `src/type/` khi nhiều page dùng chung dữ liệu mẫu hoặc kiểu dữ liệu.
- `src/main.tsx` nạp `index.css` và các provider cần thiết. `src/App.tsx` ghép route. Giữ các file Vite hiện có và chỉ thêm folder hoặc lớp trừu tượng khi có nhu cầu.

## Design token và class CSS dùng chung

Dùng **file `src/index.css`** của template Vite để chứa các nhóm sau:

- **Màu sắc** theo vai trò như nền card, chữ chính, chữ phụ, accent và border.
- **Typography** dùng Lato qua `--font-ui`. Tiêu đề Top Bar dùng `text-page-title` và chữ trong ô tìm kiếm dùng `text-body`. Cả hai dùng Lato Bold (`700`). Chọn thẻ heading theo cấp nội dung. Dùng preset trong `@layer base` và class tiêu đề theo vai trò khi cần.
- **Bố cục và container** gồm vài class có ý nghĩa chung như `.layout-stack`, `.layout-stack-to-row`, `.page-content` và `.surface-card` khi có sử dụng. Quy tắc riêng của từng page nằm trong file CSS của page đó.
- **Kích thước tái dùng** như khoảng cách và bán kính card. Dùng cùng token màu và font cho chart options khi phù hợp.

```css
/* src/index.css */
@import "tailwindcss";

@theme {
  --color-surface-default: #ffffff;
  --color-text-primary: #3a3541;
  --color-brand: #6e39cb;
  --radius-card: 8px;
}

@theme static {
  --font-ui: "Lato", sans-serif;
  --text-body: 14.2px;
  --text-page-title: 25.6px;
}

@layer components {
  .layout-stack {
    @apply flex min-w-0 flex-col;
  }

  .layout-stack-to-row {
    @apply flex min-w-0 flex-col;

    @variant md {
      @apply flex-row;
    }
  }

  .page-heading {
    @apply text-page-title font-bold text-brand;
  }
}
```

| Token CSS | Cỡ chữ | Class và mục đích sử dụng |
| --- | --- | --- |
| `--text-micro` | 10 px | `text-micro` cho nhãn nhỏ, badge và chú thích phụ |
| `--text-small` | 12.6 px | `text-small` cho caption, nhãn phụ và nút nhỏ |
| `--text-body` | 14.2 px | `text-body` cho nội dung chính, ô tìm kiếm và nhãn dữ liệu ECharts |
| `--text-large` | 16 px | `text-large` cho nội dung cần nhấn như danh sách Top Countries và nhãn trục X/Y của ECharts |
| `--text-subtitle` | 18 px | `text-subtitle` cho tiêu đề phụ như My Profile |
| `--text-section-title` | 20.3 px | `text-section-title` cho tiêu đề section và biểu đồ |
| `--text-card-title` | 22.8 px | `text-card-title` cho tên gói và các chỉ số cỡ vừa |
| `--text-page-title` | 25.6 px | `text-page-title` cho tiêu đề trang ở Top Bar |
| `--text-display` | 28.8 px | `text-display` cho KPI cỡ lớn, ví dụ Analytics |

| Heading | Preset hiện có trong `src/index.css` |
| --- | --- |
| `h1` | Preset base `text-display font-bold` (28.8 px, 700) |
| `h2` | Tiêu đề section và biểu đồ dùng `.section-heading` với `text-section-title font-medium` (20.3 px, 500). Thẻ `h2` chưa có preset base riêng. |
| `h3` | Preset base `text-card-title font-bold` (22.8 px, 700) |
| `h4` | Preset base `text-section-title` (20.3 px), kế thừa độ đậm |

Dùng các class trên trong CSS qua `@apply`. Với Dashboard, ba cỡ số lớn đã có dùng token riêng `--text-dashboard-metric` (48 px), `--text-dashboard-earnings` (62 px) và `--text-dashboard-active-users` (64 px). `EChart` đọc `--font-ui` và các token cỡ chữ từ CSS khi khởi tạo. Nhãn trục dùng `--text-large`, tooltip dùng `--text-body`.

`.layout-stack-to-row` biểu diễn mẫu `flex flex-col md:flex-row` và là nền để làm responsive sau. Giữ bố cục desktop theo frame Figma trong từng segment. File CSS của page hoặc component dùng `@reference` trỏ đến `src/index.css` khi cần utility hoặc token Tailwind.

**Import trực tiếp file `.css` và dùng `className` dạng chữ trong TSX.** Đặt tên class riêng theo tiền tố page hoặc component, ví dụ `analytics-grid` hoặc `sidebar-group-title`, để tránh trùng trong toàn ứng dụng. Toàn bộ utility Tailwind nằm trong CSS qua `@apply`. Dùng pseudo-class hoặc `data-state` và `data-size` cho các biến thể giao diện.

```css
/* src/pages/home/AnalyticsPage.css */
@reference "../../index.css";

.analytics-grid {
  @apply grid min-w-0 gap-[30px];
}
```

## Giới hạn kích thước và khoảng cách responsive

- Dùng frame rộng **1440 px** làm mốc. Lấy `max-width` và `max-height` của từng card, form, biểu đồ và panel từ bounding box của component trong [Figma Design Audit](figma-design-audit.html) hoặc từ node Figma tương ứng. Ghi số liệu và node vào plan khi tới mỗi segment. Đo layer chứa component, kể cả padding và border, và giữ kích thước trong CSS với `@apply`.
- **Trên 1440 px**, giữ các component trong kích thước tham chiếu. Phân bổ chiều rộng dư vào padding hai bên hoặc gap giữa các nhóm nội dung. `DashboardLayout` giữ sidebar 218 px và vùng nội dung tối đa 1162 px. Khi chiều rộng khả dụng là 1440 px, gutter là 30 px mỗi bên. Gutter tăng đối xứng khi viewport rộng hơn và nhường chỗ cho thanh cuộn trình duyệt nếu cần.
- **Từ 1440 px trở xuống**, cho phép card thu hẹp, grid giảm số cột, các cụm xếp dọc và nội dung đổi dòng. Giữ trần chiều cao ở bố cục desktop tham chiếu. Ở bố cục hẹp, ưu tiên chiều cao theo nội dung để form, bảng và nội dung xuống dòng vẫn đọc và thao tác được. Khi panel có trần chiều cao, cho phần nội dung động cuộn bên trong nếu vượt trần.
- Áp dụng giới hạn ở lớp CSS của component hoặc page phụ trách bố cục. Với component dùng lại như biểu đồ, đặt giới hạn theo card chứa nó. Các thành phần con có nội dung biến đổi dùng chiều cao tự nhiên khi audit chưa có kích thước tham chiếu phù hợp.

Các số đo dưới đây là chiều rộng × chiều cao tính theo px từ audit của Home và Pages. Khi Figma dùng kích thước lẻ, làm tròn đến px gần nhất để ghi trong CSS.

| Màn hình | Giới hạn tham chiếu từ audit |
| --- | --- |
| Khung dùng chung | Sidebar 218 × 1200. Ô tìm kiếm 330 × 46. |
| Dashboard | Graph 862 × 572, phần vẽ 625 × 237, mỗi metric 189 × 162. Sales by Age 862 × 410. Earnings 270 × 344, Earnings by item 270 × 321, Impressions 270 × 287. |
| Analytics | Cụm KPI 1162 × 167. Sales Funnel 845 × 340, Device Category 287 × 340, Watchlists 845 × 354, Top Countries 287 × 354. |
| All Projects | Panel 1162 × 1069, card dự án 300 × 200. |
| New User | Stepper 1022 × 150, form About me 1022 × 591. |
| Invoice | Panel 750 × 883, nhóm thanh toán 750 × 784. |
| Security | Form 750 × 702, Devices 318 × 702. |
| Team | Panel thành viên 1162 × 1069. |
| Billing | Basic Plan và Payment Method 565 × 200 mỗi card. Billing History 1160 × 640. |
| New Project | Form 750 × 766. |
| Profile | My Profile 262 × 1069, metric 280 × 108, Actions 280 × 320, Followers 564 × 320. Interaction và Best Time 422 × 279 mỗi card. Gender 351 × 272, Age Range 493 × 272. |
| Report | Cụm KPI 1162 × 192, Sales 1162 × 382, Loan Income và Payment 566 × 330 mỗi card. |
| Setting | Personal Info 750 × 980, Your Photo 382 × 365, Google 382 × 108. |
| Timeline | Panel Light và Dark 500 × 1074 mỗi panel. |
| Pricing | Card gói 350 × 446. |
| Charts | Card 565 × 404, riêng Pie 564 × 404. |
| Notification | Alerts 531 × 702, Toasts panel 531 × 232, ô thao tác 110 × 89. |
| Chat | Khung danh sách 250 × 826, danh sách liên hệ 250 × 767, khung hội thoại 882 × 767, nội dung bong bóng tối đa 370 px. |

Khi một nhóm thuộc tính Tailwind xuất hiện từ lần thứ tư, chuyển nhóm vào `src/index.css` với tên dùng chung và thay các nơi sử dụng.

## Format TSX

- Thứ tự trong file là imports → types → constants hoặc hàm thuần → component. Tách các nhóm bằng dòng trống.
- Trong component, tách hooks/state, biến dẫn xuất, handler và `return` bằng dòng trống. Bỏ nhóm không dùng. Tên component dùng PascalCase, thư mục page dùng kebab-case.
- Comment ngắn ngay trên component hoặc section quan trọng, mô tả phần đó trong Figma. Ví dụ `Bảng người dùng.`, `Biểu đồ Sales Funnel.`, `Thẻ Top Countries.`

```tsx
import { useState } from "react";

import { SalesFunnelCard } from "./SalesFunnelCard";
import { TopCountriesCard } from "./TopCountriesCard";
import { getSalesSeries } from "./analytics.fixtures";
import "./AnalyticsPage.css";

type Period = "day" | "week" | "month";

const DEFAULT_PERIOD: Period = "day";

export function AnalyticsPage() {
  const [period, setPeriod] = useState<Period>(DEFAULT_PERIOD);

  const salesSeries = getSalesSeries(period);

  function handlePeriodChange(nextPeriod: Period) {
    setPeriod(nextPeriod);
  }

  return (
    <main className="analytics-grid">
      <h1 className="page-heading">Analytics</h1>

      {/* Biểu đồ Sales Funnel trong Figma. */}
      <SalesFunnelCard
        period={period}
        series={salesSeries}
        onPeriodChange={handlePeriodChange}
      />

      {/* Thẻ Top Countries trong Figma. */}
      <TopCountriesCard />
    </main>
  );
}
```

## Segment 1 · Home (2 frame)

**Đã triển khai Home.** `/dashboard` và `/analytics` dựa trên ảnh hai frame Figma và số đo trong audit. Hai route dùng chung `DashboardLayout`, Sidebar, Top Bar và khung ECharts. Đã kiểm tra nhanh hai route, đổi Watchlists sang Week và đổi kỳ Sales Funnel. Avatar và một số chuỗi dữ liệu biểu đồ lấy từ dữ liệu mẫu. Người dùng đã yêu cầu chuyển sang Pages.

| Nhóm | Frame Figma | URL kiểm tra | Phần chính |
| --- | --- | --- | --- |
| Home | Dashboard · `207:682` | `/dashboard` | KPI, earnings, Graph, Best time và Followers |
| Home | Analytics · `207:954` | `/analytics` | KPI, Sales Funnel, Device Category, Top Countries và Watchlists |
| Pages | All projects · `207:1142` | `/projects` | Danh sách dự án và toolbar |
| Pages | New users · `207:1173` | `/users/new` | Biểu mẫu người dùng mới |
| Pages | Invoice · `207:1212` | `/billing/invoices/demo` | Thông tin hóa đơn và các dòng tính phí |
| Pages | Security · `207:1270` | `/settings/security` | Cài đặt bảo mật và thiết bị |
| Pages | Team · `207:1319` | `/team` | Danh sách thành viên và vai trò |
| Pages | Billing · `207:1374` | `/billing` | Thông tin thanh toán và lịch sử |
| Pages | New project · `207:1443` | `/projects/new` | Biểu mẫu dự án |
| Pages | Profile overview · `207:1475` | `/profile` | Hồ sơ, KPI, Followers, Interaction và nhân khẩu học |
| Pages | Report · `207:1730` | `/reports` | Bộ lọc, KPI và biểu đồ báo cáo |
| Pages | Setting · `207:1955` | `/settings` | Cài đặt chung |
| Pages | Time line · `207:2006` | `/timeline` | Hai cột timeline theo frame |
| Pages | Pricing page · `207:2032` | `/pricing` | Thẻ gói và hành động theo thiết kế |
| Pages | Chart · `207:2049` | `/charts` | Line, bar, gradient line và pie |
| Pages | Notification · `207:2225` | `/notifications` | Toast Success, Warning, Danger và Secondary |
| Pages | Chat · `207:2262` | `/chat` | Danh sách hội thoại, luồng tin nhắn và ô soạn |
| Applications | Kanban · `207:2500` | `/apps/kanban` | Cột, thẻ công việc, bộ lọc và thao tác chuyển cột |
| Applications | Wizard · `207:2566` | `/apps/wizard/about` | Bước About |
| Applications | Wizard · `207:2617` | `/apps/wizard/account` | Bước Account |
| Applications | Wizard · `207:2660` | `/apps/wizard/address` | Bước Address |
| Applications | Data tables · `207:2697` | `/apps/data-tables` | Bảng, toolbar và các control theo frame |
| Applications | Calendar · `207:2792` | `/apps/calendar` | Lịch tháng và panel sự kiện |
| E-commerce | Product · `207:2947` | `/commerce/products/new/info` | Bước Product Info |
| E-commerce | Product · `207:2982` | `/commerce/products/new/combined` | Bản hiển thị nhiều section trên cùng trang |
| E-commerce | Product · `207:3007` | `/commerce/products/new/media` | Bước Media và upload preview |
| E-commerce | Product · `207:3042` | `/commerce/products/new/social` | Bước Social dự kiến, đối chiếu frame trước khi gắn route chính thức |
| E-commerce | Product · `207:3078` | `/commerce/products/new/pricing` | Bước Pricing dự kiến, đối chiếu frame trước khi gắn route chính thức |
| E-commerce | Product list · `207:3112` | `/commerce/products` | Bảng sản phẩm và bộ lọc |
| E-commerce | Order list · `207:3219` | `/commerce/orders` | Bảng đơn hàng và trạng thái |
| E-commerce | Order list · `207:3338` | `/commerce/orders/demo` | Chi tiết đơn hàng, giao hàng và tổng tiền |
| Auth | Signup · `207:3420` | `/auth/signup` | Layout hai nửa và form đăng ký |
| Auth | Sign in · `207:3444` | `/auth/sign-in` | Layout hai nửa và form đăng nhập |
| Auth | Signup · `207:3469` | `/auth/signup/card-a` | Biến thể Signup Card A |
| Auth | Signup · `207:3488` | `/auth/signup/card-b` | Biến thể Signup Card B |
| Auth | Login · `207:3507` | `/auth/login` | Biến thể Login |
| Auth | Forgot password · `207:3532` | `/auth/forgot-password` | Yêu cầu đặt lại mật khẩu |

## Segment 2 · Pages (15 frame)

**Đã triển khai 15 route.** Dùng ảnh các frame Figma và kích thước từ audit. Dùng lại DashboardLayout, Sidebar, Top Bar và ECharts. `Field`, `UploadField`, `Avatar`, `PageChart` và các class trong `src/index.css` được dùng trên nhiều trang. Form, thanh toán, lời mời và chat chạy bằng dữ liệu demo. Tin nhắn thoại có giao diện mẫu. Đã mở 15 route, kiểm tra validation và tạo dự án, đổi kỳ Report, gửi tin nhắn demo, chạy lint và build.

| Frame Figma | URL kiểm tra | Phần chính |
| --- | --- | --- |
| Dashboard · `207:682` | `/dashboard` | KPI, earnings, Graph, Best time và Followers |
| Analytics · `207:954` | `/analytics` | KPI, Sales Funnel, Device Category, Top Countries và Watchlists |

## Segment 3 · Application (6 frame)

**Đã triển khai 6 frame.** Làm Kanban, Calendar, Data tables và ba bước Wizard. Đặt phần riêng của Wizard, schema theo bước và logic chuyển bước trong folder Wizard. Khi chuyển bước, validate phần hiện tại và khôi phục bản nháp khi quay lại. Kiểm nhanh đổi bước, chuyển cột và mở lịch. **Dừng để người dùng duyệt Application.**

| Frame Figma              | URL kiểm tra           | Phần chính                                        |
| ------------------------ | ---------------------- | ------------------------------------------------- |
| Kanban · `207:2500`      | `/apps/kanban`         | Cột, thẻ công việc, bộ lọc và thao tác chuyển cột |
| Wizard · `207:2566`      | `/apps/wizard/about`   | Bước About                                        |
| Wizard · `207:2617`      | `/apps/wizard/account` | Bước Account                                      |
| Wizard · `207:2660`      | `/apps/wizard/address` | Bước Address                                      |
| Data tables · `207:2697` | `/apps/data-tables`    | Bảng, toolbar và các control theo frame           |
| Calendar · `207:2792`    | `/apps/calendar`       | Lịch tháng và panel sự kiện                       |

**Kích thước tham chiếu từ audit (rộng × cao, px)**

- Kanban có panel 1162 × 1282 (`207:2510`) và vùng bảng 1102 × 1005 (`207:2535`). Ba cột lần lượt 357 × 832, 357 × 599 và 298 × 945 (`207:2536`, `207:2546`, `207:2553`). Thẻ ở hai cột đầu 297 × 143, ở cột cuối 268 × 143 (`207:2542`, `207:2556`).
- Wizard có card About 750 × 640 (`207:2576`), Account 750 × 645 (`207:2627`) và Address 750 × 405 (`207:2688`). Data Tables có panel 1162 × 910 (`207:2700`).
- Calendar có lịch tháng 851 × 986 (`207:2795`), panel sự kiện 281 × 986 (`207:2935`) và thẻ sự kiện 251 × 105 (`207:2938`).

## Segment 4 · E-commerce App (8 frame)

**Đã triển khai 8 frame.** Tách Add Product (bốn bước) và Edit Product thành hai page. Edit Product có route `/commerce/products/:productId/edit`, tải dữ liệu hiện có vào form và lưu thay đổi theo ID. Dùng lại các section form hay schema giữa hai page khi cấu trúc thực tế trùng. Làm Product List, Order List và Order Detail. Đối chiếu lại thứ tự Social/Pricing theo node trước khi gắn route chính thức. Kiểm nhanh mở Edit Product từ danh sách, dữ liệu ban đầu và thao tác lưu demo. **Dừng để người dùng duyệt E-commerce App.**

| Frame Figma               | URL kiểm tra                     | Phần chính                                                           |
| ------------------------- | -------------------------------- | -------------------------------------------------------------------- |
| Product · `207:2947`      | `/commerce/products/new/info`    | Bước Product Info                                                    |
| Edit Product · `207:2982` | `/commerce/products/demo/edit`   | Form chỉnh sửa sản phẩm, nạp dữ liệu sản phẩm theo ID                |
| Product · `207:3007`      | `/commerce/products/new/media`   | Bước Media và upload preview                                         |
| Product · `207:3042`      | `/commerce/products/new/social`  | Bước Social dự kiến, đối chiếu frame trước khi gắn route chính thức  |
| Product · `207:3078`      | `/commerce/products/new/pricing` | Bước Pricing dự kiến, đối chiếu frame trước khi gắn route chính thức |
| Product list · `207:3112` | `/commerce/products`             | Bảng sản phẩm và bộ lọc                                              |
| Order list · `207:3219`   | `/commerce/orders`               | Bảng đơn hàng và trạng thái                                          |
| Order list · `207:3338`   | `/commerce/orders/demo`          | Chi tiết đơn hàng, giao hàng và tổng tiền                            |

**Kích thước tham chiếu từ audit (rộng × cao, px)**

- Add Product có card Info 750 × 461 (`207:2974`), Media 750 × 376 (`207:3034`), Social 750 × 461 (`207:3069`) và Pricing 750 × 356 (`207:3105`), theo thứ tự frame dự kiến ở trên. Vùng upload trong Media 560 × 200 (`207:3037`).
- Edit Product có panel 1162 × 1212 (`207:2985`) chứa ba card form 750 × 399, 750 × 399 và 750 × 294 (`207:2986`, `207:2993`, `207:3001`).
- Product List và Order List đều có panel 1162 × 910 (`207:3114`, `207:3221`). Order Detail có panel 1132 × 745 (`207:3365`), với hai card 355 × 176 (`207:3370`, `207:3377`) và hai card 512 × 180, 512 × 178 (`207:3384`, `207:3402`).

## Segment 5 · Login / Signup (6 frame)

**Đã triển khai 6 frame.** Làm các frame Signup, Sign in, Login và Forgot Password. Dùng React Hook Form và Zod, để mật khẩu trong state form. Dùng fixture cho phản hồi submit khi chưa có API. Kiểm nhanh điều hướng giữa các form và validation cơ bản. **Dừng để người dùng duyệt Login / Signup và xác nhận toàn bộ dự án.**

| Frame Figma                  | URL kiểm tra            | Phần chính                       |
| ---------------------------- | ----------------------- | -------------------------------- |
| Signup · `207:3420`          | `/auth/signup`          | Layout hai nửa và form đăng ký   |
| Sign in · `207:3444`         | `/auth/sign-in`         | Layout hai nửa và form đăng nhập |
| Signup · `207:3469`          | `/auth/signup/card-a`   | Biến thể Signup Card A           |
| Signup · `207:3488`          | `/auth/signup/card-b`   | Biến thể Signup Card B           |
| Login · `207:3507`           | `/auth/login`           | Biến thể Login                   |
| Forgot password · `207:3532` | `/auth/forgot-password` | Yêu cầu đặt lại mật khẩu         |

**Kích thước tham chiếu từ audit (rộng × cao, px)**

- Signup và Sign in dạng hai nửa có vùng minh họa 720 × 1100 (`207:3421`, `207:3445`). Vùng form Signup 330 × 551 (`207:3433`), Sign in 344 × 540 (`207:3457`).
- Signup Card A, Signup Card B và Login dùng card 1279 × 824 (`207:3470`, `207:3489`, `207:3508`) và vùng minh họa 619 × 784 (`207:3471`, `207:3490`, `207:3509`). Hai form Signup 330 × 414 (`207:3476`, `207:3495`). Form Login 344 × 533 (`207:3514`).
- Forgot Password có card 730 × 515 (`207:3533`) và form 330 × 266 (`207:3534`).

## Bàn giao sau mỗi segment

Gửi danh sách URL đã làm, kết quả kiểm tra sơ, đối chiếu Figma còn thiếu và đề xuất phần có thể dùng lại. Các URL có ID mẫu sử dụng fixture để người dùng mở trực tiếp. Chỉ khi có xác nhận của người dùng mới chuyển trạng thái segment sang đã duyệt và bắt đầu segment kế tiếp.
