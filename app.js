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
        window.scrollTo(0, 0);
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

const endWorkoutBtns = document.querySelectorAll(".end_workout");
for(const btn of endWorkoutBtns){
    btn.addEventListener("click", () =>{
        const findWorkout = btn.closest(".day_program");
        const cards = findWorkout.querySelectorAll(".exercise")
        const checkboxes = findWorkout.querySelectorAll("input[type='checkbox']")
        const inputs = findWorkout.querySelectorAll("input[type='number']")
        const exerciseCount = cards.length
        const exerciseCounter = findWorkout.querySelector(".progress_counter")
        const progressbar = findWorkout.querySelector(".progressbar_lime")
        const workoutResults = []
        
        for(const c of cards){
            if(c.classList.contains("done") || c.classList.contains("in_progress")){
                const exerciseName = c.querySelector(".exercise_name")
                const sets = []
                const cardRows = c.querySelectorAll(".set_row")
                for(const row of cardRows){
                    const checkbox = row.querySelector("[type='checkbox']")
                    if(checkbox.checked){
                        const rowWeight = row.querySelector(".weight")
                        const rowRep = row.querySelector(".rep")
                        sets.push({ weight: Number(rowWeight.value), reps: Number(rowRep.value) });
                        
                    }
                }
                workoutResults.push({ name: exerciseName.textContent, sets: sets });
            }
            
            c.classList.remove("done")
            c.classList.remove("in_progress")
            
        }

        let message = "Тренування: "
        const today = new Date().toLocaleDateString("uk-UA");
        let day = findWorkout.id
        day = day.replace("day_", "")
        message += today + ", День " + day + "\n\n";

        for(const exercise of workoutResults){
            message += exercise.name + ":" + "\n"

            for(const set of exercise.sets){
                message += set.weight + "кг x " + set.reps + "\n"
            }
            message += "\n"
        }
        console.log(message)
        
        if(workoutResults.length > 0){
            const encodedMessage = encodeURIComponent(message);
            window.open(`https://t.me/share/url?url=${encodedMessage}`);
        }

        for(const c of checkboxes){
            c.checked = false;
        }

        for(const i of inputs){
            i.value = "";
        }

        exerciseCounter.textContent = "0/" + exerciseCount + " вправ"

        progressbar.style.width = "0%"
    })
}

const programCardBtns = document.querySelectorAll(".start_workout_btn")

for(const btn of programCardBtns){
    btn.addEventListener("click", () => {
        const day = btn.dataset.day
        console.log(day)
        const menuBtns = document.querySelector(".menubar_tab[data-target='workout']")
        const programBtns = document.querySelector(`.workout_button[data-day="${day}"]`)
        console.log(menuBtns, programBtns)
        menuBtns.click()
        programBtns.click()
    })
}