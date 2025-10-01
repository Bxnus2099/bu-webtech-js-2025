// รับ input จากผู้ใช้
let userInput = prompt("Input integer number");

// แปลง input เป็นจำนวนเต็ม
let number = parseInt(userInput);

// ตรวจสอบว่าเป็นจำนวนเต็มจริงหรือไม่
if (isNaN(number)) {
    alert("Please input a valid integer number");
} else {
    // ตรวจสอบกรณีเป็นศูนย์
    if (number === 0) {
        alert("zero integer number");
    }
    // ตรวจสอบกรณีเลขคู่
    else if (number % 2 === 0) {
        alert("even integer number");
    }
    // กรณีเลขคี่
    else {
        alert("odd integer number");
    }
}
