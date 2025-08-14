const form = document.getElementById("form");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const newForm = e.target;

  const formData = {
    name: newForm.name.value,
    email: newForm.email.value,
    message: newForm.message.value,
  };

  const status = document.getElementById("status");
  status.textContent = "Sending";
  status.className = "mt-2 text-center text-sm text-gray-500";

  try {
    const res = await fetch("http://localhost:3000/form", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (res.ok) {
      status.textContent = "✅ Message sent successfully!";
      status.className = "mt-2 text-center text-sm text-green-600";
      form.reset();
    } else {
      status.textContent = "❌ Failed to send message.";
      status.className = "mt-2 text-center text-sm text-red-600";
    }
  } catch (error) {
    console.log(error);
  }
});
