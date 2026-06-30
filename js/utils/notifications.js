// ================================================================
// 🔔 إدارة التنبيهات - MathPlus
// ================================================================

function showAlert(message, type = 'error') {
    const alertDiv = document.getElementById('alertMessage');
    if (!alertDiv) {
        console.warn('❌ عنصر التنبيه غير موجود');
        return;
    }
    
    alertDiv.textContent = message;
    alertDiv.className = `alert alert-${type} show`;
    
    // إخفاء التنبيه تلقائياً بعد 5 ثواني
    clearTimeout(window.alertTimeout);
    window.alertTimeout = setTimeout(() => {
        alertDiv.classList.remove('show');
    }, 5000);
}

function hideAlert() {
    const alertDiv = document.getElementById('alertMessage');
    if (alertDiv) {
        alertDiv.classList.remove('show');
    }
}

function showSuccess(message) {
    showAlert(message, 'success');
}

function showError(message) {
    showAlert(message, 'error');
}

function showInfo(message) {
    showAlert(message, 'info');
}

function showWarning(message) {
    showAlert(message, 'warning');
}

// ----- تصدير الدوال -----
window.showAlert = showAlert;
window.hideAlert = hideAlert;
window.showSuccess = showSuccess;
window.showError = showError;
window.showInfo = showInfo;
window.showWarning = showWarning;