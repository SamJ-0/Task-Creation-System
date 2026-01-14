const form = document.querySelector(".taskForm");
const viewTask = document.querySelector(".viewSide");
const submitBtn = document.querySelector(".submitTask");

async function sendFormData() {
  try {
    const formTitle = document.querySelector("#title").value;
    const formDescription = document.querySelector("#description").value;
    const formStatus = document.querySelector("#status").value;
    const formDueDate = document.querySelector("#dueDate").value;

    const formData = {
      title: formTitle,
      description: formDescription,
      status: formStatus,
      dueDate: formDueDate,
    };

    const result = JSON.stringify(formData);

    const response = await fetch("http://localhost:3000/tasks", {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: result,
    });

    if (!response.ok) {
      throw new Error("Can't load the resource");
    }

    const data = await response.json();
    showTask(data);
  } catch (error) {
    console.error(error);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendFormData();
});

function showTask(data) {
  const taskSuccessfulParagraph = document.createElement("p");
  taskSuccessfulParagraph.classList.add("success");
  taskSuccessfulParagraph.textContent = data.message;
  viewTask.appendChild(taskSuccessfulParagraph);

  const titleParagraph = document.createElement("p");
  titleParagraph.textContent = `Title: ${data.task.title}`;
  viewTask.appendChild(titleParagraph);

  if (data.task.description != null || data.task.description != "") {
    const descriptionParagraph = document.createElement("p");
    descriptionParagraph.textContent = `Description: ${data.task.description}`;
    viewTask.appendChild(descriptionParagraph);
  }

  const statusParagraph = document.createElement("p");
  statusParagraph.textContent = `Status: ${data.task.status}`;
  viewTask.appendChild(statusParagraph);

  const dueDateParagraph = document.createElement("p");
  dueDateParagraph.textContent = `Due date: ${data.task.dueDate}`;
  viewTask.appendChild(dueDateParagraph);

  return viewTask;
}
