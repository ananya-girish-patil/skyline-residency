/* ==========================
   AI HOME RECOMMENDATION
========================== */

function recommendHome() {

    const budget =
    document.getElementById("budget").value;

    const result =
    document.getElementById("result");

    if (budget === "50") {

        result.innerHTML =
        "🏡 Recommended: Skyline 2BHK Residence - Ideal for small families and first-time homebuyers.";

    }

    else if (budget === "100") {

        result.innerHTML =
        "🏡 Recommended: Skyline 3BHK Premium Residence - Perfect balance of luxury and comfort.";

    }

    else if (budget === "200") {

        result.innerHTML =
        "🏡 Recommended: Skyline Luxury Villa - Premium lifestyle with spacious living.";

    }

    else {

        result.innerHTML =
        "⚠️ Please select a budget to receive a recommendation.";

    }
}


/* ==========================
   EMI CALCULATOR
========================== */

function calculateEMI() {

    const loan =
    parseFloat(
        document.getElementById("loan").value
    );

    const result =
    document.getElementById("emiResult");

    if (!loan || loan <= 0) {

        result.innerHTML =
        "⚠️ Please enter a valid property price.";

        return;
    }

    /* Simple estimated EMI */

    const emi =
    Math.round(loan * 0.01);

    result.innerHTML =
    "💰 Estimated Monthly EMI: ₹ " +
    emi.toLocaleString();
}


/* ==========================
   CHAT BUTTON
========================== */

const chatButton =
document.querySelector(".chat-button");

if(chatButton){

    chatButton.addEventListener("click", function(){

        alert(
            "👋 Hello! Welcome to Skyline Residency.\n\nHow can we help you today?\n\n• Property Availability\n• Amenities\n• Pricing\n• Site Visit Booking"
        );

    });

}


/* ==========================
   SMOOTH APPEAR ANIMATION
========================== */

const cards =
document.querySelectorAll(
    ".card, .location-card, .investment-card, .testimonial"
);

const observer =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

},{
    threshold:0.2
});

cards.forEach(card=>{

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition =
    "all 0.8s ease";

    observer.observe(card);

});


/* ==========================
   NAVBAR SCROLL EFFECT
========================== */

window.addEventListener("scroll", ()=>{

    const nav =
    document.querySelector("nav");

    if(window.scrollY > 50){

        nav.style.background =
        "rgba(11,31,58,0.9)";

    }

    else{

        nav.style.background =
        "rgba(255,255,255,0.15)";

    }

});