const uploadBox = document.querySelector(".upload-box");
const fileInput = document.querySelector("#fileInput");
const previewImg = uploadBox.querySelector("img");
const removeBtn = document.querySelector(".removebkg-btn");
const downloadBtn = document.querySelector(".download-btn");
const resultImg = document.querySelector("#resultImg");
let FILE;
let imageURL;
function loadFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    FILE = file;
    previewImg.src = URL.createObjectURL(file);
    uploadBox.classList.add("active");
}
uploadBox.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", loadFile);
function submitHandler() {
    const formData = new FormData();
    formData.append("image_file", FILE);
   const apiKey = "";
    fetch("https://api.remove.bg/v1.0/removebg", {
        method: "POST",
        headers: { "X-Api-Key": apiKey },
        body: formData
    })
    .then(res => res.blob())
    .then(blob => {
        const url = URL.createObjectURL(blob);
        imageURL = url;

        // Show result in output box
        resultImg.src = url;
    })
    .catch(err => console.error(err));
}
function downloadFile() {
    if (!imageURL) {
        alert("No image to download!");
        return;
    }
    const a = document.createElement("a");
    a.href = imageURL;
    a.download = "no-bg.png";
    a.click();
}
removeBtn.addEventListener("click", submitHandler);
downloadBtn.addEventListener("click", downloadFile);