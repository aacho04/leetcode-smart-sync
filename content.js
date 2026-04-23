console.log("🚀 EXTENSION ACTIVE");

document.addEventListener("click", (e) => {

    if (e.target.innerText && e.target.innerText.includes("Submit")) {

        console.log("✅ Submit detected");

        setTimeout(() => {
            try {

                const title = document.title.split(" - ")[0];

                const codeEl = document.querySelector(".view-lines");
                const code = codeEl ? codeEl.innerText : "Code not found";

                console.log("📌 Title:", title);
                console.log("💻 Code:", code);

                fetch("http://localhost:8080/save", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ title, code })
                })
                .then(res => res.text())
                .then(data => console.log("✅ Server response:", data))
                .catch(err => console.error("❌ Fetch error:", err));

            } catch (err) {
                console.error("❌ Extraction error:", err);
            }
        }, 4000);
    }
});