document.querySelectorAll('.delete-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    const confirmed = window.confirm('Are you sure you want to delete this student?');
    if (!confirmed) {
      event.preventDefault();
    }
  });
});
