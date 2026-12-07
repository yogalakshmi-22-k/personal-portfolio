
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formStatus = document.getElementById("form-status");
        const formData = new FormData(contactForm);

        const contactData = {
            name: formData.get("name"),
            email: formData.get("email"),
            message: formData.get("message")
        };

        formStatus.textContent = "Sending message...";

        try {
            const response = await fetch(
                "http://localhost:5000/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(contactData)
                }
            );

            const result = await response.json();

            if (response.ok) {
                formStatus.textContent = result.message;
                contactForm.reset();
            } else {
                formStatus.textContent = result.message;
            }

        } catch (error) {
            formStatus.textContent = "Unable to send message. Try again!";
            console.log(error);
        }
    });
}
