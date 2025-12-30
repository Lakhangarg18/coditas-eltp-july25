
const createSpiralMatrix = (num) => {
    const matrix = [];
    let row = 0, col = 0, direction = "RIGHT";
    for (let count = 1; count <= num ** 2; count++) {
        matrix[row] = matrix[row] || [];
        matrix[row][col] = count;

        if (direction === "RIGHT") {
            if (col === num - 1 || matrix[row][col + 1]) {
                direction = "DOWN";
                row += 1;
                continue;
            }

            col += 1;
        }

        if (direction === "DOWN") {
            if (row === num - 1 || (matrix[row + 1] && matrix[row + 1][col])) {
                direction = "LEFT";
                col -= 1;
                continue;
            }

            row += 1;
        }

        if (direction === "LEFT") {
            if (col === 0 || matrix[row][col - 1]) {
                direction = "UP";
                row -= 1;
                continue;
            }

            col -= 1;
        }

        if (direction === "UP") {
            if (row === 0 || (matrix[row - 1] && matrix[row - 1][col])) {
                direction = "RIGHT";
                col += 1;
                continue;
            }

            row -= 1;
        }
    }

    return matrix;
}