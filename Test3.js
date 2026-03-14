let rows = 6;

for (let i = 1; i <= rows; i++) {
    let output = "";

    // Decide starting number (1 for odd rows, 0 for even rows)
    let num = (i % 2 === 1) ? 1 : 0;

    for (let j = 1; j <= i; j++) {
        output += num;
        num = num === 1 ? 0 : 1; // alternate between 1 and 0
    }

    console.log(output);
}
