function dates() {
    var targetDate = new Date("Oct 7 2025 00:00:00");
    var currentDate = new Date();
    
    // Calculate total seconds difference
    let totalSeconds = Math.floor(Math.abs(targetDate - currentDate) / 1000);
    
    // Calculate days
    var days = Math.floor(totalSeconds / (24 * 3600));
    
    // Calculate hours
    var remainingSeconds = totalSeconds % (24 * 3600);
    var hours = Math.floor(remainingSeconds / 3600);
    
    // Calculate minutes
    remainingSeconds %= 3600;
    var minutes = Math.floor(remainingSeconds / 60);
    
    // Calculate seconds
    var seconds = Math.floor(remainingSeconds % 60);
    
    // Update the DOM elements
    document.getElementById('days').innerHTML = days;
    document.getElementById('hours').innerHTML = hours;
    document.getElementById('minutes').innerHTML = minutes;
    document.getElementById('seconds').innerHTML = seconds;
}

// Call the function immediately and then every second
dates();
setInterval(dates, 1000);

setInterval(dates, 1000);

function cardSelected(selectedCard) {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        if (card === selectedCard) {
            card.classList.remove('fade-out');
            card.classList.add('show');
        } else {
            card.classList.add('fade-out'); 
            card.classList.remove('show');
        }
    });
}

