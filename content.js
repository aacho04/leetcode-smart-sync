document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");

    if (btn && btn.innerText.toLowerCase().includes("submit")) {
        console.log("✅ Submit detected");

        if (document.getElementById("lc-popup")) return;

        setTimeout(() => {

            const number = extractProblemNumber();

            getCode((code) => {
                if (!code) {
                    console.error("❌ Code not found");
                    return;
                }

                showTopicPopup(number, code);
            });

        }, 2000);
    }
});


// 🔥 Extract problem number
function extractProblemNumber() {
    try {
        const el = document.querySelector('[data-cy="question-title"]');
        if (el) {
            return el.innerText.split(".")[0].trim();
        }
        return document.title.split(".")[0].trim();
    } catch {
        return "Unknown";
    }
}


// 🔥 Get code (Monaco + fallback)
function getCode(callback) {
    let tries = 0;

    const interval = setInterval(() => {
        tries++;

        if (window.monaco && monaco.editor) {
            const models = monaco.editor.getModels();
            if (models.length > 0) {
                clearInterval(interval);
                callback(models[0].getValue());
                return;
            }
        }

        const domCode = document.querySelector(".view-lines");
        if (domCode) {
            clearInterval(interval);
            callback(domCode.innerText);
            return;
        }

        if (tries > 50) {
            clearInterval(interval);
            callback(null);
        }

    }, 100);
}


// 🔥 Popup (NO styling)
function showTopicPopup(number, code) {

    const popup = document.createElement("div");
    popup.id = "lc-popup";

    popup.innerHTML = `
        <h3>Select or Add Topic</h3>

        <select id="topic-select">
            <option value="">-- Select existing --</option>
            <option value="Arrays">Arrays</option>
            <option value="DP">DP</option>
            <option value="Graph">Graph</option>
            <option value="Tree">Tree</option>
            <option value="General">General</option>
        </select>

        <p>OR</p>

        <input id="custom-topic" placeholder="Enter new folder"/>

        <br><br>

        <button id="save-btn">Save</button>
        <button id="cancel-btn">Cancel</button>
    `;

    document.body.appendChild(popup);

    document.getElementById("save-btn").onclick = () => {
        const selected = document.getElementById("topic-select").value;
        const custom = document.getElementById("custom-topic").value.trim();

        const topic = custom || selected;

        if (!topic) {
            alert("Please select or enter a topic");
            return;
        }

        fetch("http://127.0.0.1:8080/save", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                number,
                topic,
                code
            })
        })
        .then(res => res.text())
        .then(data => console.log("✅ Saved:", data))
        .catch(err => console.error("❌ Error:", err));

        popup.remove();
    };

    document.getElementById("cancel-btn").onclick = () => popup.remove();
}