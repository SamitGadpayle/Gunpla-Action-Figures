const links = document.querySelectorAll(".scan-text");

links.forEach(link => {

    const text = link.textContent;

    link.innerHTML = [...text]
        .map(letter => `<span>${letter}</span>`)
        .join("");

    let animationTimer;

    function startScan() {

        clearTimeout(animationTimer);

        const letters = link.querySelectorAll("span");

        // Remove previous glow
        letters.forEach(letter => {
            letter.classList.remove("glow");
        });

        let index = 0;
        let repeat = 0;

        function scanLetter() {

            letters.forEach(letter => {
                letter.classList.remove("glow");
            });

            if (index < letters.length) {

                letters[index].classList.add("glow");

                index++;

                animationTimer = setTimeout(scanLetter, 100);

            } else {

                repeat++;

                if (repeat < 3) {
                    index = 0;
                    animationTimer = setTimeout(scanLetter, 200);
                }
            }
        }

        scanLetter();
    }

    // On hover / active
    link.addEventListener("mouseenter", startScan);

    // On click
    link.addEventListener("click", startScan);

});