document.addEventListener("DOMContentLoaded", () => {
    console.log("Portfoliyomiz va Git mashqlarimiz muvaffaqiyatli ishga tushdi!");

    const headerTitle = document.querySelector("header h1");
    if (headerTitle) {
        headerTitle.addEventListener("click", () => {
            alert("Xush kelibsiz!");
        });
    }
});