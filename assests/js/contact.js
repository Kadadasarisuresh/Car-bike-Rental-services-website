const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyySmXZxcnzPhF5TPt5RqWqJPfUfrCYIumZd5M1UkfcH7Upm67O9Ll-50oJeVjhgpfw/exec";

const form = document.getElementById("contactForm");

const popup = document.getElementById("popupOverlay");

const popupTitle = document.getElementById("popupTitle");

const okBtn = document.getElementById("popupOk");

const submitBtn = form.querySelector("button[type='submit']");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    submitBtn.disabled = true;

    submitBtn.innerHTML =
    '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    const data = {

        name:document.getElementById("name").value,

        email:document.getElementById("email").value,

        phone:document.getElementById("phone").value,

        vehicle:document.getElementById("vehicle").value,

        message:document.getElementById("message").value

    };

    try{

        const response = await fetch(SCRIPT_URL,{

            method:"POST",

            body:JSON.stringify(data)

        });

        const result = await response.json();

        if(result.status==="success"){

            popupTitle.innerHTML="Thank You, " + data.name + "!";

            popup.style.display="flex";

        }else{

            alert("Something went wrong.");

        }

    }

    catch(error){

        alert("Unable to connect to server.");

    }

    submitBtn.disabled = false;

    submitBtn.innerHTML='Send Message <i class="fa-solid fa-paper-plane"></i>';

});

okBtn.addEventListener("click",function(){

    popup.style.display="none";

    form.reset();

});