document.addEventListener("DOMContentLoaded", function () {
    
     const enquiryForm = document.getElementById("enquiryForm");
    const enquiryResultBox = document.getElementById("enquiryResultBox");

    if (enquiryForm) {
        enquiryForm.addEventListener("submit", function (e) {
            e.preventDefault();
            
            let isFormValid = true;
            const nameField = document.getElementById("clientName");
            const serviceField = document.getElementById("serviceType");
            
            const nameError = document.getElementById("nameError");
            const serviceError = document.getElementById("serviceError");

            if (nameField.value.trim() === "") {
                nameError.style.display = "block";
                isFormValid = false;
            } else {
                nameError.style.display = "none";
            }

           
            if (serviceField.value === "") {
                serviceError.style.display = "block";
                isFormValid = false;
            } else {
                serviceError.style.display = "none";
            }

            
            if (isFormValid) {
                const activeSelectedOption = serviceField.options[serviceField.selectedIndex];
                const servicePriceBase = parseInt(activeSelectedOption.getAttribute("data-price"));
                const targetedStylingName = activeSelectedOption.text.split(" (")[0];
                
                const standardTravelCalloutPremium = 75; 
                const overallInvoiceCalculatedTotal = servicePriceBase + standardTravelCalloutPremium;

                enquiryResultBox.style.display = "block";
                enquiryResultBox.style.backgroundColor = "#1a1a1a";
                enquiryResultBox.style.borderLeft = "4px solid #d4af37";
                enquiryResultBox.style.color = "#f5f5f5";
                
                enquiryResultBox.innerHTML = `
                    <h3 style="color:#d4af37; margin-bottom:10px; font-size:1.2rem;">👑 Royal House-Call Estimate Generated</h3>
                    <p><strong>Royal Client:</strong> ${nameField.value}</p>
                    <p><strong>Treatment Requested:</strong> ${targetedStylingName}</p>
                    <p><strong>Styling Cost Base:</strong> R${servicePriceBase}.00</p>
                    <p><strong>Mobile Travel Callout Fee:</strong> R${standardTravelCalloutPremium}.00</p>
                    <hr style="margin:10px 0; border-color:#333;">
                    <p style="font-size:1.15rem;"><strong>Estimated Combined Total:</strong> <span style="color:#d4af37; font-weight:bold;">R${overallInvoiceCalculatedTotal}.00</span></p>
                    <p style="font-size:0.85rem; color:#aaa; margin-top:8px;">*Note: Mobile dispatch scheduling team channels will confirm active slots within 24 hours.</p>
                `;
            }
        });
    }

        const contactForm = document.getElementById("contactForm");
    const contactResultBox = document.getElementById("contactResultBox");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            
            let isContactValid = true;
            const emailField = document.getElementById("contactEmail");
            const messageField = document.getElementById("contactMessage");

            const emailError = document.getElementById("emailError");
            const messageError = document.getElementById("messageError");

                        const structuralEmailMatchPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

            if (!emailField.value.match(structuralEmailMatchPattern)) {
                emailError.style.display = "block";
                isContactValid = false;
            } else {
                emailError.style.display = "none";
            }

            if (messageField.value.trim().length < 10) {
                messageError.style.display = "block";
                isContactValid = false;
            } else {
                messageError.style.display = "none";
            }

                        if (isContactValid) {
                contactResultBox.style.display = "block";
                contactResultBox.style.backgroundColor = "#2a2a2a";
                contactResultBox.style.color = "#d4af37";
                contactResultBox.style.borderLeft = "4px solid #d4af37";
                contactResultBox.innerHTML = "⏳ Initializing structural async payload validation metrics transit stream...";

                setTimeout(() => {
                    contactResultBox.innerHTML = `
                        <strong style="color:#5cb85c;">✅ Message Dispatched Successfully!</strong><br>
                        
                    `;
                    contactForm.reset();
                }, 1500);
            }
        });
    }

       const targetMapCanvasIframe = document.getElementById("locationMapCanvas");
    const btnZoneA = document.getElementById("btnZoneA");
    const btnZoneB = document.getElementById("btnZoneB");
    const zoneStatusText = document.getElementById("zoneStatusText");

    if (targetMapCanvasIframe && btnZoneA && btnZoneB) {
        btnZoneA.addEventListener("click", function () {
            
            targetMapCanvasIframe.src = "https://www.openstreetmap.org/export/embed.html?bbox=27.85%2C-26.30%2C28.15%2C-26.10&amp;layer=mapnik&amp;marker=-26.20%2C28.04";
            zoneStatusText.innerHTML = "<em>Currently viewing: Primary Metropolitan Core Area (Standard Callout Fee Structure Applies)</em>";
        });

        btnZoneB.addEventListener("click", function () {
            
            targetMapCanvasIframe.src = "https://www.openstreetmap.org/export/embed.html?bbox=27.50%2C-26.60%2C28.40%2C-25.80&amp;layer=mapnik&amp;marker=-26.20%2C28.04";
            zoneStatusText.innerHTML = "<em>Currently viewing: Greater Regional Extended Outward Radius (Subject to Out-of-Zone Distance Fuel Surcharges)</em>";
        });
    }
});

