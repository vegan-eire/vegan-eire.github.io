/* CODE BY -LYANA- */

/* JAVASCRIPT FOR MAIN RECIPE CONTENT */

/* calling the print method in the browser to print content of current window  */
document.getElementById('print').addEventListener('click', function() {
    window.print();
});

/* in .ingredients-list span,
 data-* attribute is used to store custom data 
src=https://www.w3schools.com/tags/att_data-.asp
the ingredients have been assigned with the attribute data-number */
// this is to avoid any errors especially dealing with literal fractions (fractions are only for aesthetic purpose)

function formatFraction(number) {
    // define the fractions (so that numbers are clearly defined)
    // it will look for object keys we have defined in the html under the data-number attribute
    const fractions = {
        0.13:"⅛",
        0.25: "¼",
        0.33: "⅓",
        0.50: "½",
        0.66: "⅔",
        0.75: "¾"
    };

    // round up the value to 2 decimals using toFixed()
    /* object keys are Strings even if it is in numerical form */
    let roundedNumber=number.toFixed(2);

    if (fractions[roundedNumber]){
        return fractions[roundedNumber];
    }
    else{
        //for whole numbers such as 5.00
        if (roundedNumber.endsWith('.00')) {
            // use slice(start.end) to only return selected elements in an array src=https://www.w3schools.com/jsref/jsref_slice_array.asp
            // array index starts at 0 & negative numbers select numbers from the end of an array - for example like (0,-3)
            return roundedNumber.slice(0,-3);
        }
        else{
            return roundedNumber;
        }
    }
}

// setting variables in the document
const buttonScale=document.querySelectorAll('.ingredient-scale button');
const numbers=document.querySelectorAll('.ingredients-list .number');
const yield=document.getElementById('recipe-yield-label');
const servings=document.querySelector('.recipe-serving-number');
/* data- attributes in the class .recipe-serving-number are accessed with servings.dataset which gives number: "" which is a String
src=https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/dataset */
//parseFloat is used to convert a String "" into a number with decimals
const initialServings=parseFloat(servings.dataset.number);

// text.Content 
servings.textContent=initialServings;

// loop for all 3 scale buttons and storing it in the variable "button"
for (var i=0;i<buttonScale.length;i++) {
    var button=buttonScale[i];

    button.addEventListener('click',function() { // add a click event to each button
        
        var scaleText=this.textContent; // get the scale factor from the buttons (0.5x,1x,2x)
        
        var scaleNumberString=scaleText.replace("x",""); // store only the number in the scale button
        
        var scale=parseFloat(scaleNumberString); // convert the String to a number & store it in scale

        
        for (var j=0;j<numbers.length;j++) { // update ingredients quantities
            var num=numbers[j];
            var number=parseFloat(num.dataset.number);
            var scaled=number*scale;
            num.textContent=formatFraction(scaled); //display any decimal numbers as a fraction
        }
        
        yield.textContent="x" + scale; // update yield label

        var scaledServings=initialServings*scale; // update the servings
        /* initially used == but === is better to compare values AND type
        src=https://www.w3schools.com/js/js_best_practices.asp
        src=https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness */
        if(scaledServings%1===0) {

            servings.textContent=scaledServings; // if its a whole number
        }
        else{
            
            servings.textContent=scaledServings.toFixed(1); // if its a decimal, then just show only 1 decimal place to keep consistent
        }

        for (var h=0;h<buttonScale.length;h++) {
            buttonScale[h].classList.remove('active'); // removing the active class from all buttons
        }
        
        this.classList.add('active'); // adding the active class to the clicked button
    })
}

/* JAVASCRIPT FOR CAROUSEL */

// assigning variables to the classes in carousel section */
const box=document.querySelector('.carousel-box');
const content=document.querySelector('.carousel-content');
const leftButton=document.querySelector('.arrow.left');
const rightButton=document.querySelector('.arrow.right');


const firstImage=content.querySelector('img'); // select first image in the carousel (querySelectorAll selects all images)
const imageWidth=firstImage.offsetWidth; //returns the width of the element src=https://www.w3schools.com/Jsref/prop_element_offsetwidth.asp
const imageGap=32;
const itemWidth=imageWidth+imageGap;

// click function for the left button - move the carousel content to the left by the width of the item
leftButton.addEventListener('click', function() {
  box.scrollBy( {
    left: -itemWidth,
    behavior: 'smooth'
  });
});

// click function for the right button - move the carousel content to the right by the width of the item
rightButton.addEventListener('click', function() {
  box.scrollBy({
    left: itemWidth,
    behavior: 'smooth'
  });
});