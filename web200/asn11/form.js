    // Get the form
    const form = document.getElementById("myForm");

    // Check if a field is empty
    function checkRequired(id) {
        let input = document.getElementById(id);
        let error = document.getElementById(id + "Error");

        if (input.value.trim() === "") {
            error.textContent = "This field is required.";
            input.classList.add("invalid");
            input.classList.remove("valid");
            return false;
        }

        error.textContent = "";
        input.classList.remove("invalid");
        input.classList.add("valid");
        return true;
    }

    // Check all the form fields
    function validateForm() {

        let isValid = true;

        let fields = [
            "firstName",
            "lastName",
            "phone",
            "email",
            "address",
            "password",
            "confirmPassword"
        ];

        // Make sure every field has something entered
        fields.forEach(function(id) {
            if (!checkRequired(id)) {
                isValid = false;
            }
        });

        // Check first and last names
        ["firstName", "lastName"].forEach(function(id) {
            let input = document.getElementById(id);
            // Needed help with the Regex 
            if (input.value.trim() !== "" &&
                !/^[\p{L}][\p{L}\s'-]*$/u.test(input.value.trim())) {
                document.getElementById(id + "Error").textContent =
                    "Please enter a valid name.";
                input.classList.add("invalid");
                input.classList.remove("valid");
                isValid = false;
            }
        });

         // Check phone number
        let phone = document.getElementById("phone");
        let phoneDigits = phone.value.replace(/\D/g, "");

        if (phone.value.trim() !== "" &&
            (!/^\+?[0-9\s().-]+$/.test(phone.value.trim()) ||
            phoneDigits.length < 10 || phoneDigits.length > 15)) {

            document.getElementById("phoneError").textContent =
                "Please enter a valid phone number.";
            phone.classList.add("invalid");
            phone.classList.remove("valid");
            isValid = false;
        }

        // Check email format
        let email = document.getElementById("email");
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (email.value.trim() !== "" &&
            !emailPattern.test(email.value.trim())) {

            document.getElementById("emailError").textContent =
                "Please enter a valid email address.";
            email.classList.add("invalid");
            email.classList.remove("valid");
            isValid = false;
        }

        // Check address
        let address = document.getElementById("address");

        if (address.value.trim() !== "" &&
            address.value.trim().length < 5) {

            document.getElementById("addressError").textContent =
                "Please enter a valid address.";
            address.classList.add("invalid");
            address.classList.remove("valid");
            isValid = false;
        }

        // Check password requirements
        let password = document.getElementById("password");
        let passwordValue = password.value;

        if (passwordValue !== "") {

            let passwordError = "";

            if (passwordValue.length < 8) {
                passwordError = "Password must be at least 8 characters.";
            }
            else if (!/[A-Z]/.test(passwordValue)) {
                passwordError = "Add at least one uppercase letter.";
            }
            else if (!/[a-z]/.test(passwordValue)) {
                passwordError = "Add at least one lowercase letter.";
            }
            else if (!/[0-9]/.test(passwordValue)) {
                passwordError = "Add at least one number.";
            }
            else if (!/[^A-Za-z0-9]/.test(passwordValue)) {
                passwordError = "Add at least one special character.";
            }

            if (passwordError !== "") {
                document.getElementById("passwordError").textContent =
                    passwordError;
                password.classList.add("invalid");
                password.classList.remove("valid");
                isValid = false;
            }
        }

        // Make sure both passwords match
        let confirmPassword = document.getElementById("confirmPassword");

        if (confirmPassword.value !== "" &&
            confirmPassword.value !== password.value) {

            document.getElementById("confirmPasswordError").textContent =
                "Passwords do not match.";
            confirmPassword.classList.add("invalid");
            confirmPassword.classList.remove("valid");
            isValid = false;
        }

        return isValid;
    }

    // Check the form when the submit button is clicked
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("successMessage").style.display = "none";

        if (validateForm()) {

            document.getElementById("successMessage").style.display = "block";

            // Clear the form after successful submission
            form.reset();

            // Remove the green borders
            document.querySelectorAll("input").forEach(function(input) {
                input.classList.remove("valid", "invalid");
            });

        } else {

            // Move the cursor to the first field with an error
            let firstError = document.querySelector(".invalid");

            if (firstError) {
                firstError.focus();
            }
        }

    });
