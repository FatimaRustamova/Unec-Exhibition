let all = document.querySelector(".all");
let photo = document.querySelector(".photo");
let video = document.querySelector(".video");
let participant = document.querySelector(".participant");
let photoGallery = document.querySelector(".photo-gallery");
let videoGallery = document.querySelector(".video-gallery");
let studentGallery = document.querySelector(".student-gallery");

all.addEventListener("click", ()=> {
    photoGallery.style.display = "flex";
    studentGallery.style.display = "flex";
    videoGallery.style.display = "flex";
})

photo.addEventListener("click", ()=> {
    photoGallery.style.display = "flex";
    studentGallery.style.display = "none";
    videoGallery.style.display = "none";
})

video.addEventListener("click", ()=> {
    photoGallery.style.display = "none";
    studentGallery.style.display = "none";
    videoGallery.style.display = "flex";
})

participant.addEventListener("click", ()=> {
    photoGallery.style.display = "none";
    studentGallery.style.display = "flex";
    videoGallery.style.display = "none";
})

let filtered = document.querySelectorAll(".filtered");

filtered.forEach(item => {
    item.addEventListener("click", () => {
      filtered.forEach(i => i.classList.remove("filter-active"));
      item.classList.add("filter-active");
    });
  });

let instagramLogo = document.querySelectorAll(".instagram-logo");
let linkedinLogo = document.querySelectorAll(".linkedin-logo");
let unecLogo = document.querySelectorAll(".unec-logo");
  
instagramLogo.forEach((element) => {
    element.addEventListener("click", ()=> {
        window.open("https://www.instagram.com/uneceduaz/")
    })
})
  
linkedinLogo.forEach((element) => {
    element.addEventListener("click", ()=> {
        window.open("https://www.linkedin.com/school/azerbaijan-state-university-of-economics/")
    })
})

unecLogo.forEach((element)=>{
    element.addEventListener("click", ()=> {
        window.open("https://unec.edu.az/")
    })
})

let up = document.querySelector(".up");

window.addEventListener("scroll", ()=> {
    if(window.scrollY > 400){
        up.style.visibility = "visible"  
    }
    else{
        up.style.visibility = ""
    }
})
  
up.addEventListener("click", ()=> {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth"
    })
})

let menu = document.querySelectorAll(".menu");
let modalMenu = document.querySelector(".modal-menu");

menu.forEach((element)=>{
    element.addEventListener("click", ()=> {
        if(modalMenu.style.top == "100px"){
            modalMenu.style.top = "-250px"
        }
        else{
            modalMenu.style.top = "100px"
        }
    })
})