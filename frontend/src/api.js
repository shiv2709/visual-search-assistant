const BASE_URL = "http://localhost:8000";

export async function searchSimilarProducts(imageFile) {
  const formData = new FormData();
  formData.append("file", imageFile);

  const response = await fetch(`${BASE_URL}/api/search`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Search failed. Please try again.");
  }

  return response.json();
}

export function getImageUrl(imagePath) {
  return `${BASE_URL}${imagePath}`;
}