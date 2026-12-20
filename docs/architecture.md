# Kiến trúc landing Astro

Tài liệu này mô tả implementation trong `signapse-landing`. Requirement/design và quyết định được tham chiếu từ [planning](https://github.com/signapse-group/signapse-planing/blob/main/ui-design/references/landing/README.md); triển khai theo task đã giao.

## Ownership

| Trách nhiệm                   | Source trong repo                                                                                                                                    |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Static routes VI/EN           | src/pages/[lang]/index.astro, SUPPORTED_LOCALES trong src/i18n/config.ts                                       |
| Blog SSR VI/EN                 | src/pages/[lang]/blogs/index.astro, src/pages/[lang]/blogs/[slug].astro; mỗi request đọc public API, `no-store`                                             |
| Root entry                    | src/pages/index.astro, landing tiếng Việt; noindex để tránh duplicate                                                                                |
| HTML/head/analytics           | src/layouts/BaseLayout.astro, src/lib/landing-metadata.ts                                                                                            |
| Bố cục/static copy            | src/components/landing/LandingPage.astro                                                                                                             |
| Header/menu/locale/dashboard  | landing-header.tsx, landing-header-shell.tsx, landing-navigation-disclosure.tsx, landing-locale-links.tsx                                            |
| Capability/deep links         | landing-capability-strip.tsx, native details trước hydration, Base UI Popover sau hydration                                                          |
| Hero decoration               | LandingCurrencyBackground.astro; SVG glyph tiền tệ tĩnh, aria-hidden                                                                                 |
| Hero WebGL                    | landing-context-figure.tsx + CSS module; SVG cùng footprint, Three.js dynamic import                                                                 |
| Showcase chung                | landing-feature-showcase.tsx + CSS module; ownership active step/scroll và progress refs                                                             |
| Bốn demo                      | landing-knowledge-graph-demo*, landing-market-chart-demo*, landing-ai-conversation-_, landing-scheduled-telegram-demo_, landing-telegram-windows.tsx |
| Playback conditions           | landing-playback.ts; viewport, active, document visibility và reduced motion                                                                         |
| Audience                      | landing-audience-section.tsx, landing-audience-figure.tsx; four choices, canvas + SVG fallback                                                       |
| Provider/footer/CTA           | LandingProviderMarquee.astro, LandingFooter.astro, LandingActionButton.astro, landing-access.ts                                                      |
| Form liên hệ                    | LandingPage.astro giữ copy/email fallback tĩnh ở #access; landing-contact-form.tsx gửi JSON tới public API origin được cấu hình riêng. |
| Locale URLs                  | src/i18n/routing.ts; withLocalePath/buildLandingLocaleHref |
| Copy                          | src/i18n/messages.ts; typed VI/EN, Privacy Policy, fixture labels và metadata                                                                         |
| Blog renderer/API             | blog-content.tsx (structured content v1), src/lib/public-blog-api.ts, src/lib/public-blog-runtime.ts                                                |
| Public user guides            | src/content.config.ts, src/content/user-guides/*.md, src/lib/user-guides.ts; four groups, localized routes and complete-batch approval gate               |
| Tokens/font faces             | src/components/landing/landing-page.module.css, src/styles/global.css, src/styles/fonts.css                                                          |
| Verification                  | tests/models/, tests/e2e/, playwright.config.ts                                                                                                      |

## Rendering và hydration

Astro prerender homepage `/`, `/vi`, `/en`, và Documentation index `/vi/docs`, `/en/docs` ở build time. Guide article routes chỉ được sinh từ bộ đủ mười cặp VI/EN đã duyệt; bộ thiếu hoặc draft không tạo route bài. Blog list/detail dùng Cloudflare Worker SSR ở mỗi request; server gọi `GET /blogs/public` hoặc `GET /blogs/public/{slug}` với `cache: 'no-store'`, và response HTML không cho browser/CDN cache nội dung. BaseLayout gắn `.landingRoot` và `data-landing-theme="fixed-signapse"` lên body của mọi trang, kể cả Blog error states; token nền tảng chỉ khai báo tại `landing-page.module.css`, page CSS không chép lại `--landing-*`. Header và capability dùng client:load để navigation/deep link sẵn sàng sớm. Context, Audience và showcase dùng client:idle, giữ SSR hoàn chỉnh; observer bên trong quyết định tải/run khi cần. Không phụ thuộc directive client:visible vì browser thiếu IntersectionObserver vẫn cần fallback không lỗi.

Header dùng sáu item trực tiếp, gồm Docs và Contact; chữ Docs và mũi tên cùng mở một menu có liên kết tới mục lục và các bài đã duyệt theo nhóm. Mobile menu phẳng và locale disclosure dùng native details/summary nên vẫn dùng được trước hydration. Header không còn roadmap placeholder hoặc Contact CTA riêng. Capability dùng native details ở SSR/noJS và cùng dictionary để dựng Popover sau hydration. Showcase SSR giữ bốn copy/proof trong luồng tự nhiên; khi có observer, desktop từ 1024px dùng một vị trí sticky cho demo active. AI/Telegram runner tải bằng dynamic import bên trong showcase; code preview tồn tại khi đang tải hoặc tải lỗi.

Audience đồng bộ selection theo direct hash và click anchor, kể cả khi click lại cùng hash sau khi đổi lựa chọn bằng button; cleanup cả hai listeners khi unmount. Phone constants trong `landing-access.ts` giữ số hiển thị `0933.80.99.36` và URI `tel:+84933809936`; contact và Footer render link trong HTML Astro, không phụ thuộc JavaScript. Privacy Policy dùng contact riêng `mailto:Afinance.verify@gmail.com` / `tel:+84967743713`, tách biệt với contact chung của landing. Thay đổi header/contact ngày 2026-10-08 giữ nguyên copy landing đã chốt, trừ nhãn navigation mới, nhãn điện thoại và eyebrow/heading liên hệ được người dùng yêu cầu đổi. Form không còn heading/dòng hướng dẫn đầu card và viền ngoài; accessible name tham chiếu heading section, required labels/validation vẫn giữ nguyên. Footer chỉ được review, source/copy không đổi trong lượt sửa contact/header này.

Theo plan tiếp theo được người dùng duyệt, Footer dùng ba nhóm brand/Khám phá/Liên hệ, bốn nhãn navigation trong dictionary header và link Privacy Policy sau Blog. Links section dùng local hash trên landing và `/{locale}#…` trên Blog; contact label là Gửi lời nhắn, logo label là Trang chủ, `.footerLink` giữ focus và vùng bấm mobile 44 px. Hero H1 giảm 32/48/56 px; Audience H2 dùng cùng 30/36 px với Providers/contact; item titles giảm 18/20/22 px. Showcase vẫn 18/20 px; không đổi copy các section, renderer, font family hoặc token nền tảng.

## Demo và playback

Dữ liệu mẫu và timeline là source trực tiếp trong repo. Không fetch backend hoặc tạo tác động gửi tin/giao dịch. Các form minh họa inert; Market Chart có nút đóng detail, còn step selection và Hero interaction là các controls thực.

| Demo               | Chu kỳ    | Các trạng thái chính                                                                              |
| ------------------ | --------- | ------------------------------------------------------------------------------------------------- |
| Knowledge Graph    | 22.5 giây | Ingestion → extracting/resolving/linking → graph updated → inspect narrative/event/news.          |
| Market Chart       | 26 giây   | Tick giá mỗi 0.5 giây → nguồn tin/annotation → detail → ba outcome.                               |
| AI Conversation    | 27 giây   | Hai lượt nhập/gửi câu hỏi, thinking, streamed response, evidence/scenarios và complete.           |
| Scheduled Telegram | 20 giây   | Chọn asset/time/language → schedule → analysis → sending/delivered, giữ final state từ 12.2 giây. |

canPlay = active && inView && pageVisible && !reducedMotion. Ngưỡng observer renderer là 0.2. Graph/AI/Telegram reset clock khi inactive/offscreen; tab visibility pause/resume giữ elapsed. Market Chart giữ elapsed qua pause/reselection. Tiến trình badge dùng clock playback; không chuyển thành scroll progress.

Reduced motion giữ final proof, không autoplay. Không IntersectionObserver giữ toàn bộ proof trong natural flow. Các effect cleanup animation controls, observers, listeners và requestAnimationFrame. Three renderer cap pixel ratio ở 1.75, dừng khi ngoài viewport/tab ẩn hoặc reduced-motion idle, dispose geometry/material/texture/renderer.

## Assets và integration

public/ chỉ chứa logo, favicon, provider SVG + NOTICE, Telegram icon, WOFF2 + OFL và social PNG. Font được self-host; font-face declarations là nguồn cấu hình, không cần tải font từ app khác. Hai social card 1200×630 theo locale nằm trong public/social/; cập nhật ở đây khi brand/metadata đổi.

Shared Header render link HTML `/{locale}` trên origin ứng dụng sản phẩm lấy từ `PUBLIC_APP_ORIGIN` lúc build. Root `/` dùng VI. Link điều hướng trong tab hiện tại và dùng được trước hydration. Ứng dụng sản phẩm sở hữu dashboard, đăng nhập, phân quyền và Articles. `SIGNAPSE_PUBLIC_ORIGIN` và `SIGNAPSE_LANDING_INDEXABLE` kiểm soát metadata tại build time; env thật nằm ngoài Git. Vercel integrations chỉ bật khi hosting có endpoints tương ứng.

`PUBLIC_BLOG_API_ORIGIN` là Worker runtime variable, không phải client/build variable. `wrangler.jsonc` dùng `https://dev-api.signapse.cloud` làm mặc định local; deploy workflow yêu cầu origin riêng từ GitHub Variables và truyền nó vào Worker. Local `pnpm preview` đọc `.dev.vars` qua `dist/server/.dev.vars`; public GET không dùng credential. Homepage giữ static output trong cùng Worker với blog SSR và binding Static Assets.

## Chính sách song ngữ

Worker render `src/pages/[lang]/[policy].astro` với no-store và noindex. Mỗi mốc UTC+7 dùng toàn văn hai ngôn ngữ, chỉ chọn khi đủ cả cặp. Trong giai đoạn dùng thử, `BILLING_ENABLED=false` ẩn trang Billing và liên kết ở cả hai ngôn ngữ. Terms, Privacy và Legal Notice dùng bản riêng trong `src/legal/trial`. Cookie và Risk dùng chung với bản đầy đủ. Khi cập nhật chính sách, đối chiếu cả hai bộ VI/EN. Nếu thiếu bản dịch dùng thử thì dừng phục vụ trang đó thay vì tự chuyển sang bản thu phí.

Sau khi duyệt lại nội dung, đặt GitHub Variable `DEV_BILLING_ENABLED=true` rồi build và deploy lại nhánh dev để bật đủ sáu trang. Trả về false và triển khai lại để tắt. Cờ chỉ điều khiển nội dung chính sách. Kiểm tra local ở từng giá trị `BILLING_ENABLED` bằng cùng môi trường cho `pnpm build` và `pnpm test:browser policy-publication.spec privacy-policy.spec footer-typography.spec`.

Bộ nội dung chính thức tại `src/legal/v04` có ngày cập nhật 20/12/2026. Chỉ thêm phiên bản và lịch sử khi có mốc hiệu lực được duyệt. Tham số phiên bản cũ không hợp lệ chuyển về URL chính. Khi thêm đợt mới, giữ nguyên thư mục cũ và thêm snapshot mới cho từng mốc, kể cả khi chỉ một phần thay đổi. Không xuất đường dẫn đến kho cũ. Toàn văn Privacy trước khi cập nhật nằm trong Git, `f7f12bc:src/i18n/messages.ts`. Chưa gán ngày pháp lý hay mã phát hành cho bản đó.

Lựa chọn dùng cookie host-only `__Host-signapse-dev-consent` trên dev.signapse.cloud, Path /, Secure, SameSite Strict, 180 ngày. Trang /consent-bridge chỉ trao đổi với cửa sổ cha ở đúng origin dashboard DEV. BroadcastChannel báo thay đổi, mỗi thẻ đọc lại cookie. Khi không đọc được thì chỉ cho phép phần thiết yếu. CSP và no-transform chặn beacon chung của zone. Trên dev.signapse.cloud, biến DEV_CF_WEB_ANALYTICS_SITE của GitHub cung cấp mã site công khai riêng, cài thủ công. Chỉ tải script trên lượt truy cập bắt đầu khi đã đồng ý. Rút quyền chặn kết nối về cloudflareinsights.com trước khi tải lại để dừng bộ đo. Mỗi snapshot có thể khai báo sections để hiển thị thời điểm từng phần, không nhận snapshot có phần chưa đến hạn tại thời điểm snapshot áp dụng. Không bật tích hợp Vercel trên Worker này. Cấu hình đo lường và việc triển khai production cần được duyệt riêng.
