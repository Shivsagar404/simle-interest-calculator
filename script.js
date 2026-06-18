function calculateSI() {

    let p = parseFloat(document.getElementById("principal").value);
    let r = parseFloat(document.getElementById("rate").value);
    let t = parseFloat(document.getElementById("time").value);

    let si = (p * r * t) / 100;

    document.getElementById("result").innerHTML =
    "Simple Interest = " + si;
}

function resetFields() {
    document.getElementById("principal").value = "";
    document.getElementById("rate").value = "";
    document.getElementById("time").value = "";
}

function clearResult() {
    document.getElementById("result").innerHTML = "";
}
