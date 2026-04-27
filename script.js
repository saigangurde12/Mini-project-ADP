function bookNow(packageName) {
    // Save the selected package to localStorage
    localStorage.setItem('selectedPackage', packageName);
    // Redirect to booking page
    window.location.href = 'booking.html';
}

// Automatically populate the package input field on the booking page
window.onload = function() {
    const packageInput = document.getElementById('package');
    if (packageInput) {
        const selectedPackage = localStorage.getItem('selectedPackage');
        if (selectedPackage) {
            packageInput.value = selectedPackage;
        }
    }
};

function submitForm() {
    alert('Booking Confirmed! Thank you for choosing Dream Travels.');
    return false; // Prevent form from refreshing the page
}
