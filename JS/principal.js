function startIntroPreloader() {
    const intro = document.getElementById('introScreen');
    const loaderFill = document.getElementById('loaderFill');

    if (!intro || !loaderFill) return;

    if (localStorage.getItem('introShown') === 'true') { 
        console.log("intro ja exibida");
        intro.remove();
        return;
    }

    sessionStorage.setItem('introShown', 'true');

    const duration = 3000;
    const start = performance.now();
    loaderFill.style.width = '0%';

    function animate(now) {
        const elapsed = now - start;
        const progress = Math.min(100, (elapsed / duration) * 100);
        loaderFill.style.width = progress + '%';

        if (elapsed < duration) {
            requestAnimationFrame(animate);
        } else {
            loaderFill.style.width = '100%';
            intro.classList.add('hide');
            setTimeout(() => intro.remove(), 1200);
        }
    }

    requestAnimationFrame(animate);
}

window.addEventListener('load', startIntroPreloader);