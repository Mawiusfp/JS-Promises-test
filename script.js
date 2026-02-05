
function do_normal_req() {
    btn1.disabled = true;
    fetch('http://127.0.0.1:8000')
        .then(r => r.json())
        .then(data => console.log(data))
        .finally(() => {
            btn1.disabled = false;
        });
}

function do_slow_req() {
    btn2.disabled = true;

    fetch('http://127.0.0.1:8000/timeout')
        .then(r=>r.json())
        .then(data=>console.log(data))
        .finally(() => {
            btn2.disabled = false;
        });
}

async function do_whatever() {
    btn3.disabled = true;

    let loading_anim = document.createElement('img');
    loading_anim.setAttribute('src', 'loader.gif');
    loading_anim.setAttribute('width', '40px');
    let txtBefore = btn3.textContent;
    btn3.textContent = '';
    btn3.appendChild(loading_anim);

    console.log("hello vvorld");
    response = await fetch('http://127.0.0.1:8000/timeout');
    const data = await response.json();
    console.log(data);
    console.log("done");
    btn3.removeChild(loading_anim);
    btn3.textContent = txtBefore;

    btn3.disabled = false;

}

let btn1;
let btn2;
let btn3;
document.addEventListener('DOMContentLoaded', () => {
    btn1 = document.getElementById('btn1');
    btn2 = document.getElementById('btn2');
    btn3 = document.getElementById('btn3');

    btn1.addEventListener('click', do_normal_req);
    btn2.addEventListener('click', do_slow_req);
    btn3.addEventListener('click', do_whatever);
});
