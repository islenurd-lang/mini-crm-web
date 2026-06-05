const form = document.getElementById("contactForm");
const contactsContainer = document.getElementById("contacts");
const message = document.getElementById("message");
const refreshButton = document.getElementById("refreshButton");

function showMessage(text, type = "info") {
  message.textContent = text;
  message.className = type;

  setTimeout(() => {
    message.textContent = "";
    message.className = "";
  }, 3000);
}

async function loadContacts() {
  try {
    const response = await fetch("/api/contacts");
    const result = await response.json();

    contactsContainer.innerHTML = "";

    if (!result.data.length) {
      contactsContainer.innerHTML = "<p>No hay contactos todavía.</p>";
      return;
    }

    result.data.forEach((contact) => {
      const item = document.createElement("article");
      item.className = "card";

      item.innerHTML = `
        <div>
          <h3>${contact.name}</h3>
          <p><strong>Email:</strong> ${contact.email || "-"}</p>
          <p><strong>Teléfono:</strong> ${contact.phone || "-"}</p>
          <p><strong>Empresa:</strong> ${contact.company || "-"}</p>
          <p><strong>Notas:</strong> ${contact.notes || "-"}</p>
        </div>

        <button class="delete-button" data-id="${contact.id}">
          Eliminar
        </button>
      `;

      item.querySelector(".delete-button").addEventListener("click", async () => {
        await deleteContact(contact.id);
      });

      contactsContainer.appendChild(item);
    });
  } catch (error) {
    showMessage("Error cargando contactos", "error");
  }
}

async function deleteContact(id) {
  try {
    const response = await fetch(`/api/contacts/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      showMessage("No se pudo eliminar el contacto", "error");
      return;
    }

    showMessage("Contacto eliminado", "success");
    loadContacts();
  } catch (error) {
    showMessage("Error eliminando contacto", "error");
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  const payload = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    company: formData.get("company"),
    notes: formData.get("notes")
  };

  try {
    const response = await fetch("/api/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
      showMessage(result.error || "Error guardando contacto", "error");
      return;
    }

    form.reset();
    showMessage("Contacto guardado", "success");
    loadContacts();
  } catch (error) {
    showMessage("Error guardando contacto", "error");
  }
});

refreshButton.addEventListener("click", loadContacts);

loadContacts();
