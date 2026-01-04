// Add JavaScript in Skills Section
//For HTML
let num = document.getElementById("num");
let counter = 0;
setInterval(()=>{
  if(counter==90){
    clearInterval();
  } else{
  counter += 1;
  num.innerHTML = counter + "%";
  }
},22)

// For CSS
let num1 = document.getElementById("num1");
let counter1 = 0;
let interval2 = setInterval(() => {
    if (counter1 === 90) {
        clearInterval(interval2);
    } else {
        counter1++;
        num1.innerHTML = counter1 + "%";
    }
}, 22);

// ForJavaScript
let num2= document.getElementById("num2");
let counter2 = 0;
let interval3 = setInterval(() => {
    if (counter2 === 80) {
        clearInterval(interval3);
    } else {
        counter2++;
        num2.innerHTML = counter2 + "%";
    }
}, 20);

// For Bootsrap
let num3= document.getElementById("num3");
let counter3= 0;
let interval4 = setInterval(() => {
    if (counter3 === 90) {
        clearInterval(interval4);
    } else {
        counter3++;
        num3.innerHTML = counter3 + "%";
    }
}, 22);

// For React
let num4= document.getElementById("num4");
let counter4= 0;

let interval5 = setInterval(() => {
    if (counter4 === 60) {
        clearInterval(interval5);
    } else {
        counter4++;
        num4.innerHTML = counter4 + "%";
    }
}, 28);

// Java
let num5= document.getElementById("num5");
let counter5= 0;
let interval6 = setInterval(() => {
    if (counter5 === 70) {
        clearInterval(interval6);
    } else {
        counter5++;
        num5.innerHTML = counter5 + "%";
    }
}, 25);

// MySql
let num6= document.getElementById("num6");
let counter6 = 0;
let interval7 = setInterval(() => {
    if (counter6 === 80) {
        clearInterval(interval7);
    } else {
        counter6++;
        num6.innerHTML = counter6 + "%";
    }
}, 20);

// For DSA
let num7= document.getElementById("num7");
let counter7 = 0;
let interval8 = setInterval(() => {
    if (counter7 === 50) {
        clearInterval(interval8);
    } else {
        counter7++;
        num7.innerHTML = counter7 + "%";
    }
}, 29);


 function toggleMode() {
      document.body.classList.toggle("light");
    }

    function openLightbox(img) {
      document.getElementById("lightbox").style.display = "flex";
      document.getElementById("lightImg").src = img.src;
    }

    function closeLightbox() {
      document.getElementById("lightbox").style.display = "none";
    }

    /* Scroll Reveal */
    const reveals = document.querySelectorAll(".reveal");
    window.addEventListener("scroll", () => {
      reveals.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          el.classList.add("show");
        }
      });
    });