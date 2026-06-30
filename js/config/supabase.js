// ================================================================
// 🔌 إعدادات Supabase
// ================================================================

const SUPABASE_URL = 'https://snwtrarkjlcrllvveelt.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_DVR-47wWKu2zIObbaaW0AQ_kV5LGo6D';

// إنشاء عميل Supabase
let supabase = null;
let supabaseReady = false;

try {
    supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    supabaseReady = true;
    console.log('✅ تم الاتصال بـ Supabase');
} catch (e) {
    console.warn('⚠️ فشل الاتصال بـ Supabase:', e.message);
}

// تصدير المتغيرات للاستخدام في الملفات الأخرى
window.supabaseClient = supabase;
window.supabaseReady = supabaseReady;