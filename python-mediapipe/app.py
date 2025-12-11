from flask import Flask, request, jsonify
import mediapipe as mp
import cv2
import numpy as np
import tempfile


app = Flask(__name__)


mp_pose = mp.solutions.pose
pose = mp_pose.Pose(
    static_image_mode=True,
    model_complexity=1,
    enable_segmentation=False,
    min_detection_confidence=0.5
)


@app.route('/extract-pose', methods=['POST'])
def extract_pose():

    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files['image']


    temp = tempfile.NamedTemporaryFile(delete=False)
    file.save(temp.name)


    image = cv2.imread(temp.name)
    if image is None:
        return jsonify({"error": "Invalid image format"}), 400


    image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

    results = pose.process(image_rgb)

    if not results.pose_landmarks:
        return jsonify({"error": "No human pose detected"}), 400

    BODY_INDICES = [11,12,13,14,15,16,23,24,25,26,27,28]  

    visible_body_points = [
        results.pose_landmarks.landmark[i]
        for i in BODY_INDICES
        if results.pose_landmarks.landmark[i].visibility > 0.6
    ]

    if len(visible_body_points) < 4:
        return jsonify({"error": "No valid human pose detected"}), 400

   
    keypoints = []
    for lm in results.pose_landmarks.landmark:
        keypoints.append({
            "x": float(lm.x),
            "y": float(lm.y),
            "z": float(lm.z),
            "visibility": float(lm.visibility)
        })

    return jsonify({
        "count": len(keypoints),  
        "keypoints": keypoints
    })



@app.route('/', methods=['GET'])
def display():
    return jsonify({'MESSAGE': "Server is running"})


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001)


