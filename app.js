let buttons = document.querySelectorAll(".menubar_tab")

for (let button of buttons) {
    button.addEventListener("click",() => {
        for (const b of buttons) {
            b.classList.remove("active");
          }
          button.classList.add("active");
    })
}
