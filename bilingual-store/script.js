document.addEventListener('DOMContentLoaded', () => {
    // Determine language from localStorage or default to 'en'
    let currentLang = localStorage.getItem('appLang') || 'en';
    applyLanguage(currentLang);

    // Language Toggle Listener
    const langToggleBtn = document.getElementById('langToggle');
    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            localStorage.setItem('appLang', currentLang);
            applyLanguage(currentLang);
        });
    }

    // Form Submission for WhatsApp
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        orderForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect Data
            const fullName = document.getElementById('fullName').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const product = document.getElementById('product').value.trim();
            const quantity = document.getElementById('quantity').value.trim();
            const address = document.getElementById('address').value.trim();
            const notes = document.getElementById('notes').value.trim();

            // Store info for WhatsApp
            // YOU CAN CHANGE THIS NUMBER TO YOUR DESIRED WHATSAPP NUMBER
            // Ensure format includes country code without + or 00. Example: 966500000000
            const WA_NUMBER = "213655295217"; // Added Morocco/Algeria prefix assuming 06.., modify if needed or just use "0655295217"

            let message = "";
            if (currentLang === 'ar') {
                message = `*طلب بحث جديد*\n\n` +
                          `*الاسم:* ${fullName}\n` +
                          `*رقم الهاتف:* ${phone}\n` +
                          `*موضوع البحث/التخصص:* ${product}\n` +
                          `*عدد الصفحات:* ${quantity}\n` +
                          `*الجامعة/الكلية:* ${address || 'غير محدد'}\n` +
                          `*متطلبات إضافية:* ${notes || 'لا يوجد'}`;
            } else {
                message = `*New Research Request*\n\n` +
                          `*Name:* ${fullName}\n` +
                          `*Phone:* ${phone}\n` +
                          `*Research Topic/Subject:* ${product}\n` +
                          `*Number of Pages:* ${quantity}\n` +
                          `*University/College:* ${address || 'N/A'}\n` +
                          `*Requirements:* ${notes || 'None'}`;
            }

            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${WA_NUMBER}?text=${encodedMessage}`;
            
            // Open in new tab
            window.open(whatsappUrl, '_blank');
        });
    }
});

function applyLanguage(lang) {
    const htmlElement = document.documentElement;
    const bodyElement = document.body;
    const langToggleBtn = document.getElementById('langToggle');

    if (lang === 'ar') {
        htmlElement.lang = 'ar';
        htmlElement.dir = 'rtl';
        bodyElement.classList.remove('lang-en', 'ltr');
        bodyElement.classList.add('lang-ar', 'rtl');
        if (langToggleBtn) langToggleBtn.textContent = 'English';
    } else {
        htmlElement.lang = 'en';
        htmlElement.dir = 'ltr';
        bodyElement.classList.remove('lang-ar', 'rtl');
        bodyElement.classList.add('lang-en', 'ltr');
        if (langToggleBtn) langToggleBtn.textContent = 'عربي';
    }
}
