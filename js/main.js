const sections = Array.from(document.querySelectorAll('section'));
const navLinks = document.querySelectorAll('.nav-links a');
const nav = document.getElementById('mainNav');
const dotsWrap = document.getElementById('progressDots');

// build progress dots
const dots = [];
if(dotsWrap){
    sections.forEach((s,i)=>{
        const d = document.createElement('span');
        d.dataset.index = i;
        dotsWrap.appendChild(d);
    });
    dots.push(...dotsWrap.querySelectorAll('span'));
}

const navMap = { inicio:'inicio', pensamos:'pensamos', refugio:'pensamos', contexto:'somos', relevancia:'somos', somos:'somos', hacemos:'hacemos', atributos:'hacemos', marcas:'marcas', contacto:'marcas' };

const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        const id = entry.target.id;
        const theme = entry.target.dataset.theme;

        if(id === 'inicio'){
            nav.classList.toggle('scrolled', !(entry.isIntersecting && entry.intersectionRatio > 0.5));
        }

        if(entry.isIntersecting && entry.intersectionRatio > 0.5){
            nav.classList.toggle('theme-light', theme === 'light');
            nav.classList.toggle('theme-dark', theme === 'dark');
            if(dotsWrap){
                dotsWrap.classList.toggle('theme-light', theme === 'light');
                dotsWrap.classList.toggle('theme-dark', theme === 'dark');
            }

            const target = navMap[id] || id;
            navLinks.forEach(a=> a.classList.toggle('active', a.dataset.target === target));

            const idx = sections.indexOf(entry.target);
            dots.forEach(d=> d.classList.toggle('active', Number(d.dataset.index) === idx));
        }
    });
}, { threshold:[0.5] });

sections.forEach(s=> observer.observe(s));

dots.forEach(d=>{
    d.addEventListener('click', ()=>{
    sections[Number(d.dataset.index)].scrollIntoView({behavior:'smooth'});
    });
});