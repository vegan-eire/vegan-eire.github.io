/* CODE BY -LYANA- */

document.addEventListener("DOMContentLoaded", function () {
  const box=document.getElementById("carousel");
  const slidesNodes=box.children; // assign all the child elements in the carousel (slides)
  const slides=Array.from(slidesNodes); //convert into an array so we can loop it
  const firstSlide=slides[0]
  const slideWidth=firstSlide.offsetWidth + 16; //the width of one slide

  /* duplicate slides one time and append to the end of the carousel - using double loops so that slides can be duplicated more */
  for (let j=0;j<4;j=j+1){

    for(let i=0;i<slides.length;i=i+1){

      const originalSlide=slides[i];
      const clone=originalSlide.cloneNode(true);
      box.appendChild(clone);
    }
  }

  let isPaused = false; // initialise variable for autoscroll when to pause

  function autoScroll() {
    if (isPaused == false) {
      box.scrollLeft=box.scrollLeft + 0.5;

      if (box.scrollLeft>=box.scrollWidth / 2) { // Reset scroll position when halfway through
        box.scrollLeft = 0;
      }
    }
    
    requestAnimationFrame(autoScroll); //ask browser to call autoScroll again before the browser renders again
  }
  
  autoScroll(); //make it loop over and over

  
  const arrowNode=document.querySelectorAll(".arrow"); // pause if the user hover or click the arrows
  const pauseTargets=[box, ...arrowNode]; // expand node into individual elements src=https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax
  
  for (let i=0;i<pauseTargets.length;i=i+1){
    const element=pauseTargets[i];
    element.addEventListener("mouseenter", function(){
      isPaused=true;
    });
    element.addEventListener("mouseleave", function(){
      isPaused=false;
    });
    element.addEventListener("touchstart", function(){
      isPaused=true;
    });
    element.addEventListener("touchend", function(){
      isPaused=false;
    });
  }

  //* ARROW NAV */
  const leftArrow=document.querySelector(".arrow-left");
  const rightArrow=document.querySelector(".arrow-right");

  leftArrow.addEventListener("click", function(){
    box.scrollBy({
      left: -slideWidth/2,
      behavior: "smooth"
    });
  });

  rightArrow.addEventListener("click", function(){
    box.scrollBy({
      left: slideWidth/2,
      behavior: "smooth"
    });
  });
});