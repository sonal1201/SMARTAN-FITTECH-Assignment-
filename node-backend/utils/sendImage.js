import axios from "axios";
import FormData from "form-data";

async function sendImageToPython(file) {
  const form = new FormData();
  form.append("image", file.buffer, {
    filename: file.originalname,
    contentType: file.mimetype,
  });

  const response = await axios.post(
    "http://localhost:5001/extract-pose",
    form,
    { headers: form.getHeaders() }
  );

  return response.data;
}

export default sendImageToPython;
