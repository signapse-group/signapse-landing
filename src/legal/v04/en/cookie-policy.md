# Cookie Policy

You can read the public website without signing in. Opening the dashboard sign-in or registration page can store authentication and security cookies before you enter any details.

## 1. Public website and dashboard

On fresh visits to the home, Blog, Docs and Privacy Policy pages at `signapse.cloud`, we observed no cookies or local or session storage entries created by those pages. With your consent, the website measures performance as described in section 3.

When you visit `dashboard.signapse.cloud`, our sign-in provider Clerk connects to `clerk.signapse.cloud`. Cookies scoped to the shared `signapse.cloud` domain can accompany requests to both the website and dashboard. Cookies limited to `clerk.signapse.cloud` are not sent directly to the home page.

## 2. Cookies and browser storage

The following entries support authentication or access security. Lifetimes run from creation or refresh and browsers may shorten them. Cookie lifetime does not determine how long you stay signed in.

| Name and provider | Scope and lifetime | Purpose and effect of blocking |
|---|---|---|
| `__client` · Clerk | `clerk.signapse.cloud` · up to about 400 days | Helps Clerk issue session credentials. Blocking may prevent sign-in or session refresh. |
| `__client_uat` and `__client_uat_w5hlfVdT` · Clerk | `signapse.cloud` and subdomains · up to about 400 days | Help check session status. Blocking may leave sign-in state out of sync. The suffix can vary by configuration. |
| `__session` and `__session_w5hlfVdT` · Clerk | `dashboard.signapse.cloud` · up to about 365 days from the latest write | Authenticate requests after sign-in. The token inside expires sooner than the cookie and is refreshed. Blocking may interrupt your current session. |
| `clerk_active_context` · Clerk | `dashboard.signapse.cloud` · browser session | Helps Clerk identify the active session. Blocking may affect session updates across tabs. |
| `__cf_bm` · Cloudflare | `clerk.signapse.cloud` · 30 minutes of inactivity | Detects automated traffic. Blocking may trigger additional security checks. |
| `_cfuvid` · Cloudflare | `clerk.signapse.cloud` · browser session | Distinguishes visitors sharing an IP address for rate limiting. If blocked, you may share a limit with other visitors. |
| `__clerk_environment` · Clerk | Local storage on `dashboard.signapse.cloud` · no built-in browser expiry, until replaced or cleared | Caches sign-in configuration. Clearing it may require the page to reload the configuration. |

Clerk cookie names may have different suffixes. Browsers used with multiple sign-in configurations may retain several variants at once.

**Signapse display cookies on the dashboard**

| Name | Scope and lifetime | Purpose and effect of blocking |
|---|---|---|
| `signapse-browser-time-zone` | `dashboard.signapse.cloud` · 365 days | Synchronises your browser time zone to show local times. If this preference is not stored, check the time zone shown alongside the time. |
| `sidebar_state` | `dashboard.signapse.cloud` · 7 days | Remembers whether you expanded or collapsed the sidebar. If blocked, you may need to choose again on reload. |

Unlike cookies, local storage is not automatically sent with network requests. You can clear each site’s data separately in your browser.

## 3. Website and dashboard performance measurement

Only after you opt in to analytics and performance does Cloudflare Web Analytics receive information such as page address, page-load identifier, loading times and when content first appears via `signapse.cloud/cdn-cgi/rum`. This rule also applies to measurement without a dedicated cookie.

After you open the sign-in page, your browser may include the `__client_uat` family of cookies listed in section 2 when returning to the website and sending metrics to the same domain. Their presence in the request does not establish whether the recipient uses them for analytics.

The dashboard also sends performance metrics only after you opt in to this category. We observed no dedicated performance cookie on the Overview page.

## 4. Your choices

Our worldwide rule is to use non-essential cookies only after you actively opt in to each purpose. Until you choose, or if you decline, only essential cookies are permitted. When you withdraw consent, we stop using cookies for that purpose.

- **Preferences** remember display choices. If you decline, you may need to select them again.
- **Behaviour analytics and performance** help assess usage and speed. Declining measurement cookies does not affect access to public content.

Signapse does not use advertising or remarketing cookies. We exclude behavioural data from marketing email selection and personalisation. Email and cookie consent are independent choices.

When prompted, choose **Accept all**, **Reject all** or **Customise** to enable individual categories and **Save choices**. Closing without saving keeps your previous choice. We store your decision, the time and the version of the notice you saw to honour your choice.

Open **Cookie settings** in the website footer, on the sign-in page or in the dashboard to change or withdraw consent. Changes apply immediately to both sites in the same browser profile, including open tabs. Turning off analytics and performance stops collection and transmission of metrics. Make separate choices on other browsers or devices.

In your browser’s privacy settings, find data for `signapse.cloud` and its subdomains to block or clear it. Clearing authentication cookies may sign you out. Clearing device data does not itself send a withdrawal request. For assistance, contact Customer Service at [Afinance.verify@gmail.com](mailto:Afinance.verify@gmail.com) or [0967743713](tel:+84967743713) and specify the site and purpose. See our [Privacy Policy](https://signapse.cloud/en/privacy-policy).
