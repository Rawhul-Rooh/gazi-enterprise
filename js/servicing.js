
// =================================
// GAZI ENTERPRISE
// MOBILE SERVICING FUNCTIONALITY
// =================================

const deviceCards = document.querySelectorAll(".device-card");
const issueCards = document.querySelectorAll(".issue-card");

const issueSelection = document.getElementById("issueSelection");
const selectedDeviceText = document.getElementById("selectedDeviceText");

const servicingForm = document.getElementById("servicingForm");
const serviceRequestForm = document.getElementById("serviceRequestForm");

let selectedDevice = "";
let selectedIssue = "";



// =================================
// DEVICE SELECTION
// =================================

deviceCards.forEach(card => {

    card.addEventListener("click", () => {

        deviceCards.forEach(item => {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

        selectedDevice = card.dataset.device;

        selectedDeviceText.textContent =
            `You selected ${selectedDevice}. Now choose your issue.`;

        issueSelection.hidden = false;

        // Reset issue selection and form
        selectedIssue = "";

        issueCards.forEach(issue => {
            issue.classList.remove("selected");
        });

        servicingForm.hidden = true;
        serviceRequestForm.reset();

        issueSelection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// =================================
// ISSUE SELECTION
// =================================

issueCards.forEach(card => {

    card.addEventListener("click", () => {

        issueCards.forEach(item => {
            item.classList.remove("selected");
        });

        card.classList.add("selected");

        selectedIssue = card.dataset.issue;

        servicingForm.hidden = false;

        servicingForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


// =================================
// WHATSAPP SERVICE REQUEST
// =================================

serviceRequestForm.addEventListener("submit", event => {

    event.preventDefault();

    const deviceModel =
        document.getElementById("deviceModel").value.trim();

    const issueDescription =
        document.getElementById("issueDescription").value.trim();

    const customerPhone =
        document.getElementById("customerPhone").value.trim();

    if (!selectedDevice || !selectedIssue) {
        alert("Please select your device and issue first.");
        return;
    }

    const message =
        `Hello GAZI ENTERPRISE!\n\n` +
        `I would like to request mobile servicing support.\n\n` +
        `Device Type: ${selectedDevice}\n` +
        `Device Model: ${deviceModel}\n` +
        `Issue Category: ${selectedIssue}\n` +
        `Problem Description: ${issueDescription}\n` +
        `Contact Number: ${customerPhone}\n\n` +
        `Please contact me regarding this servicing request.\n\n` +
        `Thank you.`;

    const whatsappURL =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    // Open WhatsApp
const whatsappWindow = window.open(whatsappURL, "_blank");

// Show confirmation message
if (whatsappWindow) {

    const serviceConfirmation =
        document.getElementById("serviceConfirmation");

    serviceConfirmation.hidden = false;

    serviceConfirmation.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}

});
