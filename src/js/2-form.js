const formData = { email: "", message: "" };
const form = document.querySelector('.feedback-form');
const localStorageKey = "feedback-form-state";

const loadFromLS = () => {
  const savedData = localStorage.getItem(localStorageKey);
  
  if (savedData) {
    try {
      const parsedData = JSON.parse(savedData);
      
      formData.email = parsedData.email || "";
      formData.message = parsedData.message || "";
      
      form.elements.email.value = formData.email;
      form.elements.message.value = formData.message;
    } catch (error) {
      console.error("Помилка читання з Local Storage");
    }
  }
};

loadFromLS();

form.addEventListener('input', (event) => {
  const key = event.target.name;
  
  formData[key] = event.target.value.trim();
  
  localStorage.setItem(localStorageKey, JSON.stringify(formData));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!formData.email || !formData.message) {
    alert('Fill please all fields');
    return; 
  }

  console.log(formData);

  localStorage.removeItem(localStorageKey);
  
  formData.email = "";
  formData.message = "";
  
  form.reset();
});