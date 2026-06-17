const slider = document.getElementById("brightnessSlider");
const overlay = document.getElementById("overlay");
const fakePercent = document.getElementById("fakePercent");
const quote = document.getElementById("quote");
const status = document.getElementById("status");

const quotes = [
    "Your future depends on this slider.",
    "The brightness spirits are watching.",
    "Excellent choice. Probably.",
    "This setting has been approved by nobody.",
    "Are you sure your eyes can handle this?",
    "Brightness is a social construct.",
    "You moved the slider. Impressive.",
    "Consulting the brightness council..."
];

slider.addEventListener("input", () => {

    const value = slider.value;

    quote.textContent =
        quotes[Math.floor(Math.random() * quotes.length)];

    fakePercent.textContent =
        `Brightness: ${Math.floor(Math.random() * 2000)}%`;

    status.textContent = "Calculating cosmic brightness...";

    setTimeout(() => {

        const darkness = value / 100;

        overlay.style.opacity = darkness;

        if (value < 10) {
            status.textContent =
                "🎉 Congratulations! You found darkness!";
        }
        else if (value > 90) {
            status.textContent =
                "😎 Please wear sunglasses immediately!";
        }
        else {
            status.textContent =
                "Brightness adjustment successful-ish.";
        }

    }, 1000);
});