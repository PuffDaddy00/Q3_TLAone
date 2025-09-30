       function showConfirmation() {
            document.getElementById('confirmation-modal').style.display = 'flex';
        }

        function hideConfirmation() {
            document.getElementById('confirmation-modal').style.display = 'none';
        }

        function displayMessage(type, text) {
            const messageBox = document.getElementById('message-box');
            // Clear previous classes
            messageBox.classList.remove('success', 'error');

            messageBox.textContent = text;
            messageBox.classList.add(type);
            messageBox.style.display = 'block';
        }

        function handleConfirmation(isConfirmed) {
            hideConfirmation();

            if (isConfirmed) {
                // SUCCESS LOGIC: In a real app, form data would be sent here.
                displayMessage('success', "REGISTRATION SUBMITTED. THANK YOU.");
                // Optionally clear the form: document.querySelector('form').reset();
            } else {
                // CANCELLATION LOGIC
                displayMessage('error', "SUBMISSION CANCELED. PLEASE REVIEW DATA.");
            }
        }

        function displaySummaryAndShowConfirmation(formData) {
            const summaryDataEl = document.getElementById('summary-data');
            summaryDataEl.innerHTML = ''; // Clear previous summary

            let summaryHtml = '';

            // Helper function to create a clean summary row
            const createRow = (label, value) => {
                return `
                    <div style="display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px dotted #ccc;">
                        <span style="font-weight: 400; font-size: 0.8rem; color: #444;">${label}</span>
                        <span style="font-weight: 600; font-size: 0.85rem; color: var(--color-dark-text);">${value || 'N/A'}</span>
                    </div>
                `;
            };

            // Populate the summary fields
            const fullName = `${formData.first_name} ${formData.middle_name ? formData.middle_name + ' ' : ''}${formData.last_name}`;
            summaryHtml += createRow("FULL NAME", fullName);
            summaryHtml += createRow("DATE OF BIRTH", formData.date_of_birth);
            summaryHtml += createRow("ORIGIN LOCATION", formData.birth_location);
            summaryHtml += createRow("BIOLOGICAL SEX", formData.sex_gender);
            summaryHtml += createRow("LINKAGE STATUS", formData.civil_status);
            summaryHtml += createRow("NATIONALITY", formData.nationality);
            summaryHtml += createRow("COMMUNICATION ID", formData.contact_number);
            summaryHtml += createRow("ACCESS EMAIL", formData.email_address);
            // Truncate long address for cleaner display
            const displayAddress = formData.home_address.substring(0, 35) + (formData.home_address.length > 35 ? '...' : '');
            summaryHtml += createRow("RESIDENCE ADDRESS", displayAddress);
            summaryHtml += createRow("USERNAME", formData.username);
            const emergencyDisplay = `${formData.emergency_contact_name} (${formData.emergency_contact_number})`;
            summaryHtml += createRow("EMERGENCY CONTACT", emergencyDisplay);


            summaryDataEl.innerHTML = summaryHtml;
            showConfirmation();
        }

        // Main form validation function
        function validateForm(event) {
            event.preventDefault(); // Stop form submission for now

            const form = event.target;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;

            // 1. Run native HTML validation first
            if (!form.checkValidity()) {
                // Browser handles displaying error tooltips for required/invalid fields
                displayMessage('error', "ERROR: PLEASE COMPLETE ALL REQUIRED FIELDS.");
                return;
            }

            // 2. Custom password matching check
            if (password !== confirmPassword) {
                displayMessage('error', "ERROR: PASSWORDS DO NOT MATCH.");
                return;
            }

            // 3. Collect and format all data for the confirmation summary
            const formData = {
                first_name: form['first_name'].value.toUpperCase(),
                middle_name: form['middle_name'].value.toUpperCase(),
                last_name: form['last_name'].value.toUpperCase(),
                date_of_birth: form['date_of_birth'].value,
                birth_location: form['birth_location'].value.toUpperCase(),
                // Use default if radio/select is somehow missed, though HTML required handles this
                sex_gender: form['sex_gender'].value || 'N/A',
                civil_status: form['civil_status'].value.toUpperCase(),
                nationality: form['nationality'].value.toUpperCase(),
                contact_number: form['contact_number'].value,
                email_address: form['email_address'].value.toUpperCase(),
                home_address: form['home_address'].value.toUpperCase(),
                emergency_contact_name: form['emergency_contact_name'].value.toUpperCase(),
                emergency_contact_number: form['emergency_contact_number'].value,
                username: form['username'].value.toUpperCase(),
            };

            // 4. Show the confirmation modal with the summary data
            displaySummaryAndShowConfirmation(formData);
        }
                function renderOutputPage(data, base64Image) {
            const dataOutput = document.getElementById('data-output');
            const imageOutput = document.getElementById('image-output');
            
            dataOutput.innerHTML = '';
            imageOutput.innerHTML = `<p style="font-weight: 600; font-size: 0.9rem; text-transform: uppercase; margin-bottom: 15px;">BIOMETRIC IMAGE</p>`;

            // 1. Render Image (using a generic placeholder image URL for demonstration)
            if (base64Image) {
                imageOutput.innerHTML += `<img src="${base64Image}" alt="User Biometric Image">`;
            } else {
                // Using a simple placeholder if no image data is available
                imageOutput.innerHTML += `<img src="https://placehold.co/150x150/111/fff?text=NO+IMAGE" alt="No image placeholder">`;
            }

            // 2. Render Text Data
            const fields = {
                "FULL NAME": `${data.first_name} ${data.middle_name ? data.middle_name + ' ' : ''}${data.last_name}`,
                "ACCESS EMAIL": data.email_address,
                "USERNAME": data.username,
                "DATE OF BIRTH": data.date_of_birth,
                "ORIGIN LOCATION": data.birth_location,
                "NATIONALITY": data.nationality,
                "LINKAGE STATUS": data.civil_status,
                "BIOLOGICAL SEX": data.sex_gender,
                "COMMUNICATION ID": data.contact_number,
                "RESIDENCE ADDRESS": data.home_address,
                "EMERGENCY CONTACT": `${data.emergency_contact_name} (${data.emergency_contact_number})`,
            };

            let dataHtml = '';
            for (const label in fields) {
                dataHtml += `
                    <div class="data-row">
                        <span class="data-label">${label}</span>
                        <span class="data-value">${fields[label] || 'N/A'}</span>
                    </div>
                `;
            }
            dataOutput.innerHTML = dataHtml;
        }

        // --- MOCK EXECUTION FOR STANDALONE TEMPLATE ---
        window.onload = function() {
            const mockData = {
                first_name: "YZY",
                middle_name: "REGISTRY",
                last_name: "USER",
                date_of_birth: "1980-06-08",
                birth_location: "CHICAGO, ILLINOIS, USA",
                sex_gender: "MALE",
                civil_status: "MARRIED",
                nationality: "AMERICAN",
                contact_number: "8885551212",
                email_address: "YEEZY@ARCHIVE.COM",
                home_address: "1200 BLVD ST, LOS ANGELES, CA, 90066",
                emergency_contact_name: "ARCHIVE SUPERVISOR",
                emergency_contact_number: "8885550000",
                username: "YEEZYUSER808",
            };
            // Call the function immediately with mock data and a null image (will use placeholder)
            renderOutputPage(mockData, null); 
        };