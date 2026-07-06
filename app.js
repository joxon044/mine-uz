document.addEventListener('DOMContentLoaded', () => {
    
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '12px 24px';
            navbar.parentElement.style.background = 'rgba(7, 8, 12, 0.95)';
            navbar.parentElement.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.padding = '16px 24px';
            navbar.parentElement.style.background = 'rgba(7, 8, 12, 0.75)';
            navbar.parentElement.style.boxShadow = 'none';
        }
    });
    const tabBtns = document.querySelectorAll('.tab-btn');
    const gridItems = document.querySelectorAll('.grid-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-category');

            gridItems.forEach(item => {
                const itemCategory = item.getAttribute('data-item-category');
                
                if (category === 'all' || itemCategory === category) {
                    item.classList.add('show');
                } else {
                    item.classList.remove('show');
                }
            });
        });
    });


    const copyBtn = document.getElementById('btn-copy-ip');
    const serverIp = document.getElementById('server-ip');
    const copyText = document.getElementById('copy-text');

    if (copyBtn && serverIp) {
        copyBtn.addEventListener('click', () => {
            const ipText = serverIp.textContent || 'play.mineuz.uz';
            
            navigator.clipboard.writeText(ipText).then(() => {
                copyBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Copied!';
                copyBtn.style.background = 'linear-gradient(135deg, #00FF66 0%, #00B0FF 100%)';
                
                setTimeout(() => {
                    copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Nusxalash';
                    copyBtn.style.background = '';
                }, 2000);
            }).catch(err => {
                console.error('Nusxalashda xatolik yuz berdi:', err);
                
                const textArea = document.createElement('textarea');
                textArea.value = ipText;
                document.body.appendChild(textArea);
                textArea.select();
                try {
                    document.execCommand('copy');
                    copyBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Copied!';
                    setTimeout(() => {
                        copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Nusxalash';
                    }, 2000);
                } catch (e) {
                    copyBtn.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Error';
                }
                document.body.removeChild(textArea);
            });
        });
    }

    
    const playerCountEl = document.getElementById('player-count');
    const pingValueEl = document.getElementById('ping-value');

    if (playerCountEl && pingValueEl) {
        let baseCount = 247;
        
        setInterval(() => {

            const fluctuation = Math.floor(Math.random() * 7) - 3; 
            baseCount = Math.max(180, Math.min(480, baseCount + fluctuation));
            playerCountEl.textContent = baseCount;


            const pingVal = Math.floor(Math.random() * 9) + 18; 
            pingValueEl.textContent = `${pingVal}ms`;
        }, 4000);
    }
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('name');
            const telegramInput = document.getElementById('telegram');
            const subjectInput = document.getElementById('subject');
            const messageInput = document.getElementById('message');
            const submitBtn = contactForm.querySelector('.submit-btn');

            const originalBtnHtml = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Yuborilmoqda...';

            setTimeout(() => {
                formFeedback.textContent = `Rahmat ${nameInput.value}! Xabaringiz Jahongir Abduraxmonovga muvaffaqiyatli yuborildi. Telegram orqali bog'lanamiz.`;
                formFeedback.className = 'form-feedback success';
            
                contactForm.reset();

                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnHtml;

                setTimeout(() => {
                    formFeedback.style.display = 'none';
                }, 6000);

            }, 1200);
        });
    }

    const playBtn = document.getElementById('play-btn');
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            alert("MineUZ serveriga ulanish uchun Minecraft o'yinini ishga tushiring, 'Multiplayer' -> 'Add Server' bo'limiga kiring va 'play.mineuz.uz' manzilini kiriting!");
        });
    }
});
