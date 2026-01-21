function enterGreeting() {
    const intro = document.querySelector('.intro');
    const container = document.querySelector('.container');
    
    // Hide the intro button
    intro.style.display = 'none';
    
    // Show the container with animation
    container.classList.remove('hidden');
    container.style.opacity = '1';
    container.style.pointerEvents = 'auto';
}