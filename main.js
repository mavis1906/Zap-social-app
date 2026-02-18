function showPage(pageId) {
  const pages = document.querySelectorAll(".page");
  pages.forEach(page => page.style.display = "none");
  document.getElementById(pageId).style.display = "flex";
}

window.onload = function() {
  showPage("login");

  const savedImg = localStorage.getItem("zap_profile_pic");
  const savedName = localStorage.getItem("zap_user_name");
  const fileInput = document.getElementById("zapFileInput");
  const nameDisplay = document.getElementById("userNameDisplay");

  if (savedImg) {
    fileInput.style.backgroundImage = `url(${savedImg})`;
    fileInput.style.borderStyle = "solid";
  }

  if (savedName) {
    nameDisplay.innerText = savedName;
  }
};

function checkAllFields() {
  const inputs = document.querySelectorAll("#login input");
  for (let i = 0; i < inputs.length; i++) {
    if (inputs[i].value.trim() === "") {
      const fieldName = inputs[i].placeholder || "All fields";
      alert(fieldName + " is empty");
      return false;
    }
  }
  return true;
}

function checkPassword() {
  if (!checkAllFields()) return;

  const password = document.getElementById("pass1").value;
  const confirmPassword = document.getElementById("pass2").value;
  const firstName = document.querySelector("#login input[placeholder='first name']").value;

  if (password === "") {
    alert("password is empty, input a password");
    return;
  }

  if (password === confirmPassword) {
    localStorage.setItem("zap_user_name", firstName);
    document.getElementById("userNameDisplay").innerText = firstName;
    alert("sign up successful, welcome");
    showPage("upload");
  } else {
    alert("password incorrect");
  }
}

const imageInput = document.getElementById("imageInput");
const uploadCircle = document.querySelector(".upload-circle");
const plusSign = document.getElementById("plusSign");

function selectImage() {
  imageInput.click();
}

imageInput.addEventListener("change", function () {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const imageData = e.target.result;

      uploadCircle.style.backgroundImage = `url(${imageData})`;
      uploadCircle.style.backgroundSize = "cover";
      uploadCircle.style.backgroundPosition = "center";
      plusSign.style.display = "none";

      localStorage.setItem("zap_profile_pic", imageData);
      document.getElementById("zapFileInput").style.backgroundImage = `url(${imageData})`;
      document.getElementById("zapFileInput").style.borderStyle = "solid";

      setTimeout(() => showPage("home"), 500);
    };
    reader.readAsDataURL(file);
  }
});

const fileInput = document.getElementById("zapFileInput");

fileInput.addEventListener("change", function() {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const imageData = e.target.result;
      fileInput.style.backgroundImage = `url(${imageData})`;
      fileInput.style.borderStyle = "solid";
      localStorage.setItem("zap_profile_pic", imageData);
    };
    reader.readAsDataURL(file);
  }
});