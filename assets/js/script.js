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

// Up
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