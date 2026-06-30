// ================================================================
// 🛠️ دوال مساعدة - MathPlus
// ================================================================

// ----- الأعداد العربية -----
const AR_NUMBERS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠', '١١', '١٢', '١٣', '١٤', '١٥', '١٦'];

function toArabic(num) {
    if (num === undefined || num === null) return '٠';
    const str = String(num);
    return str.split('').map(d => AR_NUMBERS[parseInt(d)] || d).join('');
}

// ----- تحقق من وجود مستخدم مسجل -----
function isUserLoggedIn() {
    return window.currentUser !== null || window.isGuest === true;
}

// ----- الحصول على اسم المستخدم -----
function getUserDisplayName() {
    if (window.isGuest) return 'ضيف';
    if (window.userProfile?.full_name) return window.userProfile.full_name;
    if (window.currentUser?.email) return window.currentUser.email;
    return 'طالب';
}

// ----- الحصول على الصورة الرمزية -----
function getUserAvatar() {
    if (window.isGuest) return null;
    return window.userProfile?.avatar_id || null;
}

// ----- تنسيق التاريخ -----
function formatDate(date) {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// ----- إنشاء معرف فريد -----
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

// ----- حفظ في التخزين المحلي -----
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn('فشل الحفظ في localStorage:', e);
    }
}

// ----- قراءة من التخزين المحلي -----
function getFromStorage(key, defaultValue = null) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    } catch (e) {
        console.warn('فشل القراءة من localStorage:', e);
        return defaultValue;
    }
}

// ----- تصدير الدوال للاستخدام العالمي -----
window.toArabic = toArabic;
window.isUserLoggedIn = isUserLoggedIn;
window.getUserDisplayName = getUserDisplayName;
window.getUserAvatar = getUserAvatar;
window.formatDate = formatDate;
window.generateId = generateId;
window.saveToStorage = saveToStorage;
window.getFromStorage = getFromStorage;