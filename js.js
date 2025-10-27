const topnav = document.getElementById("topnav")
const block2 =document.getElementById("block2")
const block3 =document.getElementById("block3")
const block4 =document.getElementById("block4")
const block5 =document.getElementById("block5")
/*เปิดหน้าต่าง*/
const welcometoportfolio = document.getElementById("welcometoportfolio")

topnav.addEventListener("click", () => {
    block2.style.opacity = "1";
})
topnav.addEventListener("click", () => {
    block3.style.opacity = "1";
})
topnav.addEventListener("click", () => {
    block4.style.opacity = "1";
})
topnav.addEventListener("click", () => {
    block5.style.opacity = "1";
})
/*เปิดหน้าต่าง*/
welcometoportfolio.addEventListener("click", () => {
    welcometoportfolio.classList.add("hide");
})
const navHeight = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 70;

    document.querySelectorAll('a.nav-link[href^="#"]').forEach(link=>{
      link.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if(!target) return;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight + 6; // +6 บัฟเฟอร์
        window.scrollTo({ top, behavior: 'smooth' });
        document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
        this.classList.add('active');
    });
});
