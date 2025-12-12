import axios from "axios";
import FormData from "form-data";

async function sendImageToPython(file) {
  const form = new FormData();
  form.append("image", file.buffer, {
    filename: file.originalname,
    contentType: file.mimetype,
  });

  try {
    const response = await axios.post(
      "http://localhost:5001/extract-pose",
      form,
      { headers: form.getHeaders() }
    );

    if (response.data.error) {
      throw new Error("Python error: " + response.data.error);
    }

    if (!response.data.keypoints) {
      throw new Error("Python did not return keypoints");
    }

    return response.data;
  } catch (err) {
    console.error("error:", err.message);
    throw err;
  }
}

export default sendImageToPython;
