const drawingContainer = document.querySelector('.drawing-container');
const clearButton = document.querySelector('#clear-grid');

const WIDTH = 16
const HEIGHT = 16
const GRID_SIZE = WIDTH*HEIGHT;

document.addEventListener('DOMContentLoaded', () => {
    drawingContainer.innerHTML = '';
    for (let i = 0; i < GRID_SIZE; i++) {
        let pixelDiv = document.createElement('div');
        pixelDiv.classList.add('drawing-pixel');
        pixelDiv.addEventListener('mouseover', () => {
            pixelDiv.classList.add('colored');
        });
        drawingContainer.appendChild(pixelDiv);
    }
})

clearButton.addEventListener('click', () => {
    for (pixelDiv of drawingContainer.children) {
        if(pixelDiv.classList.contains('colored')) {
            pixelDiv.classList.remove('colored');
        }
    }
})