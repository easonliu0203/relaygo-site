import type { Locale } from '@/lib/i18n-config';

type Dict = Record<Locale, string>;

export const PAGE_TITLES: Dict = {
  'zh-TW': '取消與退款政策｜RelayGo 台灣包車・機場接送',
  'zh-CN': '取消与退款政策｜RelayGo 台湾包车・机场接送',
  en: 'Cancellation & Refund Policy | RelayGo Taiwan Charter & Airport Transfer',
  ja: 'キャンセル・返金ポリシー｜RelayGo 台湾チャーター・空港送迎',
  ko: '취소 및 환불 정책 | RelayGo 대만 전세차·공항 픽업',
  th: 'นโยบายการยกเลิกและคืนเงิน | RelayGo รถเช่าพร้อมคนขับและรับส่งสนามบินในไต้หวัน',
  vi: 'Chính sách hủy và hoàn tiền | RelayGo thuê xe & đưa đón sân bay Đài Loan',
  ms: 'Polisi Pembatalan & Bayaran Balik | RelayGo Sewa Kereta & Pemindahan Lapangan Terbang Taiwan',
  id: 'Kebijakan Pembatalan & Pengembalian Dana | RelayGo Sewa Mobil & Antar Jemput Bandara Taiwan',
  fil: 'Patakaran sa Pagkansela at Refund | RelayGo Taiwan Charter at Airport Transfer',
};

export const PAGE_DESCS: Dict = {
  'zh-TW': 'RelayGo 包車旅遊與機場接送的取消、改期與退款規則：出發前 14 天以上取消全額退還訂金，依取消時間扣除不同比例。',
  'zh-CN': 'RelayGo 包车旅游与机场接送的取消、改期与退款规则：出发前 14 天以上取消全额退还订金，按取消时间扣除不同比例。',
  en: 'Cancellation, rescheduling and refund rules for RelayGo charter tours and airport transfers: cancel 14+ days before departure for a full deposit refund.',
  ja: 'RelayGo のチャーター・空港送迎のキャンセル、日程変更、返金ルール。出発 14 日以上前のキャンセルは前払い金を全額返金します。',
  ko: 'RelayGo 전세차·공항 픽업의 취소, 일정 변경, 환불 규정. 출발 14일 이전 취소 시 예약금 전액 환불됩니다.',
  th: 'กฎการยกเลิก เลื่อนวัน และคืนเงินของ RelayGo สำหรับรถเช่าเหมาและรับส่งสนามบิน ยกเลิกก่อนเดินทาง 14 วันขึ้นไปคืนมัดจำเต็มจำนวน',
  vi: 'Quy định hủy, đổi lịch và hoàn tiền của RelayGo cho thuê xe tour và đưa đón sân bay: hủy trước 14 ngày trở lên được hoàn toàn bộ tiền cọc.',
  ms: 'Peraturan pembatalan, penjadualan semula dan bayaran balik RelayGo: batal 14 hari atau lebih sebelum perjalanan untuk bayaran balik deposit penuh.',
  id: 'Aturan pembatalan, penjadwalan ulang, dan pengembalian dana RelayGo: batalkan 14 hari atau lebih sebelum keberangkatan untuk pengembalian DP penuh.',
  fil: 'Mga patakaran ng RelayGo sa pagkansela, pag-reschedule at refund: magkansela 14 na araw o higit pa bago ang biyahe para sa buong refund ng deposito.',
};

export const PAGE_KEYWORDS: Dict = {
  'zh-TW': '包車取消政策,包車退款,機場接送取消,RelayGo 退款',
  'zh-CN': '包车取消政策,包车退款,机场接送取消,RelayGo 退款',
  en: 'Taiwan charter cancellation policy, airport transfer refund, RelayGo refund',
  ja: '台湾 チャーター キャンセル,空港送迎 返金,RelayGo 返金',
  ko: '대만 전세차 취소,공항 픽업 환불,RelayGo 환불',
  th: 'ยกเลิกรถเช่าไต้หวัน,คืนเงินรับส่งสนามบิน,RelayGo คืนเงิน',
  vi: 'hủy thuê xe Đài Loan,hoàn tiền đưa đón sân bay,RelayGo hoàn tiền',
  ms: 'pembatalan sewa kereta Taiwan,bayaran balik pemindahan lapangan terbang,RelayGo',
  id: 'pembatalan sewa mobil Taiwan,refund antar jemput bandara,RelayGo',
  fil: 'Taiwan charter cancellation,airport transfer refund,RelayGo refund',
};

export const UI: Record<string, Dict> = {
  bcHome: {
    'zh-TW': '首頁', 'zh-CN': '首页', en: 'Home', ja: 'ホーム', ko: '홈',
    th: 'หน้าแรก', vi: 'Trang chủ', ms: 'Laman Utama', id: 'Beranda', fil: 'Home',
  },
  h1: {
    'zh-TW': '取消與退款政策', 'zh-CN': '取消与退款政策', en: 'Cancellation & Refund Policy',
    ja: 'キャンセル・返金ポリシー', ko: '취소 및 환불 정책', th: 'นโยบายการยกเลิกและคืนเงิน',
    vi: 'Chính sách hủy và hoàn tiền', ms: 'Polisi Pembatalan & Bayaran Balik',
    id: 'Kebijakan Pembatalan & Pengembalian Dana', fil: 'Patakaran sa Pagkansela at Refund',
  },
  intro: {
    'zh-TW': '適用於 RelayGo 包車旅遊與機場接送訂單，與 APP 內顯示的條款相同。',
    'zh-CN': '适用于 RelayGo 包车旅游与机场接送订单，与 APP 内显示的条款相同。',
    en: 'Applies to RelayGo charter tour and airport transfer bookings. Same terms as shown in the app.',
    ja: 'RelayGo のチャーター・空港送迎のご予約に適用され、アプリ内の規約と同じ内容です。',
    ko: 'RelayGo 전세차 및 공항 픽업 예약에 적용되며, 앱에 표시되는 약관과 동일합니다.',
    th: 'ใช้กับการจองรถเช่าเหมาและรับส่งสนามบินของ RelayGo เนื้อหาเดียวกับที่แสดงในแอป',
    vi: 'Áp dụng cho đơn thuê xe tour và đưa đón sân bay của RelayGo, giống điều khoản hiển thị trong ứng dụng.',
    ms: 'Terpakai untuk tempahan sewa kereta dan pemindahan lapangan terbang RelayGo. Sama seperti terma dalam aplikasi.',
    id: 'Berlaku untuk pemesanan sewa mobil dan antar jemput bandara RelayGo. Sama dengan ketentuan di aplikasi.',
    fil: 'Para sa mga booking ng RelayGo charter tour at airport transfer. Pareho sa mga tuntuning nasa app.',
  },
  langNote: {
    'zh-TW': '', 'zh-CN': '', en: '', ja: '', ko: '',
    th: 'ขณะนี้นโยบายนี้มีเฉพาะภาษาอังกฤษ',
    vi: 'Chính sách này hiện chỉ có bản tiếng Anh.',
    ms: 'Polisi ini buat masa ini hanya tersedia dalam bahasa Inggeris.',
    id: 'Kebijakan ini saat ini hanya tersedia dalam bahasa Inggris.',
    fil: 'Sa ngayon, nasa English lang ang patakarang ito.',
  },
  updated: {
    'zh-TW': '最後更新', 'zh-CN': '最后更新', en: 'Last updated', ja: '最終更新', ko: '최종 업데이트',
    th: 'อัปเดตล่าสุด', vi: 'Cập nhật lần cuối', ms: 'Kemas kini terakhir', id: 'Terakhir diperbarui', fil: 'Huling update',
  },
  contact: {
    'zh-TW': '有任何問題，請在 APP 內聯絡客服，或寫信到 support@relaygo.pro。',
    'zh-CN': '如有任何问题，请在 APP 内联系客服，或发邮件到 support@relaygo.pro。',
    en: 'Questions? Contact customer service in the app or email support@relaygo.pro.',
    ja: 'ご不明な点はアプリ内のカスタマーサービス、または support@relaygo.pro までご連絡ください。',
    ko: '문의 사항은 앱 내 고객센터 또는 support@relaygo.pro로 연락해 주세요.',
    th: 'มีคำถาม ติดต่อฝ่ายบริการลูกค้าในแอป หรืออีเมล support@relaygo.pro',
    vi: 'Có thắc mắc? Liên hệ chăm sóc khách hàng trong ứng dụng hoặc email support@relaygo.pro.',
    ms: 'Ada soalan? Hubungi khidmat pelanggan dalam aplikasi atau e-mel support@relaygo.pro.',
    id: 'Ada pertanyaan? Hubungi layanan pelanggan di aplikasi atau email support@relaygo.pro.',
    fil: 'May tanong? Kontakin ang customer service sa app o mag-email sa support@relaygo.pro.',
  },
  unavailable: {
    'zh-TW': '目前無法載入政策內容，請稍後再試，或在 APP 下單頁查看。',
    'zh-CN': '目前无法加载政策内容，请稍后再试，或在 APP 下单页查看。',
    en: 'The policy could not be loaded right now. Please try again later or view it on the booking page in the app.',
    ja: '現在ポリシーを読み込めません。しばらくしてから再度お試しいただくか、アプリの予約画面でご確認ください。',
    ko: '현재 정책을 불러올 수 없습니다. 잠시 후 다시 시도하거나 앱 예약 화면에서 확인해 주세요.',
    th: 'ไม่สามารถโหลดนโยบายได้ในขณะนี้ โปรดลองอีกครั้งภายหลัง หรือดูในหน้าจองของแอป',
    vi: 'Hiện không tải được chính sách. Vui lòng thử lại sau hoặc xem trong trang đặt xe của ứng dụng.',
    ms: 'Polisi tidak dapat dimuatkan sekarang. Sila cuba lagi nanti atau lihat di halaman tempahan dalam aplikasi.',
    id: 'Kebijakan tidak dapat dimuat saat ini. Silakan coba lagi nanti atau lihat di halaman pemesanan aplikasi.',
    fil: 'Hindi ma-load ang patakaran ngayon. Subukan ulit mamaya o tingnan sa booking page ng app.',
  },
};
