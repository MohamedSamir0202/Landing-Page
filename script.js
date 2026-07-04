let img = document.getElementById("img");
let container = document.querySelector(".container");
let form = document.getElementById("leadForm");


if (localStorage.getItem("image")) {
    img.src = localStorage.getItem("image");
}
if (localStorage.getItem("color")) {
    container.style.backgroundColor = localStorage.getItem("color");
}
function changeImage(image) {

    img.src = image;
    localStorage.setItem("image", image);
}

function changeColor(color) {
    container.style.backgroundColor = color;
    localStorage.setItem("color", color);
}

function goToForm() {
    document.getElementById("order-form").scrollIntoView({
        behavior: "smooth"
    });
}

form.addEventListener("submit", async function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();

    if(name === ""){
        alert("من فضلك ادخل الاسم");
        return;
    }

    if(email === ""){
        alert("من فضلك ادخل البريد الالكتروني");
        return;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("البريد الالكتروني غير صحيح");
        return;
    }

    let phonePattern = /^01[0-2,5][0-9]{8}$/;

    if(!phonePattern.test(phone)){
        alert("رقم الهاتف غير صحيح");
        return;
    }

    // إرسال البيانات إلى Google Sheet هنا

    const formData = new FormData();

    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);

    try {

        let response = await fetch(
            "https://script.google.com/macros/s/AKfycbw7eYNtVy3dNL5epblWXm9pf4YVzbeuePw0EMGMat2JNh_Reo4ZdkZgMXvb0MQOdgXSag/exec",
            {
                method: "POST",
                mode: "no-cors",
                body: formData
            }
        );

        alert("تم التسجيل بنجاح");

        form.reset();

    } catch (error) {

        console.log(error);
        alert("حدث خطأ أثناء الإرسال");

    }

});

//https://script.google.com/macros/s/AKfycbxhgmOr6wtRcUSR2wi0oRRTVxurLUkWuvkV1gtKBUZVSuxH125diErO1u7PP9xrZPZi/exec

// https://script.google.com/macros/s/AKfycbw7eYNtVy3dNL5epblWXm9pf4YVzbeuePw0EMGMat2JNh_Reo4ZdkZgMXvb0MQOdgXSag/exec