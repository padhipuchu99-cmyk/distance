/* ==============================
   DISTANCE
============================== */

const berhampur = {
    lat: 19.3150,
    lon: 84.7941
};

const bhubaneswar = {
    lat: 20.2961,
    lon: 85.8245
};


function calculateDistance(a, b) {

    const earthRadius = 6371;

    const lat1 =
        a.lat * Math.PI / 180;

    const lat2 =
        b.lat * Math.PI / 180;

    const latDifference =
        (b.lat - a.lat) *
        Math.PI / 180;

    const lonDifference =
        (b.lon - a.lon) *
        Math.PI / 180;

    const value =
        Math.sin(latDifference / 2) ** 2 +
        Math.cos(lat1) *
        Math.cos(lat2) *
        Math.sin(lonDifference / 2) ** 2;

    const angle =
        2 *
        Math.atan2(
            Math.sqrt(value),
            Math.sqrt(1 - value)
        );

    return earthRadius * angle;
}


const distance = Math.round(
    calculateDistance(
        berhampur,
        bhubaneswar
    )
);


/* ==============================
   COUNTER
============================== */

const counter =
    document.getElementById("counter");

let current = 0;

const counterAnimation =
    setInterval(() => {

        current += 3;

        if (current >= distance) {

            current = distance;

            clearInterval(counterAnimation);
        }

        counter.textContent = current;

    }, 20);


/* ==============================
   GIRL MESSAGE
============================== */

const girlSpeech =
    document.getElementById("girlSpeech");

const girlMessages = [

    `Baby, come here already!
     <br>I miss you! 💗`,

    `Bhubaneswar is cute...
     <br>but Berhampur has me. 😌💕`,

    `153 km is too far!
     <br>Come here, baby! 🥺`,

    `Your girl is waiting...
     <br>Do you really need another reason? 👀`,

    `I have officially decided:
     <br>you need to come to Berhampur. 💗`
];


let girlIndex = 0;

document
    .querySelector(".girl-left")
    .addEventListener("click", () => {

        girlIndex++;

        if (girlIndex >= girlMessages.length) {
            girlIndex = 0;
        }

        girlSpeech.innerHTML =
            girlMessages[girlIndex];

    });


/* ==============================
   BOY MESSAGE
============================== */

const boySpeech =
    document.getElementById("boySpeech");

const boyMessages = [

    `I'm coming, baby!
     <br>Just wait for me! ✈️`,

    `Okay okay...
     <br>I'm on my way. 😭❤️`,

    `153 km?
     <br>Easy. I'll cross it for you. ✈️`,

    `Save a hug for me.
     <br>I'm coming soon. 💗`
];


let boyIndex = 0;

document
    .querySelector(".boy-right")
    .addEventListener("click", () => {

        boyIndex++;

        if (boyIndex >= boyMessages.length) {
            boyIndex = 0;
        }

        boySpeech.innerHTML =
            boyMessages[boyIndex];

    });


/* ==============================
   COME HERE BUTTON
============================== */

const comeHereButton =
    document.getElementById("comeHereButton");

comeHereButton.addEventListener(
    "click",
    () => {

        document
            .getElementById("distance")
            .scrollIntoView({
                behavior: "smooth"
            });

    }
);


/* ==============================
   LOCATION POPUPS
============================== */

const popupBackground =
    document.getElementById(
        "popupBackground"
    );

const closePopup =
    document.getElementById("closePopup");

const popupTitle =
    document.getElementById("popupTitle");

const popupText =
    document.getElementById("popupText");

const popupLabel =
    document.getElementById("popupLabel");


document
    .getElementById("berhampur")
    .addEventListener("click", () => {

        popupLabel.textContent =
            "YOUR SIDE";

        popupTitle.textContent =
            "Berhampur ♡";

        popupText.textContent =
            "This is where your girl is waiting for you. And yes... she would really like you to come here. 💗";

        popupBackground.classList.add(
            "active"
        );

    });


document
    .getElementById("bhubaneswar")
    .addEventListener("click", () => {

        popupLabel.textContent =
            "HIS SIDE";

        popupTitle.textContent =
            "Bhubaneswar ♡";

        popupText.textContent =
            "This is where your boyfriend is right now. But hopefully not for too long... Berhampur is waiting. 👀💗";

        popupBackground.classList.add(
            "active"
        );

    });


closePopup.addEventListener(
    "click",
    () => {

        popupBackground.classList.remove(
            "active"
        );

    }
);


popupBackground.addEventListener(
    "click",
    (event) => {

        if (
            event.target ===
            popupBackground
        ) {

            popupBackground.classList.remove(
                "active"
            );

        }

    }
);


/* ==============================
   DISTANCE MESSAGE
============================== */

document
    .getElementById("distanceMessage")
    .addEventListener("click", () => {

        alert(
            "153 km between two cities... but only one person I want here. 💗"
        );

    });


/* ==============================
   MESSAGE CARDS
============================== */

function changeMessage(button) {

    const card =
        button.parentElement;

    const message =
        card.querySelector("p");

    const messages = [

        "Okay, seriously. Come here. 🥺💗",

        "I promise I will be very happy to see you. ❤️",

        "Your next destination should definitely be Berhampur. ✈️",

        "Consider this your official invitation. 💌",

        "I miss you. That's the whole message. 🥺",

        "Come here and let me annoy you in person. 😂💕"

    ];

    const randomMessage =
        messages[
            Math.floor(
                Math.random() *
                messages.length
            )
        ];

    message.textContent =
        `"${randomMessage}"`;

}


/* ==============================
   SECRET BUTTON
============================== */

const secretButton =
    document.getElementById(
        "secretButton"
    );

const secret =
    document.getElementById(
        "secret"
    );


secretButton.addEventListener(
    "click",
    () => {

        secret.classList.toggle(
            "show"
        );

        if (
            secret.classList.contains(
                "show"
            )
        ) {

            secretButton.textContent =
                "Okay... you found it 💗";

        } else {

            secretButton.textContent =
                "Psst... click me 👀";

        }

    }
);


/* ==============================
   CLICK HEART EFFECT
============================== */

document.addEventListener(
    "click",
    (event) => {

        const heart =
            document.createElement(
                "span"
            );

        heart.textContent = "♥";

        heart.style.position =
            "fixed";

        heart.style.left =
            event.clientX + "px";

        heart.style.top =
            event.clientY + "px";

        heart.style.color =
            "#e83d80";

        heart.style.fontSize =
            "18px";

        heart.style.pointerEvents =
            "none";

        heart.style.zIndex =
            "9999";

        heart.style.transition =
            "1s ease";

        document.body.appendChild(
            heart
        );

        setTimeout(() => {

            heart.style.transform =
                "translateY(-60px) scale(1.5)";

            heart.style.opacity =
                "0";

        }, 20);

        setTimeout(() => {

            heart.remove();

        }, 1000);

    }
);