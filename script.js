function serviceClicked(serviceName){
    alert("You selected: " + serviceName);
}

 function serviceClicked(serviceName) {
    alert("You selected: " + serviceName);
}

const form = document.getElementById("bookingForm");

if (form) {
    form.addEventListener("submit", function (e) {

        e.preventDefault();

        let name = document.getElementById("name").value;
        let phone = document.getElementById("phone").value;
        let service = document.getElementById("service").value;
        let date = document.getElementById("date").value;
        let message = document.getElementById("message").value;

        let text =
            "Hello Emma Tech Solutions.%0A%0A" +
            "My Name: " + name + "%0A" +
            "Phone: " + phone + "%0A" +
            "Service: " + service + "%0A" +
            "Preferred Date: " + date + "%0A" +
            "Problem: " + message;

        window.location.href =
            "https://wa.me/2349057988270?text=" + text;
    });
}

const themeBtn = document.getElementById("themeToggle");

themeBtn.onclick = function(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        themeBtn.innerHTML="☀️";
    }else{
        themeBtn.innerHTML="🌙";
    }

};


window.addEventListener("load", function () {

    setTimeout(function () {

        document.getElementById("loader").style.display = "none";

        document.getElementById("content").style.display = "block";

    }, 2000);

});

const galleryImages = document.querySelectorAll(".gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");

galleryImages.forEach(img=>{
img.addEventListener("click",function(){
lightbox.style.display="flex";
lightboxImg.src=this.src;
});
});

closeBtn.onclick=function(){
lightbox.style.display="none";
};

lightbox.onclick=function(e){
if(e.target===lightbox){
lightbox.style.display="none";
}
};


let slideIndex = 0;

showSlides();

function showSlides(){

let slides = document.getElementsByClassName("slides");

for(let i=0;i<slides.length;i++){
slides[i].style.display="none";
}

slideIndex++;

if(slideIndex>slides.length){
slideIndex=1;
}

slides[slideIndex-1].style.display="block";

setTimeout(showSlides,3000);

}

 function toggleMenu(){
    document.getElementById("menu").classList.toggle("show");
}


/*Counter*/
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const current = +counter.innerText;

        const increment = Math.ceil(target / 100);

        if(current < target){
            counter.innerText = current + increment;
            setTimeout(updateCounter, 20);
        }else{
            counter.innerText = target + "+";
        }

    };

    updateCounter();

});


// Back To Top Button

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if(document.body.scrollTop > 300 || document.documentElement.scrollTop > 300){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

};

function topFunction(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}