
"use strict";

// Highlight the current weekday
function highlightCurrentDay() {
    const today = new Date();
    const currentDay = today.getDay();

    // Only continue if today is Monday through Friday
    if (currentDay >= 1 && currentDay <= 5) {
        const table = document.querySelector("table");
        const headerCell = table.querySelectorAll("thead th")[currentDay];
        const rows = table.querySelectorAll("tbody tr");
        const occupiedColumns = [];

        for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
            const row = rows[rowIndex];
            const cells = row.cells;
            let columnIndex = 0;

            for (let cellIndex = 0; cellIndex < cells.length; cellIndex++) {
                const cell = cells[cellIndex];
                const rowSpan = cell.rowSpan;

                while (occupiedColumns[columnIndex] > rowIndex) {
                    columnIndex++;
                }

                if (columnIndex === currentDay) {
                    cell.classList.add("current-day");
                }

                if (rowSpan > 1) {
                    occupiedColumns[columnIndex] = rowIndex + rowSpan;
                }

                columnIndex++;
            }
        }

        headerCell.classList.add("current-day");
    }
}

// Call the function to highlight the current day when the page loads
highlightCurrentDay();
