const menuOpenButton=document.querySelector("#menu-open-button");
const menuCloseButton=document.querySelector("#menu-close-button");
menuOpenButton.addEventListener("click",()=>{
    document.body.classList.toggle("show-mobile-menu");
});
menuCloseButton.addEventListener("click",()=>{
    menuOpenButton.click();
});

function checkLogin(page) {

    let user = localStorage.getItem("isLoggedIn");

    if(user === "true"){
        window.location.href = page;
    }
    else{
        alert("First login or signup");
        window.location.href = "Login.html";
    }

}