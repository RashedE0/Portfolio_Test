const lightbox = document.querySelector(".lightbox");
const fullPhoto = lightbox.querySelector("img");
const caption = lightbox.querySelector("figcaption");

if (typeof lightbox.showModal === "function") {
  for (const link of document.querySelectorAll(".photo")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      const description = link.querySelector("img").alt;
      fullPhoto.src = link.href;
      fullPhoto.alt = description;
      caption.textContent = description;
      lightbox.showModal();
    });
  }

  lightbox.querySelector(".close-photo").addEventListener("click", () => {
    lightbox.close();
  });
}

const form = document.getElementById("contact-form");
if (form) {
  const status = document.getElementById("form-status");

  form.addEventListener("input", () => {
    status.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "Your message passed validation. This demo does not send email.";
  });
}
