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

const workout_header_buttons = document.querySelectorAll(".workout_button")
const dayTitle = document.getElementById("day-title")
const muscleGroup = document.getElementById("muscle-group")
const days = {
    A: "Груди/Спина",
    B: "Ноги/Плечі",
    C: "Руки/Кор",
};

for (const button of workout_header_buttons) {
    button.addEventListener("click",() => {
        for (const b of workout_header_buttons) {
            b.classList.remove("active");
        }
        button.classList.add("active");
        
        const day = button.dataset.day;
        dayTitle.textContent = "День " + day
        muscleGroup.textContent = days[day]
    })
}










