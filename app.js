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
const todayDate = document.getElementById("workout_date")
const today = new Date()
const days = {
    A: "Верх (Груди, Спина, Руки, плечі)",
    B: "Низ (Ноги, Сідниці, Прес)",
    C: "Верх (Груди, Спина, Руки, плечі)",
    D: "Низ (Ноги, Сідниці, Прес)",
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

todayDate.textContent = today.toLocaleDateString("uk-UA", {weekday: "long", day: "numeric", month: "long"})