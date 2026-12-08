// =========================================================
// Gupta Panipuri Center — script.js
// One shared file for all pages. Each feature first checks
// that its elements exist on the current page.
// =========================================================

document.addEventListener("DOMContentLoaded", function () {
    setUpMobileMenu();
    setUpIntro();
    setUpRotatingWord();
    setUpTicker();
    setUpMenuFilter();
    setUpSlideshow();
    setUpFaq();
    setUpBookingForm();
});

// ---------- 1. Mobile menu toggle ----------
function setUpMobileMenu() {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    if (menuToggle === null || mainNav === null) {
        return;
    }
    menuToggle.addEventListener("click", function () {
        mainNav.classList.toggle("open");
        if (mainNav.classList.contains("open")) {
            menuToggle.textContent = "Close";
        } else {
            menuToggle.textContent = "Menu";
        }
    });
}

// ---------- 2. Intro: crack the pani puri (frame swap) ----------
function setUpIntro() {
    const intro = document.getElementById("intro");
    if (intro === null) {
        return;
    }
    const puriImage = document.getElementById("introPuri");
    const introText = document.getElementById("introText");
    const skipButton = document.getElementById("skipIntro");

    const frames = [
        "images/puri-frame-1.svg",
        "images/puri-frame-2.svg",
        "images/puri-frame-3.svg",
        "images/puri-frame-4.svg",
        "images/puri-frame-5.svg"
    ];
    const messages = ["Tap the puri to crack it open", "Crack...", "Crack!", "Filling it up...", "Swaad shuru! Welcome!"];
    let frameIndex = 0;
    let hasStarted = false;

    function closeIntro() {
        intro.classList.add("hidden");
    }

    function crackPuri() {
        if (hasStarted === true) {
            return;
        }
        hasStarted = true;
        showNextFrame();
    }

    // recursive: each frame schedules the next one
    function showNextFrame() {
        frameIndex++;
        puriImage.setAttribute("src", frames[frameIndex]);
        introText.textContent = messages[frameIndex];
        if (frameIndex < frames.length - 1) {
            setTimeout(showNextFrame, 350);
        } else {
            setTimeout(closeIntro, 900);
        }
    }

    puriImage.addEventListener("click", crackPuri);
    skipButton.addEventListener("click", closeIntro);

    // If the visitor does not tap, crack it automatically
    setTimeout(crackPuri, 2500);
}

// ---------- 3. Rotating word in the hero ----------
function setUpRotatingWord() {
    const rotatingWord = document.getElementById("rotatingWord");
    if (rotatingWord === null) {
        return;
    }
    const words = ["pani puri", "sev puri", "dahi puri", "bhel puri", "ragda pattice", "sandwich"];
    let wordIndex = 0;
    setInterval(function () {
        wordIndex = (wordIndex + 1) % words.length;
        rotatingWord.textContent = words[wordIndex];
    }, 1800);
}

// ---------- 4. Moving text band (string marquee) ----------
function setUpTicker() {
    const ticker = document.getElementById("ticker");
    if (ticker === null) {
        return;
    }
    // Repeat the text so the band is always full
    let tickerText = ticker.textContent;
    tickerText = tickerText + tickerText + tickerText;
    setInterval(function () {
        // move the first character to the end
        tickerText = tickerText.slice(1) + tickerText.slice(0, 1);
        ticker.textContent = tickerText;
    }, 150);
}

// ---------- 5. Menu filter (event delegation) ----------
function setUpMenuFilter() {
    const filterBar = document.getElementById("filterBar");
    if (filterBar === null) {
        return;
    }
    const dishes = document.querySelectorAll(".dish-card");
    const filterButtons = filterBar.children;
    const countText = document.getElementById("dishCount");

    filterBar.addEventListener("click", function (e) {
        if (!e.target.classList.contains("filter-btn")) {
            return;
        }
        const chosen = e.target.getAttribute("value");

        // highlight the clicked button only
        for (const button of filterButtons) {
            button.classList.remove("active");
        }
        e.target.classList.add("active");

        // show or hide each dish
        let shown = 0;
        for (const dish of dishes) {
            if (chosen === "all" || dish.classList.contains(chosen)) {
                dish.classList.remove("hidden");
                shown++;
            } else {
                dish.classList.add("hidden");
            }
        }
        countText.textContent = `Showing ${shown} of ${dishes.length} dishes`;
    });
}

// ---------- 6. Events slideshow ----------
function setUpSlideshow() {
    const slideImage = document.getElementById("slideImage");
    if (slideImage === null) {
        return;
    }
    const slideCaption = document.getElementById("slideCaption");
    const slideNumber = document.getElementById("slideNumber");
    const prevButton = document.getElementById("prevSlide");
    const nextButton = document.getElementById("nextSlide");

    // Each slide is an object (key-value pairs)
    const slides = [
        { image: "images/event-birthday.jpeg", caption: "Birthday party: chaat counter for family and friends" },
        { image: "images/event-house.jpeg", caption: "House function: puja and get-together" },
        { image: "images/event-corporate.jpeg", caption: "Corporate event: office snack counter" }
    ];
    let current = 0;

    function showSlide(index) {
        current = (index + slides.length) % slides.length;
        slideImage.setAttribute("src", slides[current].image);
        slideImage.setAttribute("alt", slides[current].caption);
        slideCaption.textContent = slides[current].caption;
        slideNumber.textContent = `${current + 1} / ${slides.length}`;
    }

    prevButton.addEventListener("click", function () {
        showSlide(current - 1);
    });
    nextButton.addEventListener("click", function () {
        showSlide(current + 1);
    });

    setInterval(function () {
        showSlide(current + 1);
    }, 4000);

    showSlide(0);
}

// ---------- 7. FAQ open / close ----------
function setUpFaq() {
    const questions = document.getElementsByClassName("faq-question");
    for (const question of questions) {
        question.addEventListener("click", function (e) {
            const answer = e.currentTarget.nextElementSibling;
            answer.classList.toggle("hidden");
        });
    }
}

// ---------- 8. Booking form -> WhatsApp message ----------
function listToText(items) {
    // ["a", "b", "c"] -> "a, b, c"
    let text = "";
    for (let i = 0; i < items.length; i++) {
        text += items[i];
        if (i < items.length - 1) {
            text += ", ";
        }
    }
    return text;
}

function makeUrlSafe(text) {
    // replace characters that would break a web link
    let safeText = "";
    for (const letter of text) {
        if (letter === " ") {
            safeText += "%20";
        } else if (letter === "\n") {
            safeText += "%0A";
        } else if (letter === "&") {
            safeText += "%26";
        } else if (letter === "#") {
            safeText += "%23";
        } else if (letter === "+") {
            safeText += "%2B";
        } else if (letter === "?") {
            safeText += "%3F";
        } else {
            safeText += letter;
        }
    }
    return safeText;
}

function isTenDigits(text) {
    if (text.length !== 10) {
        return false;
    }
    const digits = "0123456789";
    for (const letter of text) {
        if (digits.indexOf(letter) === -1) {
            return false;
        }
    }
    return true;
}

function setUpBookingForm() {
    const bookButton = document.getElementById("bookButton");
    if (bookButton === null) {
        return;
    }
    const formMessage = document.getElementById("formMessage");
    const whatsappLink = document.getElementById("whatsappLink");

    bookButton.addEventListener("click", function () {
        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const eventDate = document.getElementById("eventDate").value.trim();
        const area = document.getElementById("eventArea").value.trim();
        const guests = parseInt(document.getElementById("guestCount").value);

        // which event type radio is ticked?
        let eventType = "";
        const radios = document.getElementsByClassName("event-radio");
        for (const radio of radios) {
            if (radio.checked) {
                eventType = radio.value;
            }
        }

        // which counters are ticked? (array)
        const counters = [];
        const boxes = document.getElementsByClassName("counter-box");
        for (const box of boxes) {
            if (box.checked) {
                counters.push(box.value);
            }
        }

        // collect every problem in an array
        const errors = [];
        if (name.length < 2) {
            errors.push("your name");
        }
        if (!isTenDigits(phone)) {
            errors.push("a 10-digit mobile number");
        }
        if (eventDate.length < 6) {
            errors.push("the event date");
        }
        if (eventType === "") {
            errors.push("the type of event");
        }
        if (!(guests > 0)) {
            errors.push("number of guests");
        }
        if (counters.length === 0) {
            errors.push("at least one counter");
        }

        formMessage.classList.remove("error", "success");
        whatsappLink.classList.add("hidden");

        if (errors.length > 0) {
            formMessage.classList.add("error");
            formMessage.textContent = `Please add ${listToText(errors)}.`;
            return;
        }

        let areaText = area;
        if (area === "") {
            areaText = "Not given";
        }

        const message = `Hello Gupta Panipuri Center!
I would like to book a live counter.
Name: ${name}
Phone: ${phone}
Event: ${eventType}
Date: ${eventDate}
Guests: ${guests}
Area: ${areaText}
Counters: ${listToText(counters)}`;

        whatsappLink.setAttribute("href", `https://wa.me/918369014375?text=${makeUrlSafe(message)}`);
        whatsappLink.classList.remove("hidden");
        formMessage.classList.add("success");
        formMessage.textContent = `Thank you, ${name}! Tap "Send on WhatsApp" to send your booking.`;
    });
}
