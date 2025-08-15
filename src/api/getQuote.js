export async function getFitnessQuote() {
  try {
    const response = await fetch("http://localhost:5000/api/fitness-quote");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    console.error("Error fetching quote:", err);
    return { quote: "Keep going, no matter what!", author: "Nadeem Mohammed" };
  }
}
