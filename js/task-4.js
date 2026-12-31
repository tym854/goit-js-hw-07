const form = document.querySelector(".login-form");

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const hasEmptyField = [...formData.values()].some(value => value.trim() === "");

  if (hasEmptyField) {
    alert("All form fields must be filled in");
    return;
  }

  const formValues = Object.fromEntries(
    [...formData.entries()].map(([name, value]) => [name, value.trim()])
  );

  console.log(formValues);
  event.currentTarget.reset();
}
