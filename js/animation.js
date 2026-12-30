const initAnimation = () => {
    const canvas = document.getElementById("scroll-image");
    if (!canvas) return;
    const context = canvas.getContext("2d");
    
    const frameCount = 152;
    const currentFrame = index => (
        `animation/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
    );
    
    const img = new Image();
    img.src = currentFrame(0);
    
    canvas.width = 1920; 
    canvas.height = 1080;
    
    img.onload = function() {
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    
    const updateImage = index => {
        img.src = currentFrame(index);
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    
    window.addEventListener('scroll', () => {  
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const maxScrollTop = document.documentElement.scrollHeight - window.innerHeight;
        
        let scrollFraction = scrollTop / maxScrollTop;
        if (scrollFraction < 0) scrollFraction = 0;
        if (scrollFraction > 1) scrollFraction = 1;
        
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(scrollFraction * frameCount)
        );
        
        requestAnimationFrame(() => updateImage(frameIndex));
    });
    
    // Preload images
    const preloadImages = () => {
        for (let i = 1; i < frameCount; i++) {
            const preImg = new Image();
            preImg.src = currentFrame(i);
        }
    };
    
    preloadImages();
};

document.addEventListener('DOMContentLoaded', initAnimation);
