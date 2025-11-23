let grid = document.querySelector(".container");

for (let i = 0; i < 16; i++) {
    console.log("row");
    const row = document.createElement("div");
    row.className = "row";
    for (let j = 0; j < 16; j++) {
        const div = document.createElement("div");
        div.className = "square";
        row.appendChild(div);
    }
    grid.appendChild(row);
}

const squares = document.querySelectorAll(".square");

squares.forEach(square => {

    square.addEventListener("mouseover", () => {
        square.style.backgroundColor = "aqua";
    });

});

const button = document.querySelector(".custom");

button.addEventListener("click", () => {
    let width = prompt("How wide do you want it?");
    if (width > 100 || width < 1) {
        alert("invalid width!");
    };
    let height = prompt("How tall do you want it?");
        if (height > 100 || height < 1) {
        alert("invalid height!");
    };

    grid.innerHTML = "";

    for (let i = 0; i < width; i++) {
    console.log("row");
    const row = document.createElement("div");
    row.className = "row";
    for (let j = 0; j < height; j++) {
        const div = document.createElement("div");
        div.className = "square";
        row.appendChild(div);
    }
    grid.appendChild(row);
    }

    const sq = document.querySelectorAll(".square");

    sq.forEach(squ => {

        squ.addEventListener("mouseover", () => {
            squ.style.backgroundColor = "aqua";
        });

    });

});