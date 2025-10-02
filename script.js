let hours = 0, 
    minutes = 0, 
    seconds = 0, 
    milliseconds = 0, 
    timer = null, 
    IsRunning = false;

const display = document.getElementById("timer-display");
const laps = document.getElementById("laps");

function UpdateTimerDisplay() {
    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;
    let ms = milliseconds < 10 ? "0" + milliseconds : milliseconds;
    display.textContent = `${h}:${m}:${s}:${ms}`;
    return display.textContent;
}

function startTimer() {
    if (!IsRunning) {
        IsRunning = true;
        timer = setInterval(function() {
            milliseconds++;
            
            if (milliseconds >= 100) {   
                milliseconds = 0;
                seconds++;
            }

            if (seconds >= 60) {
                seconds = 0;
                minutes++;
            }

            if (minutes >= 60) {
                minutes = 0;
                hours++;
            }

            UpdateTimerDisplay();
        }, 10); 
    }
}

// stop
function stopTimer() {
    clearInterval(timer);
    IsRunning = false;
}

function resetTimer() {
    clearInterval(timer);
    IsRunning= false;
    hours = 0, minutes = 0,seconds =0, milliseconds=0;
    UpdateTimerDisplay()
    laps.innerHTML = `` ``;
}

//lap

function lapTimer ()
{
    if (IsRunning) {
        const lapTime =UpdateTimerDisplay ();
        const li = document.createElement ('li');
        li.textContent = `Lap ${laps.childElementCount + 1}: ${lapTime}`;
        laps.appendChild (li);
    }
}

// Theme
function toggleTheme ()
{
    document.body.classList.toggle(`light`);

    if (document.body.classList.contains('light')) {
        localStorage.setItem('theme', 'light');
    } else {
        localStorage.setItem('theme', 'dark');
    }
    window.onload = function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light');
    }
}
}

document.addEventListener('keydown', function(event) {
    switch (event.code) {
        case 'Space':   // Spacebar
            event.preventDefault(); 
            startTimer();
            break;
        case 'Backspace':  // Backspace
            event.preventDefault(); 
            stopTimer();
            break;
        case 'KeyR':   // R key
            event.preventDefault(); 
            resetTimer();
            break;
        case 'KeyL':   
            event.preventDefault(); 
            addLap(); 
            break;
    }
});

document.getElementById('start').addEventListener('click', startTimer);
document.getElementById('stop').addEventListener('click', stopTimer);
document.getElementById('reset').addEventListener('click', resetTimer);
document.getElementById('laps').addEventListener('click', lapTimer);
document.getElementById('theme').addEventListener('click',toggleTheme );