
function add(a, b) {
    return a + b;
}

test("Add two numbers correctly", () => {
    expect(add(10, 20)).toBe(30);
});
