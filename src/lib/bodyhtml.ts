import { I18N } from './i18n';
import { FAQS, type LangCode } from './faq-data';
import { AIRPORT_NAMES, UI as PRICING_UI } from '@/app/[lang]/pricing/pricing-i18n';
import { resolveLocale } from './i18n-config';
import type { PricingTables } from './supabase';

export function getBodyHTML(langPrefix: string = '', lang: string = 'zh-TW', pricing?: PricingTables): string {
  const dict = I18N[lang] || I18N['zh-TW'];
  // Helper: translate by key, fallback to zh-TW, then to raw fallback
  const t = (key: string, fallback: string) => dict[key] ?? I18N['zh-TW']?.[key] ?? fallback;

  // Top 5 FAQs, rendered server-side in the visitor's language. The same five
  // feed the FAQPage JSON-LD below so the schema never claims copy the page
  // doesn't show.
  const esc = (v: string) =>
    v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const faqLang = (lang as LangCode);
  const loc = resolveLocale(lang);
  const homeFaqs = FAQS.slice(0, 5).map((f) => ({
    q: f.question[faqLang] || f.question['zh-TW'] || f.question.en || '',
    a: f.answer[faqLang] || f.answer['zh-TW'] || f.answer.en || '',
  })).filter((f) => f.q && f.a);

  const homeFaqHtml = homeFaqs
    .map(
      (f) => `        <details class="home-faq-item">
          <summary class="home-faq-q">${esc(f.q)}</summary>
          <div class="home-faq-a">${esc(f.a)}</div>
        </details>`
    )
    .join('\n');

  const homeFaqJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `https://relaygo.pro${langPrefix || ''}/#faq`,
    inLanguage: lang,
    mainEntity: homeFaqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }).replace(/</g, '\\u003c');

  let html = `<!-- Navigation -->
  <nav class="navbar" id="navbar">
    <div class="nav-inner">
      <a href="${langPrefix || '/'}" class="nav-logo">Relay<span class="go">Go</span></a>
      <div class="nav-right">
        <ul class="nav-links">
          <li><a href="#services" data-i18n="nav_services">服務項目</a></li>
          <li><a href="#fleet" data-i18n="nav_fleet">車型介紹</a></li>
          <li><a href="${langPrefix}/pricing" data-i18n="nav_pricing">價格方案</a></li>
          <li><a href="${langPrefix}/guides" data-i18n="nav_guides">行程攻略</a></li>
          <li class="nav-secondary"><a href="${langPrefix}/cases" data-i18n="nav_cases">實際案例</a></li>
          <li><a href="${langPrefix}/faq" data-i18n="nav_faq">常見問題</a></li>
          <li class="nav-secondary"><a href="${langPrefix}/bookmarks" data-i18n="nav_bookmarks">旅遊書籤</a></li>
          <li><a href="https://www.instagram.com/relaygo.official" target="_blank" rel="noopener" class="nav-ig" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a></li>
          <li><a href="#download" class="nav-cta" data-i18n="nav_download">下載 App</a></li>
          <li class="nav-auth-item">
            <button class="nav-auth-btn" id="navLoginBtn" data-i18n="nav_login">登入</button>
            <div class="nav-user-menu" id="navUserMenu" style="display:none">
              <button class="nav-user-btn" id="navUserBtn">
                <span class="nav-user-avatar" id="navUserAvatar"></span>
              </button>
              <div class="nav-user-dropdown" id="navUserDropdown">
                <div class="nav-user-email" id="navUserEmail"></div>
                <button class="nav-user-logout" id="navLogoutBtn" data-i18n="nav_logout">登出</button>
              </div>
            </div>
          </li>
        </ul>
        <a href="${langPrefix}/pricing" class="nav-pricing-mobile" data-i18n="nav_pricing">價格方案</a>
        <button class="hamburger" id="hamburger" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
        <div class="mobile-menu" id="mobileMenu">
          <a href="#services" data-i18n="nav_services" class="mobile-menu-link">服務項目</a>
          <a href="#fleet" data-i18n="nav_fleet" class="mobile-menu-link">車型介紹</a>
          <a href="${langPrefix}/pricing" data-i18n="nav_pricing" class="mobile-menu-link">價格方案</a>
          <a href="${langPrefix}/guides" data-i18n="nav_guides" class="mobile-menu-link">行程攻略</a>
          <a href="${langPrefix}/cases" data-i18n="nav_cases" class="mobile-menu-link">實際案例</a>
          <a href="${langPrefix}/faq" data-i18n="nav_faq" class="mobile-menu-link">常見問題</a>
          <a href="${langPrefix}/bookmarks" data-i18n="nav_bookmarks" class="mobile-menu-link">旅遊書籤</a>
          <a href="https://www.instagram.com/relaygo.official" target="_blank" rel="noopener" class="mobile-menu-link mobile-menu-ig"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle;margin-right:6px"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>Instagram</a>
          <a href="#download" data-i18n="nav_download" class="mobile-menu-cta">下載 App</a>
          <div class="mobile-auth-section" id="mobileAuthSection">
            <button class="mobile-auth-login" id="mobileLoginBtn" data-i18n="nav_login">登入</button>
            <div class="mobile-auth-user" id="mobileUserInfo" style="display:none">
              <span class="mobile-auth-email" id="mobileUserEmail"></span>
              <button class="mobile-auth-logout" id="mobileLogoutBtn" data-i18n="nav_logout">登出</button>
            </div>
          </div>
        </div>
        <div class="lang-switcher">
          <button class="lang-btn" id="langBtn" aria-label="Switch language">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
            <span id="langLabel">繁中</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
          </button>
          <div class="lang-dropdown" id="langDropdown">
            <button class="lang-option active" data-lang="zh-TW">繁體中文</button>
            <button class="lang-option" data-lang="zh-CN">简体中文</button>
            <button class="lang-option" data-lang="en">English</button>
            <button class="lang-option" data-lang="ja">日本語</button>
            <button class="lang-option" data-lang="ko">한국어</button>
            <button class="lang-option" data-lang="th">ไทย</button>
            <button class="lang-option" data-lang="vi">Tiếng Việt</button>
            <button class="lang-option" data-lang="ms">Bahasa Melayu</button>
            <button class="lang-option" data-lang="id">Bahasa Indonesia</button>
            <button class="lang-option" data-lang="fil">Filipino</button>
          </div>
        </div>
      </div>
    </div>
  </nav>

  <!-- Login Modal -->
  <div class="login-modal-overlay" id="loginModal" style="display:none">
    <div class="login-modal">
      <button class="login-modal-close" id="loginModalClose">&times;</button>
      <h3 class="login-modal-title" data-i18n="nav_loginTitle">登入 RelayGo</h3>
      <p class="login-modal-subtitle" data-i18n="nav_loginSubtitle">登入後可直接在網頁預約包車</p>
      <button class="login-modal-btn google" id="modalGoogleBtn">
        <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
        <span data-i18n="nav_loginGoogle">Google 登入</span>
      </button>
      <button class="login-modal-btn apple" id="modalAppleBtn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.32 2.32-2.14 4.45-3.74 4.25z"/></svg>
        <span data-i18n="nav_loginApple">Apple 登入</span>
      </button>
      <div class="login-modal-divider"><span data-i18n="nav_loginOr">或</span></div>
      <div class="login-modal-email-form" id="loginEmailForm">
        <input type="email" class="login-modal-input" id="loginEmailInput" placeholder="Email" />
        <input type="password" class="login-modal-input" id="loginPasswordInput" placeholder="Password" />
        <div class="login-modal-email-actions">
          <button class="login-modal-btn email" id="modalEmailLoginBtn" data-i18n="nav_loginEmail">電子郵件登入</button>
          <button class="login-modal-btn register" id="modalEmailRegisterBtn" data-i18n="nav_registerEmail">註冊新帳號</button>
        </div>
        <div class="login-modal-error" id="loginModalError" style="display:none"></div>
      </div>
    </div>
  </div>

  <!-- Hero -->
  <section class="hero" id="hero">
    <div class="hero-inner">
      <div class="hero-text">
        <div class="hero-badge">
          <span class="dot"></span>
          <span data-i18n="hero_badge">iOS & Android 雙平台上架</span>
        </div>
        <a class="promo-banner" id="promoBanner" href="https://www.instagram.com/p/DdG5aqHBtYB/" target="_blank" rel="noopener">
          <span class="promo-line">
            <span class="promo-flag" data-i18n="promo_tag">限時優惠</span>
            <span class="promo-deal" data-i18n="promo_deal">九人座包車 8 小時</span>
          </span>
          <span class="promo-line">
            <span class="promo-price">NT$5,110</span>
            <span class="promo-fx" id="promoFx" hidden></span>
            <span class="promo-old">NT$7,300</span>
            <span class="promo-off" data-i18n="promo_off">約 7 折</span>
          </span>
          <span class="promo-sub">
            <span data-i18n="promo_how">IG 貼文留言「RG」索取優惠碼</span>
            <span class="promo-sep">·</span>
            <span data-i18n="promo_until">活動至 2027/3/31</span>
            <span class="promo-fx-note" id="promoFxNote" hidden>
              <span class="promo-sep">·</span>
              <span data-i18n="promo_fx_note">外幣為當日匯率參考價</span>
            </span>
          </span>
          <span class="promo-cta" data-i18n="promo_cta">前往 IG 領優惠碼 →</span>
        </a>
        <h1 data-i18n-html="hero_title">專業包車服務<br><span class="highlight">輕鬆預約</span></h1>
        <p class="hero-subtitle" data-i18n="hero_subtitle">預約專業司機，享受機場接送、城市觀光、商務出行。僅需支付少額訂金，即可完成預約。安全可靠，輕鬆無憂。</p>
        <div class="hero-actions">
          <a class="btn-store" href="https://apps.apple.com/tw/app/relay-go/id6756459981" target="_blank" rel="noopener">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#1A1A2E"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
            <div class="store-info">
              <span class="store-label" data-i18n="store_apple_label">下載於</span>
              <span class="store-name">App Store</span>
            </div>
          </a>
          <a class="btn-store" href="https://play.google.com/store/apps/details?id=com.relaygo.customer" target="_blank" rel="noopener">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#1A1A2E"><path d="M3.18 23.49c.35.2.77.21 1.13.01l12.07-6.99-2.76-2.76L3.18 23.49zm-.55-1.2V1.71c0-.26.08-.5.22-.7L13.1 11.26.85 22.29zm18.83-12.18c.53.31.86.87.86 1.49s-.33 1.18-.86 1.49l-2.85 1.65-3.03-3.03 3.03-3.03 2.85 1.43zM4.31.71c-.36-.2-.78-.21-1.13-.01L13.62 11 16.38 8.24 4.31.71z"/></svg>
            <div class="store-info">
              <span class="store-label" data-i18n="store_google_label">下載於</span>
              <span class="store-name">Google Play</span>
            </div>
          </a>
        </div>
        <p class="store-support-hint" data-i18n="store_support_hint">有疑問？下載 App，即可在 App 內與客服聯繫</p>
      </div>
      <div class="hero-visual">
        <div class="hero-phone-wrap">
        <div class="phone-mockup">
          <div class="phone-notch"></div>
          <div class="phone-app-logo">Relay<span class="go">Go</span></div>
          <div class="phone-tagline" data-i18n="phone_tagline">您的專屬包車服務</div>
          <div class="phone-card">
            <div class="phone-card-header">
              <span class="phone-card-title" data-i18n="phone_current_trip">目前行程</span>
              <span class="phone-card-badge" data-i18n="phone_active">進行中</span>
            </div>
            <div class="phone-card-route">
              <div>
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
                  <span class="phone-card-dot"></span>
                  <span data-i18n="phone_origin">台北車站</span>
                </div>
                <div style="margin-left:3px"><div class="phone-card-line"></div></div>
                <div style="display:flex;align-items:center;gap:8px;margin-top:4px">
                  <span class="phone-card-dot end"></span>
                  <span data-i18n="phone_dest">桃園機場 T1</span>
                </div>
              </div>
            </div>
          </div>
          <div class="phone-card">
            <div class="phone-card-header">
              <span class="phone-card-title" data-i18n="phone_driver">司機</span>
              <span class="phone-card-badge">4.9 ★</span>
            </div>
            <div style="font-size:11px;color:var(--gray-500)" data-i18n="phone_driver_info">Toyota Alphard · 黑色<br>預計 5 分鐘抵達</div>
          </div>
          <div class="phone-bottom-bar">
            <div class="phone-tab active"><div class="phone-tab-icon">🏠</div><span data-i18n="phone_home">首頁</span></div>
            <div class="phone-tab"><div class="phone-tab-icon">📋</div><span data-i18n="phone_orders">訂單</span></div>
            <div class="phone-tab"><div class="phone-tab-icon">💬</div><span data-i18n="phone_chat">聊天</span></div>
            <div class="phone-tab"><div class="phone-tab-icon">👤</div><span data-i18n="phone_profile">我的</span></div>
          </div>
        </div>
        <div class="float-card left">
          <div class="float-icon green">✓</div>
          <div>
            <div class="float-text" data-i18n="float_confirmed">預約已確認</div>
            <div class="float-subtext" data-i18n="float_en_route">司機已出發</div>
          </div>
        </div>
        <div class="float-card right">
          <div class="float-icon purple">📍</div>
          <div>
            <div class="float-text" data-i18n="float_tracking">即時追蹤</div>
            <div class="float-subtext" data-i18n="float_eta">預計 5 分鐘</div>
          </div>
        </div>
        </div>
        <div class="hero-reel" id="heroReel">
          <div class="hero-reel-track" id="heroReelTrack">
            <div class="hero-reel-slide" data-video="TSQbBuJmVjw">
              <button type="button" class="hero-reel-btn" data-i18n-aria="reel_play" aria-label="播放影片">
                <img class="hero-reel-poster" src="https://vlyhwegpvpnjyocqmfqc.supabase.co/storage/v1/object/public/site-media/reels/reel-poster.webp" alt="" width="720" height="1280" loading="lazy" decoding="async">
                <span class="hero-reel-play" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#1A1A2E"><path d="M8 5v14l11-7z"/></svg>
                </span>
                <span class="hero-reel-caption" data-i18n="reel_title">台灣旅行 vlog</span>
              </button>
            </div>
            <div class="hero-reel-slide" data-video="DRvl1vvBhfw">
              <button type="button" class="hero-reel-btn" data-i18n-aria="reel_play" aria-label="播放影片">
                <img class="hero-reel-poster" src="https://vlyhwegpvpnjyocqmfqc.supabase.co/storage/v1/object/public/site-media/reels/reel2-poster.webp" alt="" width="720" height="1280" loading="lazy" decoding="async">
                <span class="hero-reel-play" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="#1A1A2E"><path d="M8 5v14l11-7z"/></svg>
                </span>
                <span class="hero-reel-caption" data-i18n="reel2_title">台日友好・為熊本祈福</span>
              </button>
            </div>
          </div>
          <button type="button" class="hero-reel-nav prev" data-dir="-1" data-i18n-aria="reel_prev" aria-label="上一支影片">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          <button type="button" class="hero-reel-nav next" data-dir="1" data-i18n-aria="reel_next" aria-label="下一支影片">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
          <div class="hero-reel-dots" id="heroReelDots">
            <button type="button" class="hero-reel-dot active" data-index="0" aria-label="1"></button>
            <button type="button" class="hero-reel-dot" data-index="1" aria-label="2"></button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Stats Bar -->
  <div class="stats-bar">
    <div class="stats-inner">
      <div class="stat-item fade-up">
        <div class="stat-number">500+</div>
        <div class="stat-label" data-i18n="stat_drivers">專業司機</div>
      </div>
      <div class="stat-item fade-up">
        <div class="stat-number">100%</div>
        <div class="stat-label" data-i18n="stat_legal">合法職業駕照司機</div>
      </div>
      <div class="stat-item fade-up">
        <div class="stat-number">10</div>
        <div class="stat-label" data-i18n="stat_languages">支援語言</div>
      </div>
      <div class="stat-item fade-up">
        <div class="stat-number">4</div>
        <div class="stat-label" data-i18n="stat_airports">服務機場</div>
      </div>
    </div>
  </div>

  <!-- Payment Trust Badge -->
  <section class="trust-section" id="payment-trust" aria-label="Secure Payment">
    <div class="trust-inner fade-up">
      <div class="trust-shield" aria-hidden="true">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
      </div>
      <div class="trust-body">
        <div class="trust-label" data-i18n="trust_label">金流安全保障</div>
        <h2 class="trust-title" data-i18n="trust_title">刷卡消費 安心有保障</h2>
        <div class="trust-partner-row">
          <span class="trust-partner-prefix" data-i18n="trust_partner_prefix">合作金流商</span>
          <strong class="trust-partner-name">台灣萬事達金流股份有限公司</strong>
        </div>
        <p class="trust-desc" data-i18n="trust_desc">由台灣金管會監管、合作銀行授權的合法金流公司處理所有信用卡交易，每一筆刷卡消費皆依金融法規層層把關，您的支付資訊與消費權益受到完整保障。</p>
        <div class="trust-tags">
          <span class="trust-tag" data-i18n="trust_tag_regulated">政府監管</span>
          <span class="trust-tag" data-i18n="trust_tag_bank">銀行授權</span>
          <span class="trust-tag" data-i18n="trust_tag_legal">合法金流公司</span>
          <span class="trust-tag" data-i18n="trust_tag_secure">加密交易保護</span>
        </div>
      </div>
    </div>
  </section>

  <!-- Real Service Cases -->
  <section class="cases-section" id="cases-preview">
    <div class="section-inner">
      <div class="section-header fade-up">
        <a href="${langPrefix}/cases" class="section-label section-label-link" data-i18n="cases_label">實際案例</a>
        <h2 class="section-title" data-i18n="cases_title">真實服務紀錄</h2>
        <p class="section-desc" data-i18n="cases_desc">每一段旅程，我們都用心對待。為保護客戶隱私，照片中所有人臉皆已馬賽克處理。</p>
      </div>
      <div class="cases-grid" id="casesGrid" data-i18n-lang="${lang}">
        <div class="case-card skeleton"><div class="case-img-wrap"></div><div class="case-caption"></div></div>
        <div class="case-card skeleton"><div class="case-img-wrap"></div><div class="case-caption"></div></div>
        <div class="case-card skeleton"><div class="case-img-wrap"></div><div class="case-caption"></div></div>
        <div class="case-card skeleton"><div class="case-img-wrap"></div><div class="case-caption"></div></div>
        <div class="case-card skeleton"><div class="case-img-wrap"></div><div class="case-caption"></div></div>
        <div class="case-card skeleton"><div class="case-img-wrap"></div><div class="case-caption"></div></div>
      </div>
      <div style="text-align:center;margin-top:32px">
        <a href="${langPrefix}/cases" class="cases-view-all" data-i18n="cases_view_all">查看更多案例 →</a>
      </div>
    </div>
  </section>

  <!-- Featured Guides -->
  <section class="featured-guides-section" id="guides-preview">
    <div class="section-inner">
      <div class="section-header fade-up">
        <a href="${langPrefix}/guides" class="section-label section-label-link" data-i18n="guides_label">行程攻略</a>
        <h2 class="section-title" data-i18n="guides_title">探索台灣熱門路線</h2>
        <p class="section-desc" data-i18n="guides_desc">精選四大經典路線，從北到南、山海兼備，每條都是旅人最愛。</p>
      </div>
      <div class="featured-guides-scroll">
        <a href="${langPrefix}/guide/taipei-classic" class="featured-guide-card fade-up">
          <div class="featured-guide-img">
            <img src="https://images.unsplash.com/photo-1662720262802-91f9373dcac6?w=600&q=80" alt="${t('guides_card_1_title', '台北經典一日遊')}" loading="lazy" decoding="async" width="600" height="400">
            <span class="featured-guide-badge">🏙️ ${t('guides_card_city_taipei', '台北')}</span>
          </div>
          <div class="featured-guide-body">
            <h3 class="featured-guide-title" data-i18n="guides_card_1_title">台北經典一日遊</h3>
            <span class="featured-guide-meta">⏱️ 8 ${t('guides_card_hours', '小時')}</span>
          </div>
        </a>
        <a href="${langPrefix}/guide/taipei-jiufen-shifen" class="featured-guide-card fade-up">
          <div class="featured-guide-img">
            <img src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&q=80" alt="${t('guides_card_2_title', '九份十分一日遊')}" loading="lazy" decoding="async" width="600" height="400">
            <span class="featured-guide-badge">🏮 ${t('guides_card_city_xinbei', '新北')}</span>
          </div>
          <div class="featured-guide-body">
            <h3 class="featured-guide-title" data-i18n="guides_card_2_title">九份十分一日遊</h3>
            <span class="featured-guide-meta">⏱️ 8 ${t('guides_card_hours', '小時')}</span>
          </div>
        </a>
        <a href="${langPrefix}/guide/tainan-heritage" class="featured-guide-card fade-up">
          <div class="featured-guide-img">
            <img src="https://images.unsplash.com/photo-1677607223752-aa6ae7e582ae?w=600&q=80" alt="${t('guides_card_3_title', '台南古蹟巡禮')}" loading="lazy" decoding="async" width="600" height="400">
            <span class="featured-guide-badge">🏯 ${t('guides_card_city_tainan', '台南')}</span>
          </div>
          <div class="featured-guide-body">
            <h3 class="featured-guide-title" data-i18n="guides_card_3_title">台南古蹟巡禮</h3>
            <span class="featured-guide-meta">⏱️ 8 ${t('guides_card_hours', '小時')}</span>
          </div>
        </a>
        <a href="${langPrefix}/guide/kaohsiung-port-art" class="featured-guide-card fade-up">
          <div class="featured-guide-img">
            <img src="https://images.unsplash.com/photo-1677607221983-630ffb5ea1d8?w=600&q=80" alt="${t('guides_card_4_title', '高雄港都一日遊')}" loading="lazy" decoding="async" width="600" height="400">
            <span class="featured-guide-badge">🌊 ${t('guides_card_city_kaohsiung', '高雄')}</span>
          </div>
          <div class="featured-guide-body">
            <h3 class="featured-guide-title" data-i18n="guides_card_4_title">高雄港都一日遊</h3>
            <span class="featured-guide-meta">⏱️ 8 ${t('guides_card_hours', '小時')}</span>
          </div>
        </a>
      </div>
      <div style="text-align:center;margin-top:32px">
        <a href="${langPrefix}/guides" class="guides-view-all" data-i18n="guides_view_all">查看全部攻略 →</a>
      </div>
    </div>
  </section>

  <!-- Features -->
  <section class="features-section" id="features">
    <div class="section-inner">
      <div class="section-header fade-up">
        <div class="section-label" data-i18n="features_label">功能特色</div>
        <h2 class="section-title" data-i18n="features_title">打造完美乘車體驗</h2>
        <p class="section-desc" data-i18n="features_desc">從預約到抵達，RelayGo 以先進技術為您提供無縫的包車服務體驗。</p>
      </div>
      <div class="features-grid">
        <div class="feature-card fade-up">
          <div class="feature-icon-wrap fi-blue">🔒</div>
          <h3 data-i18n="f1_title">認證司機</h3>
          <p data-i18n="f1_desc">每位司機均通過背景調查、駕照驗證及安全培訓，確保您的行車安全。</p>
        </div>
        <div class="feature-card fade-up">
          <div class="feature-icon-wrap fi-green">📍</div>
          <h3 data-i18n="f2_title">即時追蹤</h3>
          <p data-i18n="f2_desc">與親友分享即時位置，從上車到下車全程追蹤司機動態。</p>
        </div>
        <div class="feature-card fade-up">
          <div class="feature-icon-wrap fi-orange">💳</div>
          <h3 data-i18n="f3_title">多元支付</h3>
          <p data-i18n="f3_desc">支援信用卡、行動支付、現金等多種付款方式，價格透明無隱藏費用。</p>
        </div>
        <div class="feature-card fade-up">
          <div class="feature-icon-wrap fi-pink">🤖</div>
          <h3 data-i18n="f4_title">AI 行程規劃師</h3>
          <p data-i18n="f4_desc">讓 AI 助手為您規劃完美行程，提供景點與美食的個人化推薦。</p>
        </div>
        <div class="feature-card fade-up">
          <div class="feature-icon-wrap fi-teal">🌐</div>
          <h3 data-i18n="f5_title">多語言支援</h3>
          <p data-i18n="f5_desc">App 支援多國語言，乘客與司機之間提供即時翻譯功能。</p>
        </div>
        <div class="feature-card fade-up">
          <div class="feature-icon-wrap fi-indigo">⭐</div>
          <h3 data-i18n="f6_title">評價系統</h3>
          <p data-i18n="f6_desc">閱讀其他乘客的真實評價，為您的乘車體驗評分以維護服務品質。</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Services -->
  <section class="services-section" id="services">
    <div class="section-inner">
      <div class="section-header fade-up">
        <div class="section-label" data-i18n="services_label">服務項目</div>
        <h2 class="section-title" data-i18n="services_title">全方位包車服務</h2>
        <p class="section-desc" data-i18n="services_desc">無論是機場接送、包車旅遊或商務出行，RelayGo 都能滿足您的需求。</p>
      </div>
      <div class="services-grid">
        <div class="service-card fade-up">
          <div class="service-icon">✈️</div>
          <h3 data-i18n="svc1_title">機場接送</h3>
          <p data-i18n="svc1_desc">專業司機準時接送，行李協助搬運，航班延誤免費等候。</p>
          <div class="service-tags">
            <span class="service-tag">${esc(AIRPORT_NAMES.tpe[loc])}</span>
            <span class="service-tag">${esc(AIRPORT_NAMES.tsa[loc])}</span>
            <span class="service-tag">${esc(AIRPORT_NAMES.rmq[loc])}</span>
            <span class="service-tag">${esc(AIRPORT_NAMES.khh[loc])}</span>
          </div>
        </div>
        <div class="service-card fade-up">
          <div class="service-icon">🏞️</div>
          <h3 data-i18n="svc2_title">包車旅遊</h3>
          <p data-i18n="svc2_desc">6 或 8 小時包車方案，司機兼嚮導，帶您暢遊全台熱門景點。</p>
          <div class="service-tags">
            <span class="service-tag" data-i18n="svc2_tag1">北部景點</span>
            <span class="service-tag" data-i18n="svc2_tag2">中南部</span>
            <span class="service-tag" data-i18n="svc2_tag3">東部花蓮</span>
            <span class="service-tag" data-i18n="svc2_tag4">客製路線</span>
          </div>
        </div>
        <div class="service-card fade-up">
          <div class="service-icon">💼</div>
          <h3 data-i18n="svc3_title">商務出行</h3>
          <p data-i18n="svc3_desc">高端車款、專業司機、準時可靠，滿足您的商務接待與會議用車需求。</p>
          <div class="service-tags">
            <span class="service-tag" data-i18n="svc3_tag1">會議接送</span>
            <span class="service-tag" data-i18n="svc3_tag2">企業用車</span>
            <span class="service-tag" data-i18n="svc3_tag3">VIP 接待</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Fleet -->
  <section class="fleet-section" id="fleet">
    <div class="section-inner">
      <div class="section-header fade-up">
        <div class="section-label" data-i18n="fleet_label">車型介紹</div>
        <h2 class="section-title" data-i18n="fleet_title">多元車型任您選</h2>
        <p class="section-desc" data-i18n="fleet_desc">從經濟轎車到豪華商務車，總有一款適合您的出行需求。</p>
      </div>
      <div class="fleet-grid">
        <div class="fleet-card fade-up">
          <div class="fleet-img-wrap">
            <img loading="lazy" decoding="async" src="/images/5人座轎車.webp" alt="${esc(t('fleet_s_name', ''))} — RelayGo">
            <span class="fleet-img-label" data-i18n="fleet_img_label">示意圖</span>
          </div>
          <h3 data-i18n="fleet_s_name">五人座轎車</h3>
          <div class="fleet-detail" data-i18n="fleet_s_detail">扣除 1 位司機，乘客最多 3 位（含大人孩童嬰兒）</div>
          <div class="fleet-specs">
            <div class="fleet-spec">
              <div class="fleet-spec-icon">👤</div>
              <div class="fleet-spec-val">1-3</div>
              <div class="fleet-spec-label" data-i18n="fleet_pax">乘客</div>
            </div>
            <div class="fleet-spec">
              <div class="fleet-spec-icon">🧳</div>
              <div class="fleet-spec-val">2</div>
              <div class="fleet-spec-label" data-i18n="fleet_luggage_28">28吋行李</div>
            </div>
          </div>
        </div>
        <div class="fleet-card fade-up">
          <div class="fleet-img-wrap">
            <img loading="lazy" decoding="async" src="/images/5人座休旅車.webp" alt="${esc(t('fleet_m_name', ''))} — RelayGo">
            <span class="fleet-img-label" data-i18n="fleet_img_label">示意圖</span>
          </div>
          <h3 data-i18n="fleet_m_name">五人座休旅車</h3>
          <div class="fleet-detail" data-i18n="fleet_m_detail">扣除 1 位司機，乘客最多 4 位（含大人孩童嬰兒）</div>
          <div class="fleet-specs">
            <div class="fleet-spec">
              <div class="fleet-spec-icon">👤</div>
              <div class="fleet-spec-val">1-4</div>
              <div class="fleet-spec-label" data-i18n="fleet_pax">乘客</div>
            </div>
            <div class="fleet-spec">
              <div class="fleet-spec-icon">🧳</div>
              <div class="fleet-spec-val">4×20" / 3×28"</div>
              <div class="fleet-spec-label" data-i18n="fleet_luggage">行李</div>
            </div>
          </div>
        </div>
        <div class="fleet-card popular fade-up">
          <div class="fleet-img-wrap">
            <img loading="lazy" decoding="async" src="/images/9人座.webp" alt="${esc(t('fleet_l_name', ''))} — RelayGo">
            <span class="fleet-img-label" data-i18n="fleet_img_label">示意圖</span>
          </div>
          <h3 data-i18n="fleet_l_name">九人座休旅車</h3>
          <div class="fleet-detail" data-i18n="fleet_l_detail">扣除 1 位司機，乘客最多 8 位（含大人孩童嬰兒）</div>
          <div class="fleet-specs">
            <div class="fleet-spec">
              <div class="fleet-spec-icon">👤</div>
              <div class="fleet-spec-val">1-8</div>
              <div class="fleet-spec-label" data-i18n="fleet_pax">乘客</div>
            </div>
            <div class="fleet-spec">
              <div class="fleet-spec-icon">🧳</div>
              <div class="fleet-spec-val">8×28"</div>
              <div class="fleet-spec-label" data-i18n="fleet_luggage">行李</div>
            </div>
          </div>
        </div>
        <div class="fleet-card fade-up">
          <div class="fleet-img-wrap">
            <img loading="lazy" decoding="async" src="/images/Toyota Alphard.webp" alt="Toyota Alphard — RelayGo">
            <span class="fleet-img-label" data-i18n="fleet_img_label">示意圖</span>
          </div>
          <h3>Toyota Alphard</h3>
          <div class="fleet-detail" data-i18n="fleet_xl_detail">頂級商務體驗，座位與行李彈性配置</div>
          <div class="fleet-config-list">
            <div class="fleet-config-item">
              <span class="fleet-config-pax">👤 1-3 <span data-i18n="fleet_pax_unit">位</span></span>
              <span class="fleet-config-lug" data-i18n="fleet_xl_lug1">6×24" 或 5×28" 行李（收起第三排座椅）</span>
            </div>
            <div class="fleet-config-item">
              <span class="fleet-config-pax">👤 4 <span data-i18n="fleet_pax_unit">位</span></span>
              <span class="fleet-config-lug" data-i18n="fleet_xl_lug2">4×24" 行李（收起第三排一張座椅）</span>
            </div>
            <div class="fleet-config-item">
              <span class="fleet-config-pax">👤 5-6 <span data-i18n="fleet_pax_unit">位</span></span>
              <span class="fleet-config-lug" data-i18n="fleet_xl_lug3">2×24" 行李</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Pricing -->
  <section class="pricing-section" id="pricing">
    <div class="section-inner">
      <div class="section-header fade-up">
        <a href="${langPrefix}/pricing" class="section-label section-label-link" data-i18n="pricing_label">價格方案</a>
        <h2 class="section-title" data-i18n="pricing_title">透明合理的價格</h2>
        <p class="section-desc" data-i18n="pricing_desc">無隱藏費用，價格公開透明。下載 App 即可查看精確報價。</p>
      </div>
      <div class="pricing-tabs fade-up">
        <button class="pricing-tab" data-panel="airport" data-i18n="pricing_tab_airport">機場接送</button>
        <button class="pricing-tab active" data-panel="charter" data-i18n="pricing_tab_charter">包車旅遊</button>
      </div>
      <!-- Airport Panel -->
      <div class="pricing-panel fade-up" id="panel-airport">
        <div class="pricing-table-wrap">
          <table class="pricing-table">
            <thead>
              <tr>
                <th data-i18n="pricing_airport">機場</th>
                <th data-i18n="pricing_s">五人座轎車</th>
                <th data-i18n="pricing_m">五人座休旅車</th>
                <th data-i18n="pricing_l">九人座休旅車</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-i18n="pricing_tpe">桃園 TPE</td>
                <td><span class="price-val" data-price="airport-tpe-S">NT$1,000</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
                <td><span class="price-val" data-price="airport-tpe-M">NT$1,300</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
                <td><span class="price-val" data-price="airport-tpe-L">NT$1,800</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
              </tr>
              <tr>
                <td data-i18n="pricing_tsa">松山 TSA</td>
                <td><span class="price-val" data-price="airport-tsa-S">NT$900</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
                <td><span class="price-val" data-price="airport-tsa-M">NT$1,200</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
                <td><span class="price-val" data-price="airport-tsa-L">NT$1,800</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
              </tr>
              <tr>
                <td data-i18n="pricing_rmq">台中 RMQ</td>
                <td><span class="price-val" data-price="airport-rmq-S">NT$3,700</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
                <td><span class="price-val" data-price="airport-rmq-M">NT$3,900</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
                <td><span class="price-val" data-price="airport-rmq-L">NT$4,600</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
              </tr>
              <tr>
                <td data-i18n="pricing_khh">高雄 KHH</td>
                <td><span class="price-val" data-price="airport-khh-S">NT$7,200</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
                <td><span class="price-val" data-price="airport-khh-M">NT$7,500</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
                <td><span class="price-val" data-price="airport-khh-L">NT$8,500</span> <span class="price-from" data-i18n="pricing_from">起</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="pricing-compare-link"><a href="${langPrefix}/taoyuan-airport-to-taipei">${esc(PRICING_UI.compareLink[loc])}</a></p>
      </div>
      <!-- Charter Panel -->
      <div class="pricing-panel active fade-up" id="panel-charter">
        <div class="pricing-table-wrap">
          <table class="pricing-table">
            <thead>
              <tr>
                <th data-i18n="pricing_vehicle">車型</th>
                <th data-i18n="pricing_6h">6 小時</th>
                <th data-i18n="pricing_8h">8 小時</th>
                <th data-i18n="pricing_overtime">超時 / 小時</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td data-i18n="pricing_s">五人座轎車</td>
                <td><span class="price-val" data-price="charter-S-6h">NT$3,000</span></td>
                <td><span class="price-val" data-price="charter-S-8h">NT$3,900</span></td>
                <td><span class="price-val" data-price="charter-S-ot">NT$350</span></td>
              </tr>
              <tr>
                <td data-i18n="pricing_m">五人座休旅車</td>
                <td><span data-price="charter-M-6h" class="price-na">—</span></td>
                <td><span class="price-val" data-price="charter-M-8h">NT$4,500</span></td>
                <td><span class="price-val" data-price="charter-M-ot">NT$450</span></td>
              </tr>
              <tr>
                <td data-i18n="pricing_l">九人座休旅車</td>
                <td><span data-price="charter-L-6h" class="price-na">—</span></td>
                <td><span class="price-val" data-price="charter-L-8h">NT$7,500</span><span class="price-promo" data-i18n="promo_table_tag">活動價 NT$5,110</span></td>
                <td><span class="price-val" data-price="charter-L-ot">NT$600</span></td>
              </tr>
              <tr>
                <td data-i18n="pricing_xl">Toyota Alphard</td>
                <td><span data-price="charter-XL-6h" class="price-na">—</span></td>
                <td><span class="price-val" data-price="charter-XL-8h">NT$10,000</span></td>
                <td><span class="price-val" data-price="charter-XL-ot">NT$800</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="pricing-note" data-i18n="pricing_note">實際費用依上車地點與目的地計算，下載 App 即可查看精確報價。</div>
      <div style="text-align:center">
        <a class="pricing-cta" href="https://apps.apple.com/tw/app/relay-go/id6756459981" target="_blank" rel="noopener" data-i18n="pricing_cta">下載 App 查看報價</a>
      </div>
    </div>
  </section>

  <!-- How It Works -->
  <section class="how-section" id="how-it-works">
    <div class="section-inner">
      <div class="section-header fade-up">
        <div class="section-label" data-i18n="how_label">使用方式</div>
        <h2 class="section-title" data-i18n="how_title">4 步驟輕鬆預約</h2>
        <p class="section-desc" data-i18n="how_desc">使用 RelayGo 快速上手，您的專業包車即刻啟程。</p>
      </div>
      <div class="steps-grid">
        <div class="step-card fade-up">
          <div class="step-number">1</div>
          <h3 data-i18n="s1_title">下載 App</h3>
          <p data-i18n="s1_desc">在 App Store 或 Google Play 免費下載 RelayGo</p>
        </div>
        <div class="step-card fade-up">
          <div class="step-number">2</div>
          <h3 data-i18n="s2_title">設定路線</h3>
          <p data-i18n="s2_desc">輸入上車地點、目的地、日期與時間</p>
        </div>
        <div class="step-card fade-up">
          <div class="step-number">3</div>
          <h3 data-i18n="s3_title">配對司機</h3>
          <p data-i18n="s3_desc">系統為您分配經過認證的專業司機</p>
        </div>
        <div class="step-card fade-up">
          <div class="step-number">4</div>
          <h3 data-i18n="s4_title">享受旅程</h3>
          <p data-i18n="s4_desc">輕鬆上車，安心抵達目的地</p>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ (top 5) — visible copy plus FAQPage schema. Google only grants FAQ
       rich results when the answers are actually on the page, so the markup and
       the JSON-LD are generated from the same source. -->
  <section class="home-faq-section" id="faq-preview">
    <div class="section-inner">
      <div class="section-header fade-up">
        <a href="${langPrefix}/faq" class="section-label section-label-link" data-i18n="nav_faq">常見問題</a>
        <h2 class="section-title" data-i18n="home_faq_title">常見問題解答</h2>
      </div>
      <div class="home-faq-list fade-up">
${homeFaqHtml}
      </div>
      <div style="text-align:center;margin-top:32px">
        <a href="${langPrefix}/faq" class="guides-view-all" data-i18n="home_faq_more">看完整 21 則問答 →</a>
      </div>
    </div>
  </section>
  <script type="application/ld+json">${homeFaqJsonLd}</script>

  <!-- CTA Section -->
  <section class="cta-section" id="download">
    <div class="cta-content fade-up">
      <h2 data-i18n-html="cta_title">準備好體驗<br>頂級包車服務了嗎？</h2>
      <p data-i18n="cta_desc">立即下載 RelayGo，預約您的第一趟旅程。專業包車服務，一鍵即達。</p>
      <div class="cta-buttons">
        <a class="btn-store" href="https://apps.apple.com/tw/app/relay-go/id6756459981" target="_blank" rel="noopener">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#1A1A2E"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
          <div class="store-info">
            <span class="store-label" data-i18n="store_apple_label">下載於</span>
            <span class="store-name">App Store</span>
          </div>
        </a>
        <a class="btn-store" href="https://play.google.com/store/apps/details?id=com.relaygo.customer" target="_blank" rel="noopener">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="#1A1A2E"><path d="M3.18 23.49c.35.2.77.21 1.13.01l12.07-6.99-2.76-2.76L3.18 23.49zm-.55-1.2V1.71c0-.26.08-.5.22-.7L13.1 11.26.85 22.29zm18.83-12.18c.53.31.86.87.86 1.49s-.33 1.18-.86 1.49l-2.85 1.65-3.03-3.03 3.03-3.03 2.85 1.43zM4.31.71c-.36-.2-.78-.21-1.13-.01L13.62 11 16.38 8.24 4.31.71z"/></svg>
          <div class="store-info">
            <span class="store-label" data-i18n="store_google_label">下載於</span>
            <span class="store-name">Google Play</span>
          </div>
        </a>
      </div>
      <p class="store-support-hint store-support-hint-cta" data-i18n="store_support_hint">有疑問？下載 App，即可在 App 內與客服聯繫</p>
      <a href="${langPrefix}/guides" class="cta-guides-link" data-i18n="guides_view_all">查看全部攻略 →</a>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand">
          <div class="footer-logo">Relay<span class="go">Go</span></div>
          <p data-i18n="footer_desc">您在台灣值得信賴的專業包車夥伴。安全可靠，準時到達。</p>
        </div>
        <div class="footer-col">
          <h4 data-i18n="footer_legal">法律條款</h4>
          <a href="https://easonliu0203.github.io/relaygo-privacy-policy/customer.html" target="_blank" rel="noopener" data-i18n="footer_customer_privacy">客戶隱私權政策</a>
          <a href="https://easonliu0203.github.io/relaygo-privacy-policy/driver.html" target="_blank" rel="noopener" data-i18n="footer_driver_privacy">司機隱私權政策</a>
          <a href="${langPrefix}/cancellation-policy" data-i18n="footer_cancellation">取消與退款政策</a>
        </div>
        <div class="footer-col">
          <h4 data-i18n="footer_contact">聯絡我們</h4>
          <a href="mailto:support@relaygo.pro">support@relaygo.pro</a>
          <a href="https://www.instagram.com/relaygo.official" target="_blank" rel="noopener" class="footer-social-link">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:middle;margin-right:6px"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            Instagram
          </a>
        </div>
      </div>
      <div class="footer-cards">
        <span data-i18n="footer_cards">可使用信用卡付款</span>
        <div class="footer-card-list">
          <span class="footer-card" title="Visa"><svg viewBox="0 8 24 8" role="img" aria-label="Visa"><path fill="#1A1F71" d="M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z"/></svg></span>
          <span class="footer-card" title="Mastercard"><svg viewBox="4 2 30 20" role="img" aria-label="Mastercard"><circle cx="14" cy="12" r="9" fill="#EB001B"/><circle cx="24" cy="12" r="9" fill="#F79E1B"/><path fill="#FF5F00" d="M19 4.5a9 9 0 0 1 0 15 9 9 0 0 1 0-15z"/></svg></span>
          <span class="footer-card" title="JCB"><svg viewBox="0 8.6 24 7" role="img" aria-label="JCB"><path fill="#0B4EA2" d="M13.05 9.8643c.9723.0736 1.7257.3671 2.3545.6843v-1.31s-1.2577-.3162-2.4408-.368c-4.1256-.1849-5.295 1.4344-5.295 3.1292 0 1.6947 1.1694 3.3145 5.295 3.1296 1.1831-.0536 2.4408-.3694 2.4408-.3694v-1.3086c-.6193.3081-1.3826.6107-2.3545.683-1.6793.1272-2.6898-.6907-2.6898-2.1342 0-1.4448 1.0105-2.2613 2.6898-2.1354m7.685 4.1223c-.0513.0105-.1581.02-.215.02h-1.8005V12.376H20.52c.0568 0 .1636.01.2149.02a.8056.8056 0 01.6325.7951c0 .4162-.2872.721-.6325.796zm-2.0155-4.0374h1.6325c.059 0 .1454.0077.1772.0137.3376.0572.6256.3307.6256.7392 0 .409-.288.6815-.626.7392a1.571 1.571 0 01-.1773.0137h-1.6311V9.9506zm3.4994 1.9856v-.0364c.9133-.1331 1.4149-.726 1.4149-1.4199 0-.8828-.7343-1.3916-1.7293-1.4416-.0772-.0032-.203-.011-.3044-.011h-5.3323v5.9467h5.7548c1.13 0 1.9774-.6043 1.9774-1.5466 0-.8701-.7724-1.4222-1.781-1.4917zm-17.8644.6788c0 .8787-.5906 1.5311-1.6656 1.5311-.917 0-1.8174-.2726-2.6889-.6938V14.76s1.4021.383 3.191.383c2.9714 0 3.8374-1.125 3.8374-2.529V9.0266H4.3541v3.5876Z"/></svg></span>
          <span class="footer-card footer-card-wide" title="GOMYPAY 萬事達金流"><img src="/images/gomypay-logo.webp" alt="GOMYPAY 萬事達金流" width="68" height="32" loading="lazy" /></span>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2025 RelayGo. All rights reserved.</span>
        <span data-i18n="footer_made">用心打造於台灣</span>
      </div>
      <!-- Brand variations for search engines: keep "relaygo" / "Relay Go" / "RelayGo" as plain text
           so Googlebot tokenizes all spellings as the same entity. -->
      <p class="footer-brand-tokens" aria-hidden="false" style="text-align:center;font-size:11px;color:var(--gray-500);margin:16px 0 0;letter-spacing:0.5px">
        RelayGo · relaygo · Relay Go · relaygo.pro · RelayGo Taiwan
      </p>
    </div>
  </footer>`;

  // Server-side translate: replace data-i18n="key">text< with translated text
  // Attributes may follow data-i18n (e.g. class="mobile-menu-link"), and the
  // text may contain <br> — both used to slip through untranslated, leaving
  // Chinese in the crawled HTML of /en, /ja, /ko … until client JS ran.
  html = html.replace(
    /data-i18n="([^"]+)"([^>]*)>((?:[^<]|<br\s*\/?>)*)<\//g,
    (_match, key, attrs, fallback) => `data-i18n="${key}"${attrs}>${t(key, fallback)}</`
  );

  // Server-side translate: replace data-i18n-html="key">html content
  // Only 2 elements use this (hero_title in <h1>, cta_title in <h2>), match up to closing parent tag
  html = html.replace(/data-i18n-html="([^"]+)">([\s\S]*?)<\/(h1|h2)>/g, (_match, key, fallback, tag) => {
    return `data-i18n-html="${key}">${t(key, fallback)}</${tag}>`;
  });

  if (pricing) html = fillPrices(html, pricing);

  return html;
}

// Replace the placeholder numbers in every data-price span with live rates.
// Keys: airport-{tpe|tsa|rmq|khh}-{S|M|L}, charter-{S|M|L|XL}-{6h|8h|ot}.
function fillPrices(html: string, pricing: PricingTables): string {
  const fmt = (n: number) => 'NT$' + Math.round(n).toLocaleString('en-US');
  const lookup = (key: string): number | null | undefined => {
    const [kind, a, b] = key.split('-');
    if (kind === 'airport') return pricing.airport[b]?.[a as 'tpe' | 'tsa' | 'rmq' | 'khh'];
    const row = pricing.charter[a];
    if (!row) return undefined;
    return b === '6h' ? row.h6 : b === '8h' ? row.h8 : row.overtime;
  };
  // The 6-hour column only shows when at least one vehicle has a 6h rate.
  if (!Object.values(pricing.charter).some((r) => r.h6)) {
    html = html
      .replace(/\s*<th data-i18n="pricing_6h">[^<]*<\/th>/, '')
      .replace(/\s*<td><span [^>]*data-price="charter-\w+-6h"[^>]*>[^<]*<\/span><\/td>/g, '');
  }
  return html.replace(/<span [^>]*data-price="([^"]+)"[^>]*>[^<]*<\/span>/g, (match, key: string) => {
    const v = lookup(key);
    if (v === undefined) return match; // unknown key or vehicle: keep as-is
    return v
      ? `<span class="price-val" data-price="${key}">${fmt(v)}</span>`
      : `<span class="price-na" data-price="${key}">—</span>`;
  });
}

// Keep backward-compatible export
export const bodyHTML = getBodyHTML('');
