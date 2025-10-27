var allImages = Array.from(document.querySelectorAll("img"));
var bigLayer = document.querySelector(".bigLayer");
var smallLayerImage = document.querySelector(".smallLayerImage");
var leftArrow = document.querySelector(".leftAroo");
var rightArrow = document.querySelector(".rightAroo");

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

rightArrow.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= allImages.length) {
        currentIndex = 0;
    }
    smallLayerImage.style.cssText = `background-image:url(${allImages[currentIndex].getAttribute("src")}) `;
    ;
});
