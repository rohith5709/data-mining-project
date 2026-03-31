const questions = [
  "Sleep Quality",
  "Academic Pressure",
  "Bullying Level",
  "Social Support",
  "Study Load",
  "Mental Health",
  "Future Concerns",
  "Noise Level",
  "Living Conditions",
  "Self Esteem"
];

const form = document.getElementById("form");

questions.forEach(q => {
  let input = document.createElement("input");
  input.type = "number";
  input.min = 1;
  input.max = 10;
  input.placeholder = q + " (1-10)";
  form.appendChild(input);
});

document.getElementById("predict").onclick = async () => {
  let inputs = Array.from(document.querySelectorAll("input"))
    .map(i => Number(i.value));

  let res = await fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({inputs})
  });

  let data = await res.json();

  document.getElementById("result").innerHTML = `
    <h3>Stress Score: ${data.score}/10</h3>
    <ul>${data.suggestions.map(s => `<li>${s}</li>`).join("")}</ul>
  `;
};
