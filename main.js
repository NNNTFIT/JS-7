function C1() {
  const s = document.getElementById("text1");
  setTimeout(() => { //sau 2s thì dùng display: none; cho chữ biến mất
    s.style.display = "none";
  }, 2000);
}
function C2() {
  const s = document.getElementById("text2");
  setTimeout(() => { // sau 2s dùng opacity để làm mờ chữ
    s.style.opacity = "0.5";
  }, 2000);
}

function C3() {
  document.getElementById("element").innerText = "Nội dung mới"; //đổi nd =))
}

function C4() {
  const titles = document.querySelectorAll(".title1");
  titles.forEach((title1) => { //duyệt và đổi thành màu xanh các thẻ 
    title1.style.color = "blue";
  });
}

function C5() {
  setTimeout(() => {
    document.body.style.background = "url(background.webp)";
  }, 2000);
  setTimeout(() => {
    document.body.style.background = "gray"; //sau 2,3s đổi màu của body thành xám
  }, 2300);
}

function C6() {
  setTimeout(() => {
    document.getElementById("btn-6").classList.add("btn6-active");  //sau 5s thêm class này dô để đổi màu xanh lá và tăng kích thước nút
  }, 5000);
}

function C7(){
    const inp = document.getElementById("inp-7").value; //lấy chuỗi
    const A = inp.split(",").map(item => item.trim()); //tách chuỗi ra thành mảng 
    let check = false;
    for (let i = 0; i < A.length; i++) {
        if (A[i].includes("7")) { //nếu thấy 7 trong phần tử thì 
            check = true; //cho check đúng
            break; // thoát khỏi vòng lặp để đỡ tốn thời gian
        }
    }
    //dùng toán tử 3 ngôi nếu có 7 thì ghi Boom ngược lại thì ghi hog có số 7
    document.getElementById("text-7").innerText = check ? "Boom!" : "Không có số 7 trong mảng";
}

function C8() {
    let inp = document.getElementById("inp-8").value; 
    if (inp === "") { // Nếu không nhập gì thì 
        document.getElementById("text-8").innerText = ""; //hog có gì =)
        return;
    }
    let A = inp.split(",");  // tách chuỗi thành mảng
    let result = {}; //này để đếm
    for (let i = 0; i < A.length; i++) {
        let item = A[i].trim(); // bỏ khoảng trắng
        if (result[item] === undefined) { // nếu chưa có thì gán = 1
            result[item] = 1;
        } 
        else { //ngược lại +1
            result[item]++;
        }
    }
    let output = "";
    for (let i in result) {
        output += i + " : " + result[i] + "\n"; //thêm dô số và số lần xuất hiện r xuống hàng
    }
    document.getElementById("text-8").innerText = output; //in ra kết quả
}

function C9() {
    const input = document.getElementById("inp-9").value.trim(); //lấy chuỗi
    const num = Number(input); //đổi chuỗi lại thành số
    if (isNaN(num)) { //nếu hog phải số thì in ra không hợp lệ
        document.getElementById("text-9").innerText = "số hợp lệ";
        return;
    }
    const str = input; //lấy này để duyệt từng số
    let sum = 0;
    for (let i = 0; i < str.length; i++) { //duyệt từng số
        const n = Number(str[i]); //đổi xâu kí tự sang số rồi xuống dưới thực hiện phép tính
        const s = i + 1; 
        sum += Math.pow(n, s);
    }
    if (sum === num) { //nếu thực hiện phép toán trên xog mà nó bằng với số nhập vào thì đúng
        document.getElementById("text-9").innerText = "true";
    } else { //còn hog thì sai
        document.getElementById("text-9").innerText = "false";
    }
}

function C10() {
    const text = document.getElementById("inp-10-text").value;
    const c1 = document.getElementById("inp-10-c1").value;
    const c2 = document.getElementById("inp-10-c2").value;
    if (c1.length !== 1 || c2.length !== 1) { //nếu nhập 2 ký tự thì ko hợp lệ
        document.getElementById("text-10").innerText = "Vui lòng nhập đúng 1 ký tự cho c1 và c2";
        return;
    }
    let result = "";
    for (let i = 0; i < text.length; i++) { //duyệt từng ký tự
        if (text[i] === c1) { //nếu ký tự đó = c1
            result += c2; //thì đưa ký tự c2 dô
        } else if (text[i] === c2) { //hoặc nếu ký tự đó = c2
            result += c1; //thì đưa c1 dô
        } else{ //còn không thì đưa lại ký tự gốc dô
            result += text[i];
        }
    }
    document.getElementById("text-10").innerText = result;
}

function C11() {
    const input = document.getElementById("inp-11").value.trim();
    const num = Number(input); //biến chuỗi thành số
    if (isNaN(num) || num < 0) { //nếu ko phải số dương hoặc ko phải số thì không hợp lệ
        document.getElementById("text-11").innerText = "không hợp lệ";
        return;
    }
    let check = false;
    for (let i = 0; i * (i + 1) <= num; i++) {
        if (i * (i + 1) === num) {
            check = true;
            break;
        }
    }
    if (check) {
        document.getElementById("text-11").innerText = "true";
    } else {
        document.getElementById("text-11").innerText = "false";
    }
}
function C12() {
    const input = document.getElementById("inp-12").value.trim();
    let result = "";
    let check = false;//này để đánh dấu chữ tiếp theo phải viết hoa
    for (let i = 0; i < input.length; i++) {
        const ch = input[i];
        if (ch === " " || ch === "_") { //nếu kí tự đó là khoảng trắng hay gạch
            check = true;  //thì đánh dấu lại để viết hoa chữ tiếp theo
        } else {
            if (result === "") {
                result += ch.toLowerCase(); //chữ đầu viết thường
            } else if (check) { //nếu có đánh dấu rồi
                result += ch.toUpperCase(); //thì viết hoa
                check = false; //bỏ đánh dấu
            } else {
                result += ch.toLowerCase(); //còn lại thì viết thường
            }
        }
    }
    document.getElementById("text-12").innerText = result;
}

function C13() {
    const str = document.getElementById("inp-13").value; //lấy chuỗi
    let s = ""; //này để lưu các ký tự gặp trước đó
    for (let i = 0; i < str.length; i++) { //duyệt từng phần tử
        const ch = str[i]; // lấy ký tự hiện tại
        if (s.includes(ch)) { //nếu ký tự này có trong chuỗi s rồi
            document.getElementById("text-13").innerText = ch; //thì in chữ đó ra
            return;
        } else {
            s += ch; //còn hog thì thêm ký tự vô chuỗi s
        }
    }
    document.getElementById("text-13").innerText = "-1"; //nếu hog có chữ nào lặp lại thì in ra -1 
}

function C14() {
    const inp = document.getElementById("inp-14").value.trim(); //lấy chuỗi
    if (inp === "") { //nếu hog nhập gì thì trả về rỗng
        document.getElementById("text-14").innerText = "[]";
        return;
    }
    const A = inp.split(",").map(item => item.trim()); //tách chuỗi thành mảng
    const count = {}; //này để đếm số lần xuất hiện
    const result = []; //lưu kết quả
    // đếm số lần xuất hiện
    for (let i = 0; i < A.length; i++) { //duyệt qua từng ký tự
        const s = A[i];
        if (count[s] === undefined) { //nếu chưa có thì gán 1
            count[s] = 1;
        } else {
            count[s]++; //còn hog thì +1
        }
    }
    // tạo mảng kết quả
    for (let i in count) {
        if (count[i] > 1) {
            result.push(i + "s");
        } else {
            result.push(i);
        }
    }
    document.getElementById("text-14").innerText = JSON.stringify(result);
}


function C15() {
    const inp = document.getElementById("inp-15").value; //lấy chuỗi 
    const result = {}; //này để lưu kết quả
    for (let i = 0; i < inp.length; i++) { //duyệt từng ký tự
        const ch = inp[i];
        if (result[ch] === undefined) { //nếu ký tự chưa xuất hiện
            result[ch] = [i]; //tạo mảng mới chứa vị trí đầu tiên
        } else {
            result[ch].push(i); //còn không thì thêm vị trí mới vào mảng có sẵn 
        }
    }
    document.getElementById("text-15").innerText = JSON.stringify(result);
}