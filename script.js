const imageInput = document.getElementById("imageInput");

imageInput.addEventListener("change", function() {

    const file = this.files[0];

    if (file) {
        document.getElementById("preview").src =
            URL.createObjectURL(file);
    }

});

function detectDisease() {

    if (!imageInput.files.length) {
        alert("Please upload a plant leaf image!");
        return;
    }

    document.getElementById("result").innerText =
        "Image uploaded successfully! AI model connection is the next step.";

}
