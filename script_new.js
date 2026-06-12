// ============================================
// DOM ELEMENT SELECTION
// ============================================
// Get references to HTML elements we'll manipulate
const container = document.querySelector('#container');                    // Main grid container
const gridSlider = document.querySelector('#grid-slider');                // Slider input
const gridSizeDisplay = document.querySelector('#grid-size-display');     // Display first number (e.g., "16")
const gridSizeDisplay2 = document.querySelector('#grid-size-display2');   // Display second number (e.g., "16")
const colorSwatches = document.querySelectorAll('.color-swatch');         // All color boxes
const modeRadios = document.querySelectorAll('input[name="draw-mode"]');  // All mode radio buttons

// ============================================
// STATE VARIABLES
// ============================================
// These track the current state of the app
let selectedColor = '#FF0000'; // Currently selected color (red by default)
let currentMode = 'palette';   // Currently selected mode: 'palette', 'random', 'rainbow', or 'erase'

// ============================================
// COLOR PALETTE EVENT LISTENERS
// ============================================
// When user clicks a color swatch, select that color
colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', (e) => {
        // Remove the "active" class (border/shadow) from all colors
        colorSwatches.forEach(s => s.classList.remove('active'));
        
        // Add "active" class to the clicked color
        e.target.classList.add('active');
        
        // Store the clicked color's hex value
        selectedColor = e.target.dataset.color;
    });
});

// Set first color (red) as active by default
colorSwatches[0].classList.add('active');

// ============================================
// MODE SELECTION EVENT LISTENERS
// ============================================
// When user clicks a mode radio button, switch to that mode
modeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        // Update the current mode
        currentMode = e.target.value;
        
        // Recreate the grid with the new mode
        createGrid(parseInt(gridSlider.value));
    });
});

// ============================================
// GET COLOR FUNCTION
// ============================================
// Returns the color based on which mode is active
function getColor(hoverCount) {
    if (currentMode === 'palette') {
        // Use the selected color from the palette
        return selectedColor;
    } 
    else if (currentMode === 'random') {
        // Generate a random RGB color
        const randomR = Math.floor(Math.random() * 256);  // Random 0-255
        const randomG = Math.floor(Math.random() * 256);  // Random 0-255
        const randomB = Math.floor(Math.random() * 256);  // Random 0-255
        return `rgb(${randomR}, ${randomG}, ${randomB})`;
    } 
    else if (currentMode === 'rainbow') {
        // Cycle through 6 rainbow colors
        const hues = [0, 60, 120, 180, 240, 300]; // HSL hue angles for each color
        const hue = hues[hoverCount % hues.length]; // % cycles back to start
        return `hsl(${hue}, 100%, 50%)`;
    } 
    else if (currentMode === 'erase') {
        // Return white to "erase"
        return 'white';
    }
}

// ============================================
// CREATE GRID FUNCTION
// ============================================
// Creates the grid of squares based on size parameter
function createGrid(squaresPerSide) {
    // Clear any existing grid
    container.innerHTML = '';

    // Calculate total squares and size of each
    const totalSquares = squaresPerSide * squaresPerSide;  // e.g., 16x16 = 256 squares
    const squareSize = 960 / squaresPerSide;               // Each square's pixel width/height

    // Loop and create each square
    for (let i = 0; i < totalSquares; i++) {
        // Create a new div element
        const square = document.createElement('div');
        square.classList.add('grid-square');

        // Set the square's size (dynamic based on grid size)
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // Initialize a counter to track how many times this square has been hovered
        square.dataset.interactions = "0";

        // ============================================
        // HOVER EVENT LISTENER
        // ============================================
        // When user hovers over a square, apply the drawing effect
        square.addEventListener('mouseover', () => {
            // Get current hover count
            let currentCount = parseInt(square.dataset.interactions);
            
            // Set the square's color based on current mode
            square.style.backgroundColor = getColor(currentCount);

            // Handle erase mode vs normal modes
            if (currentMode === 'erase') {
                // Reset counter and opacity
                square.dataset.interactions = "0";
                square.style.opacity = "1";
            } 
            else if (currentCount < 10) {
                // Increment hover count
                currentCount++;
                square.dataset.interactions = currentCount;
                
                // Increase opacity by 10% each hover (0.1, 0.2, ... 1.0)
                square.style.opacity = (currentCount * 0.1).toString();
            }
        });

        // Add the square to the grid
        container.appendChild(square);
    }
}

// ============================================
// GRID SIZE SLIDER EVENT LISTENER
// ============================================
// When user moves the slider, update grid size
gridSlider.addEventListener('input', () => {
    const newSize = parseInt(gridSlider.value);  // Get slider value
    
    // Update the display text (e.g., "16x16")
    gridSizeDisplay.textContent = newSize;
    gridSizeDisplay2.textContent = newSize;
    
    // Recreate grid with new size
    createGrid(newSize);
});

// ============================================
// INITIALIZATION
// ============================================
// Create a default 16x16 grid when page loads
createGrid(16);
