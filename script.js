function openFeatures(){
    let allElems = document.querySelectorAll(".elem");
    let fullElemPage = document.querySelectorAll(".fullElem");
    let fullElemPageBackbtn = document.querySelectorAll(".fullElem .back");

    allElems.forEach(function(elem){
    elem.addEventListener("click", function(){
        fullElemPage[elem.id].style.display = "block";
        
    })
});

    fullElemPageBackbtn.forEach(function(back){
        back.addEventListener("click", function(){
            fullElemPage[back.id].style.display = "none";
        })
    })
}
openFeatures()

let currentTask = [];

function todoList() {
   
if(localStorage.getItem("currentTask")){
   currentTask = JSON.parse(localStorage.getItem("currentTask"));
} else{
    console.log("task list is empty");
    
}

function renderTask(){
    
    let allTask = document.querySelector(".allTask");
    let sum = ''

    currentTask.forEach(function(elem, idx){
    sum += ` <div class="task">
    <h5>${elem.task} <span class=${elem.imp}>imp</span></h5>
    <button id="${idx}">Mark as Complete</button>
    </div>`
    
})

allTask.innerHTML = sum;
localStorage.setItem("currentTask", JSON.stringify(currentTask));

document.querySelectorAll(".task button").forEach(function(btn){
    btn.addEventListener("click", function(){
        currentTask.splice(btn.id,1)
        renderTask()
    })
})

}
renderTask();

let form = document.querySelector(".addTask form");
let taskInput = document.querySelector(".addTask form #task-input");
let taskDetailsInput = document.querySelector(".addTask form textarea");
let taskCheckbox = document.querySelector(".addTask form #check");

form.addEventListener("submit", function(e){
    e.preventDefault();
    
    currentTask.push(
        { task:taskInput.value,
             details:taskDetailsInput.value, 
             imp:taskCheckbox.checked
        }
    )
    renderTask()
   
    taskInput.value = "" 
    taskDetailsInput.value = ""
    taskCheckbox.checked = false
    
})
}

todoList();

function dailyPlanner(){

    let dayPlanner = document.querySelector(".day-planner")
    let dayPlanData = JSON.parse(localStorage.getItem('dayPlanData')) || {}


let hours = Array.from({length:18},(elem, idx)=>`${6+idx}:00 - ${7+idx}:00`)  
// let dayPlannerInput = document.querySelectorAll(".day-planner input")

let wholeDaySum = ''
hours.forEach(function(elem,idx){

    let savedData = dayPlanData[idx] || ''

    wholeDaySum = wholeDaySum + `<div class="day-planner-time">
    <p>${elem}</p>
    <input id="${idx}" type="text" placeholder="..." value="${savedData}">
</div>`
})


dayPlanner.innerHTML = wholeDaySum

let dayPlannerInput = document.querySelectorAll(".day-planner input");

dayPlannerInput.forEach(function(elem){
    elem.addEventListener("input", function(){
        dayPlanData[elem.id] = elem.value;
        
        localStorage.setItem("dayPlanData", JSON.stringify(dayPlanData))
        
    })
})

}

dailyPlanner()

let motivationQuote = document.querySelector(".motivation-2 h2");
let motivationAuthor = document.querySelector(".motivation-3 h2");


async function fetchQuote() {
  const quoteEl = document.getElementById("quote");
 const authorEl = document.getElementById("author");

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    // quoteEl.innerText = `"${data.quote}" — ${data.author}`;

    quoteEl.innerText = data.quote;
authorEl.innerText = `— ${data.author}`;
  } catch (error) {
    console.error(error);
    quoteEl.innerText = "Failed to fetch quote!";
  }
}


fetchQuote();

function pomodoroTimer(){
let totalSeconds = 25*60;

let timerInterval = null;

let timer = document.querySelector(".pomo-timer h1");
let startBtn = document.querySelector(".pomo-timer .start-timer");
let pauseBtn = document.querySelector(".pomo-timer .pause-timer");
let resetBtn = document.querySelector(".pomo-timer .reset-timer");
let session = document.querySelector(".pomodoro-timer-fullpage .session")
let isWorkSession = true;

function updateTimer(){
    let minutes = Math.floor(totalSeconds/60);
    let seconds = totalSeconds%60

    timer.innerHTML = `${String(minutes).padStart('2', '0')}:${String(seconds).padStart('2', '0')}`

}

function startTimer() {
    clearInterval(timerInterval)

    if(isWorkSession) {
       
       
        timerInterval = setInterval(function(){
        if(totalSeconds > 0) {
            totalSeconds--
            updateTimer()
    } else{
       
        isWorkSession = false
        clearInterval(timerInterval)
        timer.innerHTML = '05:00'
        session.innerHTML = 'Take a Break'
        session.style.backgroundColor = 'var(--blue)'
         totalSeconds = 5*60
      
    }
}, 1000)
    } else{
        
         timerInterval = setInterval(function(){
        if(totalSeconds > 0) {
            totalSeconds--
           updateTimer()
    } else{
        isWorkSession = true
        clearInterval(timerInterval)
        timer.innerHTML = '25:00'
        session.innerHTML = 'Work Session'
        session.style.backgroundColor = 'var(--green)'
        totalSeconds = 25*60
       
    }
}, 1000)
    }
}
        
function pauseTimer(){
    clearInterval(timerInterval)
}

function resetTimer(){
    clearInterval(timerInterval)
    totalSeconds = 25*60
    updateTimer()
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

}

pomodoroTimer()

function WeatherFunctionality(){
    const apiKey = "69f0d3982f5c4b8e98e162300260802";
const city = "Indore";

let header1Time = document.querySelector('.header1 h1');
let header1Date = document.querySelector('.header1 h2');

let header2Temp = document.querySelector('.header2 h2');
let header2Condition = document.querySelector('.header2 h4');
let precipitation = document.querySelector(".header2 .precipitation");
let humidity = document.querySelector(".header2 .humidity");
let wind = document.querySelector(".header2 .wind");


let data = null;

async function weatherAPICall(){
    let response = await fetch(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`)

    data = await response.json();

    header2Temp.innerHTML = `${data.current.temp_c}°C`
    header2Condition.innerHTML =`${data.current.condition.text}`
    precipitation.innerHTML = `Heat Index: ${data.current.heatindex_c} °C`;
    humidity.innerHTML = `Humidity: ${data.current.humidity} %`
    wind.innerHTML = `Wind: ${data.current.wind_kph} km/h`

}

console.log(
  header2Temp,
  header2Condition,
  precipitation,
  humidity,
  wind
);


weatherAPICall()

// let header1Date = document.querySelector(".header1 h1")
function timeDate(){
    // let header1Date = document.querySelector(".header1 h1")
    const totalDaysOfWeek = ["Sunday", 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    let date = new Date()
    let dayOfWeek = totalDaysOfWeek[date.getDay()]
    let hours = date.getHours()
    let minutes = date.getMinutes()
    let seconds = date.getSeconds()
    let dates = date.getDate()
    let month = monthNames[date.getMonth()]
    let year = date.getFullYear()

    header1Date.innerHTML = `${dates} ${month}, ${year}`

    if(hours>12){
        // header1Time.innerHTML = `${dayOfWeek}, ${hours-12}:${minutes}:${seconds} PM`
        header1Time.innerHTML = `${dayOfWeek}, ${String(hours-12).padStart('2','0')}:${String(minutes).padStart('2','0')}:${String(seconds).padStart("2", "0")} PM`
    } else {
        header1Time.innerHTML = `${dayOfWeek}, ${String(hours).padStart('2','0')}:${String(minutes).padStart('2','0')}:${String(seconds).padStart("2", "0")} AM`
    }
}

setInterval(()=>{
    timeDate()
},1000)
}

WeatherFunctionality()

let icon = document.getElementById("icon");
let rootElement = document.documentElement

let flag = 0
icon.addEventListener("click", function(){
    
    if(flag == 0){

        

    rootElement.style.setProperty("--pri","#FFF4E1");
     rootElement.style.setProperty("--sec","#0c6262");
    rootElement.style.setProperty("--tri1","#2E4540");
     rootElement.style.setProperty("--tri2","#24B1B1");
    
    flag = 1
    }

    else{
     rootElement.style.setProperty("--pri","#FDFAF6");
    rootElement.style.setProperty("--sec","#381c0a");
    rootElement.style.setProperty("--tri1","#FEBA17");
    rootElement.style.setProperty("--tri2","#7B542F");

    flag = 0
    }
    // else if(flag == 1){
    // rootElement.style.setProperty("--pri","#FFEBCC");
    // rootElement.style.setProperty("--sec","#273338");
    // rootElement.style.setProperty("--tri1","#995F2F");
    // rootElement.style.setProperty("--tri2","#618764");
    // flag = 2
    // }
    // else if(flag == 2){
    // rootElement.style.setProperty("--pri","#FFF4E1");
    // rootElement.style.setProperty("--sec","#0c6262");
    // rootElement.style.setProperty("--tri1","#2E4540");
    // rootElement.style.setProperty("--tri2","#24B1B1");
    // flag = 0
    // }
    
})

















