// ==UserScript==
// @name         MangaDex++ LocalStorage Export/Import
// @namespace    https://github.com/MangaDexPP/userscript
// @version      1.1
// @description  Adds Export/Import buttons for LocalStorage data
// @match        https://mangadex.org/*
// @grant        none
// ==/UserScript==

(function() {
    function createButton(text, title, onClick, icon) {
        const button = document.createElement("button");
        button.title = title;
        button.style.fontSize = "12px";
        button.style.fontWeight = "normal";
        button.style.padding = "2px 6px";
        button.style.margin = "2px";
        button.style.backgroundColor = "#333"; // dark background
        button.style.color = "white";
        button.style.border = "1px solid #555";
        button.style.borderRadius = "4px";
        button.style.zIndex = "99999";
        button.style.position = "relative";
        button.style.display = "inline-flex";
        button.style.alignItems = "center";
        button.style.cursor = "pointer";

        const iconElement = document.createElement("span");
        iconElement.innerHTML = icon;
        button.appendChild(iconElement);
        button.appendChild(document.createTextNode(" " + text));

        button.addEventListener("click", onClick);
        return button;
    }

    function exportLocalStorage() {
        const data = JSON.stringify(localStorage, null, 2);
        const blob = new Blob([data], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "localstorage.json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        console.log("LocalStorage exported!");
    }

    function importLocalStorage() {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "application/json";
        input.onchange = function(event) {
            const file = event.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function() {
                try {
                    const data = JSON.parse(reader.result);
                    Object.keys(data).forEach(key => {
                        localStorage.setItem(key, data[key]);
                    });
                    console.log("LocalStorage successfully restored!");
                    // alert("LocalStorage imported successfully! Refresh the page if necessary.");
                } catch (e) {
                    console.error("Error parsing JSON:", e);
                }
            };
            reader.readAsText(file);
        };
        document.body.appendChild(input);
        input.click();
        document.body.removeChild(input);
    }

    function addButtonsToTargetDiv() {
        const checkForElement = setInterval(function() {
            const targetDiv = document.querySelector("div.item.active");
            if (targetDiv) {
                clearInterval(checkForElement);
                const buttonContainer = document.createElement("div");
                buttonContainer.style.display = "flex";
                buttonContainer.style.flexDirection = "row";
                buttonContainer.style.position = "absolute";
                buttonContainer.style.top = "-30px";
                buttonContainer.style.left = "0";
                buttonContainer.style.zIndex = "99999";

                const exportButton = createButton("Export", "Export LocalStorage", exportLocalStorage, "📤");
                const importButton = createButton("Import", "Import LocalStorage", importLocalStorage, "📥");

                buttonContainer.appendChild(exportButton);
                buttonContainer.appendChild(importButton);

                targetDiv.appendChild(buttonContainer);
                console.log("Export/Import buttons successfully attached!");
                // alert("Export/Import buttons successfully attached!");
            }
        }, 200);
    }

    addButtonsToTargetDiv();
})();
