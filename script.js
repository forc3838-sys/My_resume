document.addEventListener('DOMContentLoaded', () => {
    
    const tabButtons = document.querySelectorAll('.tab-button');
    const experienceItems = document.querySelectorAll('.experience-display-item');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            experienceItems.forEach(item => item.classList.remove('active'));

            const targetId = button.dataset.target;
            const targetItem = document.getElementById(targetId);
            if (targetItem) {
                targetItem.classList.add('active');
            }
        });
    });

    if (tabButtons.length > 0) {
        requestAnimationFrame(() => tabButtons[0].click());
    }

    
    experienceItems.forEach(item => {
        const sliderTrack = item.querySelector('.slider-track');
        const images = item.querySelectorAll('.slider-image');
        const itemVisualSlider = item.querySelector('.item-visual-slider'); 
        let currentIndex = 0;

        if (images.length <= 1) { 
            return; 
        }

        function updateSlider() {
            const imageWidth = images[0] ? images[0].clientWidth : 0;
            if (sliderTrack) {
                 sliderTrack.style.transform = `translateX(${-currentIndex * imageWidth}px)`;
            }
        }

        if (itemVisualSlider) {
            itemVisualSlider.addEventListener('click', (event) => {
                const clickX = event.clientX - itemVisualSlider.getBoundingClientRect().left; 
                const sliderWidth = itemVisualSlider.clientWidth;

                if (clickX < sliderWidth / 2) {
                    currentIndex = (currentIndex > 0) ? currentIndex - 1 : images.length - 1; // 循環到最後一張
                } else {
                    currentIndex = (currentIndex < images.length - 1) ? currentIndex + 1 : 0; // 循環到第一張
                }
                updateSlider();
            });
        }

        const observer = new MutationObserver(mutations => {
            mutations.forEach(mutation => {
                if (mutation.attributeName === 'class' && item.classList.contains('active')) {
                    requestAnimationFrame(() => updateSlider());
                }
            });
        });
        observer.observe(item, { attributes: true });

        window.addEventListener('resize', () => {
            if (item.classList.contains('active')) {
                updateSlider();
            }
        });
    });

    const progressCircles = document.querySelectorAll('.progress-circle');

    progressCircles.forEach(circle => {
        const progress = parseInt(circle.dataset.progress); 
        const foreground = circle.querySelector('.progress-foreground');
        const text = circle.querySelector('.progress-text');

        const circumference = 2 * Math.PI * 45; 
        
        const offset = circumference * (100 - progress) / 100;
        
        foreground.style.strokeDashoffset = offset;
        text.textContent = `${progress}%`;
    });
});