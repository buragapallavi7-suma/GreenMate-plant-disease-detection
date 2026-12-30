import { pipeline } from
"https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2";

const input = document.getElementById("leafInput");
const button = document.getElementById("detectBtn");
const result = document.getElementById("result");
const preview = document.getElementById("preview");

let classifier = null;

// Plant disease solutions
function getSolution(disease) {

    const name = disease.toLowerCase();

    if (name.includes("healthy")) {
        return "Your plant appears healthy. Continue proper watering and regular monitoring.";
    }

    if (name.includes("late_blight")) {
        return "Remove affected leaves, improve air circulation and consult a plant expert.";
    }

    if (name.includes("early_blight")) {
        return "Remove infected leaves, avoid overhead watering and maintain good air circulation.";
    }

    if (name.includes("bacterial_spot")) {
        return "Avoid wetting the leaves and remove affected plant material.";
    }

    if (name.includes("powdery_mildew")) {
        return "Improve ventilation and remove heavily affected leaves.";
    }

    if (name.includes("rust")) {
        return "Remove affected leaves and avoid excess moisture.";
    }

    if (name.includes("leaf_mold")) {
        return "Reduce excess humidity and improve air circulation.";
    }

    if (name.includes("mosaic_virus")) {
        return "Isolate the affected plant and sanitize gardening tools.";
    }

    if (name.includes("yellow_leaf_curl_virus")) {
        return "Isolate the affected plant and consult a plant expert.";
    }

    if (name.includes("spider_mites")) {
        return "Inspect other leaves and consult a gardening expert.";
    }

    return "Remove affected plant material, monitor the plant and consult a plant disease expert.";
}


// Load AI model
async function loadModel() {

    if (classifier) return classifier;

    result.textContent = "Loading AI model...";

    try {

        classifier = await pipeline(
            "image-classification",
            "onnx-community/mobilenet_v2_1.0_224-plant-disease-identification-ONNX",
            {
                dtype: "fp32"
            }
        );

        result.textContent = "AI model ready!";

        return classifier;

    } catch (error) {

        result.textContent =
            "Model loading failed: " + error.message;

        console.error(error);

        return null;
    }
}


// Image preview
input.addEventListener("change", () => {

    const file = input.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {

        preview.src = reader.result;

        preview.style.display = "block";

    };

    reader.readAsDataURL(file);

});


// Detect disease
button.addEventListener("click", async () => {

    const file = input.files[0];

    if (!file) {

        result.textContent =
            "Please upload a plant leaf image.";

        return;

    }

    button.disabled = true;

    const model = await loadModel();

    if (!model) {

        button.disabled = false;

        return;

    }

    result.textContent = "Analyzing plant disease...";

    const imageURL = URL.createObjectURL(file);

    try {

        const predictions = await model(imageURL);

        const best = predictions[0];

        const disease = best.label;

        const formattedName = disease
            .replace(/___/g, " - ")
            .replace(/_/g, " ");

        const confidence =
            (best.score * 100).toFixed(2);

        const solution = getSolution(disease);

        result.textContent =
            "🌿 Disease: " + formattedName +
            "\n\nConfidence: " + confidence + "%" +
            "\n\n💡 Suggested Solution:\n" + solution +
            "\n\nNote: This is an AI estimate, not a confirmed diagnosis.";

    } catch (error) {

        result.textContent =
            "Detection failed: " + error.message;

        console.error(error);

    } finally {

        URL.revokeObjectURL(imageURL);

        button.disabled = false;

    }

});


// Start loading automatically
loadModel();