import os
from PIL import Image
import sys

image_path = r"C:\Users\rains\.gemini\antigravity\brain\1f26c839-e71f-4ffe-a4c3-ceb33753df21\mbti_grid_1775213073731.png"
output_dir = r"c:\Users\rains\Dev_AG_prac\Dev_MBTI\images"

mbti_types = [
    "ENFP", "INFP", "ENFJ", "INFJ",
    "ESTJ", "ISTJ", "ESFJ", "ISFJ",
    "ENTP", "INTP", "ENTJ", "INTJ",
    "ESTP", "ISTP", "ESFP", "ISFP"
]

os.makedirs(output_dir, exist_ok=True)

try:
    img = Image.open(image_path)
    width, height = img.size
    
    cell_w = width // 4
    cell_h = height // 4
    
    idx = 0
    for row in range(4):
        for col in range(4):
            left = col * cell_w
            top = row * cell_h
            right = left + cell_w
            bottom = top + cell_h
            
            cropped = img.crop((left, top, right, bottom))
            out_path = os.path.join(output_dir, f"{mbti_types[idx]}.png")
            cropped.save(out_path)
            idx += 1
    print("Successfully split the image.")
except Exception as e:
    print("Error:", e)
    sys.exit(1)
