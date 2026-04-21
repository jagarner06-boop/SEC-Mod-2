const button = document.querySelector("button");
const errorElement = document.querySelector("error");

const nameElement = document.getElementById("name")
const emailElement = document.getElementById("email")
const msgElement = document.getElementById("msg")


function errorMsg(msg){
  errorElement.querySelector("p").textContent = msg;
  const anim = errorElement.animate(
    [
      { top: 'calc(0px - 70px)', offset: 0},
      { top: '16px', offset: 0.1},
      { top: '16px', offset: 0.9},
      { top: 'calc(0px - 70px)', offset: 1},
    ],
    { duration: 3000}
  );
};

button.addEventListener("click", e => {
  e.preventDefault(); // stops page reload Dont need
  error = null;
  if(nameElement.value===""){
    error = "Error: Invalid Name!";
  }else if(emailElement.value===""||!(emailElement.value.includes("@")&&emailElement.value.includes("."))){
    error = "Error: Invalid Email!";
  }else if(msgElement.value===""){
    error = "Error: Please Enter a Message!";
  }
  if(error){
    errorMsg(error);
  }else{
    errorMsg("Successfully Submitted!");
    nameElement.value = "";
    emailElement.value = "";
    msgElement.value = "";
  }
});
