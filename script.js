
document.addEventListener("DOMContentLoaded", function () {
    // Enable click on mobile for submenu
    document.querySelectorAll('.dropdown-submenu > a').forEach(function (element) {
        element.addEventListener('click', function (e) {
            if (window.innerWidth < 992) {
                e.preventDefault();
                let submenu = this.nextElementSibling;
                if (submenu && submenu.classList.contains('dropdown-menu')) {
                    submenu.classList.toggle('show');
                }
            }
        });
    });

    // Close other open submenus when one is clicked (mobile)
    document.querySelectorAll('.dropdown-menu a').forEach(function (element) {
        element.addEventListener('click', function (e) {
            if (!this.classList.contains('dropdown-toggle')) {
                let parentMenus = this.closest('.dropdown-menu.show');
                while (parentMenus) {
                    parentMenus.classList.remove('show');
                    parentMenus = parentMenus.parentElement.closest('.dropdown-menu.show');
                }
            }
        });
    });
});


// for Email sending 

(function () {
    emailjs.init({
        publicKey: "Px1Jga30EYQGQW9M_"  // apni Public Key
    });
})();

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    emailjs.send("service_tllna9n", "template_e7yeeur", {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        message: document.getElementById("message").value
    })
        .then(
            function (response) {
                alert("✅ Message sent successfully!");
                document.getElementById("contactForm").reset();
            },
            function (error) {
                alert("❌ Failed to send message. Error: " + JSON.stringify(error));
            }
        );
});


