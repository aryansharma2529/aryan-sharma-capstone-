
// Select all filter buttons
const filterButtons = document.querySelectorAll(".filter-btn");

// Select all menu items
const menuItems = document.querySelectorAll(".menu-item");

// Add click event to buttons
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get selected category
        const category = button.dataset.category;

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        // Filter food items
        menuItems.forEach(item => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }

        });

    });

});
