const buttons = document.querySelectorAll(".menubar_tab")
const sections = document.querySelectorAll("section")

for (const button of buttons) {
    button.addEventListener("click",() => {
        for (const b of buttons) {
            b.classList.remove("active");
        }
        button.classList.add("active");
          
        for (const s of sections) {
            s.hidden = true;
        }

        const target = document.getElementById(button.dataset.target)
        target.hidden = false;
    })
}






