const buttons = document.querySelectorAll(".menubar_tab")
const sections = document.querySelectorAll(".page")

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
const sectionsWorkout = document.querySelectorAll(".day_program")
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

        const id = "day_" + day;
        for(const s of sectionsWorkout){
            s.hidden = true;
        }
        const target = document.getElementById(id)
        target.hidden = false;
    })
}

todayDate.textContent = today.toLocaleDateString("uk-UA", {weekday: "long", day: "numeric", month: "long"})


const checkBox = document.querySelectorAll("input[type='checkbox']");

for(const check of checkBox){
    check.addEventListener("change", () => {
        console.log("checked", check.checked);
        const card = check.closest(".exercise")
        console.log(card)
        
        const checkboxes = card.querySelectorAll("input[type='checkbox']")
        let allDone = true
        for(const c of checkboxes){
            if(c.checked){
                continue;
            }

            else{
                allDone = false;
            }
        }
        console.log(allDone)
        if(allDone){
            card.classList.add("done")
        }

        else{
            card.classList.remove("done")
        }
        
        let inProgress = 0
        for(const c of checkboxes){
            if(c.checked){
                inProgress+=1
            }
            else{
                continue;
            }
        }
        if(inProgress > 0 && allDone === false){
            card.classList.add("in_progress")
        }

        else{
            card.classList.remove("in_progress")
        }

        const workoutDay = card.closest(".day_program")
        const doneCount = workoutDay.querySelectorAll(".exercise.done").length
        const allCount = workoutDay.querySelectorAll(".exercise").length
        const progressline = workoutDay.querySelector(".progressbar_lime")
        const doneCountP = workoutDay.querySelector(".progress_counter")
        progressline.style.width = (doneCount/allCount) * 100 + "%"

        doneCountP.textContent = doneCount + "/" + allCount + " вправ"

    })
}