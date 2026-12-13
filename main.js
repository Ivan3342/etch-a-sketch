const drawingContainer = document.querySelector('.drawing-container');

const GRID_SIZE = 16*16;

document.addEventListener('DOMContentLoaded', () => {
    drawingContainer.innerHTML = '';
    let drawingCount = 0;
    for (let i = 0; i < GRID_SIZE; i++) {
        let pixelDiv = document.createElement('div');
        pixelDiv.classList.add('drawing-pixel');
        drawingContainer.appendChild(pixelDiv);
        drawingCount++;
    }
})