// تبديل الوضع النهاري/الليلي
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// تحقق مما إذا كان هناك تفضيل مخزن
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'day') {
    body.classList.add('day-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('day-mode');
    
    if (body.classList.contains('day-mode')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'day');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'night');
    }
});

// تبديل خلفيات قسم البطل
const bgButtons = document.querySelectorAll('.bg-btn');
const bgOptions = document.querySelectorAll('.background-option');

bgButtons.forEach(button => {
    button.addEventListener('click', () => {
        const bgId = button.getAttribute('data-bg');
        
        // إلغاء تنشيط جميع الخلفيات والأزرار
        bgOptions.forEach(bg => bg.classList.remove('active'));
        bgButtons.forEach(btn => btn.classList.remove('active'));
        
        // تنشيط الخلفية المحددة والزر
        document.getElementById(bgId).classList.add('active');
        button.classList.add('active');
    });
});

// عداد التنازلي
function updateCountdown() {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    let hours = parseInt(hoursElement.textContent);
    let minutes = parseInt(minutesElement.textContent);
    let seconds = parseInt(secondsElement.textContent);
    
    if (seconds > 0) {
        seconds--;
    } else {
        seconds = 59;
        if (minutes > 0) {
            minutes--;
        } else {
            minutes = 59;
            if (hours > 0) {
                hours--;
            } else {
                // انتهى العداد
                hours = 0;
                minutes = 0;
                seconds = 0;
            }
        }
    }
    
    hoursElement.textContent = hours.toString().padStart(2, '0');
    minutesElement.textContent = minutes.toString().padStart(2, '0');
    secondsElement.textContent = seconds.toString().padStart(2, '0');
}

setInterval(updateCountdown, 1000);

// الأسئلة الشائعة
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const icon = question.querySelector('i');
        
        // إغلاق جميع الإجابات الأخرى
        document.querySelectorAll('.faq-answer').forEach(item => {
            if (item !== answer) {
                item.classList.remove('active');
            }
        });
        
        // تبديل الإجابة الحالية
        answer.classList.toggle('active');
        
        // تبديل الأيقونة
        if (answer.classList.contains('active')) {
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        } else {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    });
});

// نافذة الخروج
const exitPopup = document.getElementById('exitPopup');
const closePopup = document.getElementById('closePopup');

// إظهار نافذة الخروج عندما يحاول المستخدم المغادرة
document.addEventListener('mouseout', (e) => {
    if (e.clientY < 0) {
        exitPopup.classList.add('active');
    }
});

// إغلاق نافذة الخروج
closePopup.addEventListener('click', () => {
    exitPopup.classList.remove('active');
});

// إغلاق النافذة عند النقر خارجها
exitPopup.addEventListener('click', (e) => {
    if (e.target === exitPopup) {
        exitPopup.classList.remove('active');
    }
});

// تأثيرات التمرير السلس للروابط
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});