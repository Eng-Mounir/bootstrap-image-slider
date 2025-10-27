var allImages = Array.from(document.querySelectorAll("img"));
var bigLayer = document.querySelector(".bigLayer");
var smallLayerImage = document.querySelector(".smallLayerImage");
var leftArrow = document.querySelector(".leftAroo");
var rightArrow = document.querySelector(".rightAroo");
var closeBtn = document.querySelector(".closeBtn");

var currentIndex;
for (let i = 0; i < allImages.length; i++){
    allImages[i].addEventListener("click", function (e) {
        bigLayer.classList.remove("d-none");
         currentIndex = allImages.indexOf(e.target);
        console.log(currentIndex)
        console.log(e.target.getAttribute("src"));
        smallLayerImage.style.cssText = `background-image:url(${e.target.getAttribute("src")}) `;
    })
}
//right arrow function
rightArrow.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= allImages.length) {
        currentIndex = 0;
    }
    smallLayerImage.style.cssText = `background-image:url(${allImages[currentIndex].getAttribute("src")}) `;
    ;
});

//left arrow function
leftArrow.addEventListener("click", () => {
    currentIndex--;
    if (currentIndex <0) {
        currentIndex = allImages.length-1;
    }
    smallLayerImage.style.cssText = `background-image:url(${allImages[currentIndex].getAttribute("src")}) `;
    ;
});

//close btn 
closeBtn.addEventListener("click", () => {
    bigLayer.classList.add("d-none");
});
