const drawingContainer = document.querySelector('.drawing-container');
const clearButton = document.querySelector('#clear-grid');
const gridSizeButton = document.querySelector('#grid-size');

let gridWidth = 16;
let gridHeight = 16;

const redrawGrid = (gridWidth, gridHeight) => {
    const GRID_SIZE = gridWidth * gridHeight
    drawingContainer.style.width = `calc(${gridWidth}*1.5rem + 2px)`;
    drawingContainer.innerHTML = '';
    for (let i = 0; i < GRID_SIZE; i++) {
        let pixelDiv = document.createElement('div');
        pixelDiv.classList.add('drawing-pixel');
        pixelDiv.addEventListener('mouseover', () => {
            pixelDiv.classList.add('colored');
        });
        drawingContainer.appendChild(pixelDiv);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    redrawGrid(gridWidth, gridHeight)
})

clearButton.addEventListener('click', () => {
    for (pixelDiv of drawingContainer.children) {
        if(pixelDiv.classList.contains('colored')) {
            pixelDiv.classList.remove('colored');
        }
    }
})

gridSizeButton.addEventListener('click', () => {
    let gridWidth = prompt('Grid width: ');
    let gridHeight = prompt('Grid height: ');
    if (gridWidth > 100) {
        alert('Maximum grid width is 100 px!');
    }
    else if (gridHeight > 100) {
        alert('Maximum grid height is 100 px!');
    }
    else if (gridWidth < 2) {
        alert('Minimum grid width is 2 px!');
    }
    else if (gridHeight < 2) {
        alert('Minimum grid height is 2 px!');
    }
    else {
        redrawGrid(gridWidth, gridHeight);
    }
})