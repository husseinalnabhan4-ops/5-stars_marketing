function goProfile(pageName) {
window.location.href = pageName; }



function addToCart(productName) {
console.log(productName + "لقد تم إرسال رسالتك 📨");
alert(productName + "لقد تم إرسال رسالتك 📨");}
let slideIndex = 0;
const slides = document.getElementsByClassName("mySlides");

function showSlides() {
    
    // Önceki aktif slaytı bul
    const prevSlide = slides[slideIndex];
    if (prevSlide) {
        // Eski slayttan 'active' sınıfını kaldır ve 'animate-out' sınıfını ekle
        prevSlide.classList.remove('active');
        prevSlide.classList.add('animate-out');
        
        // Animasyon bitince display: none yapmak için
        setTimeout(() => {
            prevSlide.classList.remove('animate-out');
            prevSlide.style.display = 'none';
        }, 1000); // CSS animasyon süresi (1s) kadar bekler
    }

    // İndeksi bir sonraki resme ilerlet (döngüsel)
    slideIndex++;
    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }  


    // 5 saniye (5000ms) sonra tekrar çağır
    setTimeout(showSlides, 5000); 
}

// Kodunuzun en alt satırına bu satırı ekleyerek döngüyü başlatın.
setTimeout(showSlides, 5000);