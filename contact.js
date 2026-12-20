function validateComplaintForm() {

    // Get values
    let name = document.getElementById("ContentPlaceHolder1_txtName").value.trim();
    let mobile = document.getElementById("ContentPlaceHolder1_txtMobile").value.trim();
    let email = document.getElementById("ContentPlaceHolder1_txtEmail").value.trim();
    let message = document.getElementById("ContentPlaceHolder1_txtMessage").value.trim();

    // Validation
    if (name === "" || mobile === "" || email === "" || message === "") {
        alert("Please fill all fields.");
        return false;
    }

    // Mobile validation
    let mobilePattern = /^[6-9]\d{9}$/;

    if (!mobilePattern.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return false;
    }

    // Email validation
    let emailPattern = /^\S+@\S+\.\S+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    // Create object
    let complaint = {
        name: name,
        mobile: mobile,
        email: email,
        message: message,
        date: new Date().toLocaleString()
    };

    // Get previous complaints
    let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

    // Add new complaint
    complaints.push(complaint);

    // Save to Local Storage
    localStorage.setItem("complaints", JSON.stringify(complaints));

    // Success message
    document.getElementById("ContentPlaceHolder1_lblMsg").innerHTML =
        "Complaint submitted successfully.";

    // Clear form
    document.getElementById("ContentPlaceHolder1_txtName").value = "";
    document.getElementById("ContentPlaceHolder1_txtMobile").value = "";
    document.getElementById("ContentPlaceHolder1_txtEmail").value = "";
    document.getElementById("ContentPlaceHolder1_txtMessage").value = "";

    return false; // Prevent page refresh
}