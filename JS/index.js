let popUpIcons = document.querySelectorAll("#Gallery i"),
    popUpEle = document.querySelector(".popUp"),
    popUpBox = document.querySelector(".popUp .box"),
    popUpExit = document.querySelector(".popUp .exit"),
    popUpImg = document.querySelector(".popUp img"),
    popUpNext = document.querySelector(".popUp .next"),
    popUpPrev = document.querySelector(".popUp .prev"),
    images = document.querySelectorAll("#Gallery img"),
    currentImgIndex;

// self-invoke
(function (){
    for(let i=0;i<images.length;i++){
        let newIndicator = document.createElement("li");
        newIndicator.className = (i==0) ? "active me-2" : (i==images.length-1) ? "" : "me-2" ;
        newIndicator.textContent = i+1;
        document.querySelector(".popUp ul").append(newIndicator);
    }
})();

let popUpIndicators = document .querySelectorAll(".popUp li");

// functions
function togglePopUp(){
    popUpEle.classList.toggle("show");
}
function updateIndicators(){
    document.querySelector(".popUp li.active").classList.remove("active");
    popUpIndicators[currentImgIndex].classList.add("active");
}
function updateImgSrc(newSrc){
    popUpImg.setAttribute("src" , newSrc);
}
function nextSlide(){
    currentImgIndex = (currentImgIndex == images.length -1) ? 0 : ++currentImgIndex;
    let nextImgIndex = currentImgIndex,
        nextImgSrc = images[nextImgIndex].getAttribute("src");
    updateImgSrc(nextImgSrc);
    updateIndicators();
}
function prevSlide(){
    currentImgIndex = (currentImgIndex == 0) ? images.length -1 : --currentImgIndex;
    let prevImgIndex = currentImgIndex,
        prevImgSrc = images[prevImgIndex].getAttribute("src");
    updateImgSrc(prevImgSrc);
    updateIndicators();
}
function animationWrongIndex(){
    popUpBox.classList.add("wrong");
    popUpBox.addEventListener("animationend",function(){
        popUpBox.classList.remove("wrong");
    });
}
function animationSameIndex(){
    popUpBox.classList.add("same");
    popUpBox.addEventListener("animationend",function(){
        popUpBox.classList.remove("same");
    });
}

// open popUp
for(let i=0;i<popUpIcons.length;i++){
    popUpIcons[i].addEventListener("click", function(){
        let currentImgEle = popUpIcons[i].parentElement.previousElementSibling,
            currentImgSrc = currentImgEle.getAttribute("src");
        currentImgIndex = currentImgEle.dataset.index;
        updateImgSrc(currentImgSrc);
        updateIndicators();
        togglePopUp();
    });
}

popUpEle.addEventListener("click", togglePopUp);
popUpExit.addEventListener("click", togglePopUp);
popUpPrev.addEventListener("click", prevSlide);
popUpNext.addEventListener("click", nextSlide);

// stop propagation on the popUp box
popUpBox.addEventListener("click", function(e){
    e.stopPropagation();
});

// indicators click
for(let i=0;i<popUpIndicators.length;i++){
    popUpIndicators[i].addEventListener("click",function(){
        let indicatorIndex = Array.from(popUpIndicators).indexOf(popUpIndicators[i]);
        if(currentImgIndex == indicatorIndex){
            animationSameIndex();
        }
        else{
            currentImgIndex = indicatorIndex;
        }
        let currentImgSrc = images[currentImgIndex].getAttribute("src");
        updateImgSrc(currentImgSrc);
        updateIndicators();
    });
}

// keyboard events
document.addEventListener("keydown",function(e){
    if (e.key === "Escape" && popUpEle.classList.contains("show")){
        togglePopUp();
    }
    if (e.key === "ArrowLeft" && popUpEle.classList.contains("show")){
        prevSlide()
    }
    if (e.key === "ArrowRight" && popUpEle.classList.contains("show")) {
        nextSlide();
    }
    if (!isNaN(e.key) && e.key !== " " && popUpEle.classList.contains("show")){
        let keyNum = parseInt(e.key);
        if (keyNum == 0 || keyNum > images.length){
            animationWrongIndex();
        }
        else if(currentImgIndex == keyNum-1){
            animationSameIndex();
        }
        else{
            currentImgIndex = keyNum-1;
            let currentImgSrc = images[currentImgIndex].getAttribute("src");
            updateImgSrc(currentImgSrc);
            updateIndicators();
        }
    }
});