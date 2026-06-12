const container = document.querySelector('#container');
const gridSlider = document.querySelector('#grid-slider');
const gridSizeDisplay = document.querySelector('#grid-size-display');
const gridSizeDisplay2 = document.querySelector('#grid-size-display2');
const colorSwatches = document.querySelectorAll('.color-swatch');
const modeRadios = document.querySelectorAll('input[name="draw-mode"]');

let selectedColor = '#FF0000'; // Default to red
let currentMode = 'palette'; // Default to palette mode

// Color palette selection
colorSwatches.forEach(swatch => {
    swatch.addEventListener('click', (e) => {
        // Remove active class from all swatches
        colorSwatches.forEach(s => s.classList.remove('active'));
        // Add active class to clicked swatch
        e.target.classList.add('active');
        // Update selected color
        selectedColor = e.target.dataset.color;
    });
});

// Set first color as active by default
colorSwatches[0].classList.add('active');

// Mode selection
modeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        currentMode = e.target.value;
        
        // If Clear mode is selected, clear all squares immediately
        if (currentMode === 'clear') {
            clearAllSquares();
            // Switch back to palette mode after clearing
            document.getElementById('palette-mode').checked = true;
            currentMode = 'palette';
        } else if (currentMode === 'eraser') {
            // For eraser mode, just change the mode (don't recreate grid)
            // This keeps all drawn squares and lets user erase them one by one
        } else {
            // For other modes, recreate grid
            createGrid(parseInt(gridSlider.value));
        }
    });
});

// Get color based on current mode
function getColor(hoverCount) {
    if (currentMode === 'palette') {
        return selectedColor;
    } else if (currentMode === 'random') {
        const randomR = Math.floor(Math.random() * 256);
        const randomG = Math.floor(Math.random() * 256);
        const randomB = Math.floor(Math.random() * 256);
        return `rgb(${randomR}, ${randomG}, ${randomB})`;
    } else if (currentMode === 'rainbow') {
        const hues = [0, 60, 120, 180, 240, 300]; // Red, Yellow, Green, Cyan, Blue, Magenta
        const hue = hues[hoverCount % hues.length];
        return `hsl(${hue}, 100%, 50%)`;
    } else if (currentMode === 'eraser') {
        return 'white'; // Eraser returns white
    }
}

// Clear all squares on the grid
function clearAllSquares() {
    const allSquares = document.querySelectorAll('.grid-square');
    allSquares.forEach(square => {
        square.style.backgroundColor = 'white';
        square.style.opacity = '1';
        square.dataset.interactions = '0';
    });
}

function createGrid(squaresPerSide) {
    // 1. Clear out the old sketch pad entirely
    container.innerHTML = '';

    const totalSquares = squaresPerSide * squaresPerSide;
    const squareSize = 960 / squaresPerSide;

    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div');
        square.classList.add('grid-square');

        // Size the squares dynamically to fit the 960px container
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

        // EXTRA CREDIT: Initialize a custom dataset tracker for interaction count
        square.dataset.interactions = "0";

        // 2. Set up the dynamic hover effect
        square.addEventListener('mouseover', () => {
            
            // Use color based on current mode
            let currentCount = parseInt(square.dataset.interactions);
            square.style.backgroundColor = getColor(currentCount);

            // In erase mode, reset everything
            if (currentMode === 'eraser') {
                square.dataset.interactions = "0";
                square.style.opacity = "1";
            } else if (currentCount < 10) {
                currentCount++;
                square.dataset.interactions = currentCount;
                
                // Increase opacity by 0.1 on each mouseover pass
                square.style.opacity = (currentCount * 0.1).toString();
            }
        });

        container.appendChild(square);
    }
}

// Slider event listener
gridSlider.addEventListener('input', () => {
    const newSize = parseInt(gridSlider.value);
    gridSizeDisplay.textContent = newSize;
    gridSizeDisplay2.textContent = newSize;
    createGrid(newSize);
});

// Default initial 16x16 layout
createGrid(16);