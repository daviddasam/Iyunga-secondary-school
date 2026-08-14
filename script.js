document.addEventListener("DOMContentLoaded", function () {

    alert("Welcome to Iyunga Secondary School");

    const navLinks = document.querySelectorAll("nav a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const page = this.getAttribute("href");

            if (page && page !== "#") {
                event.preventDefault();

                alert("Opening " + this.textContent);

                window.location.href = page;
            }

        });

    });


    const heroButtons = document.querySelectorAll(".hero-button a");

    heroButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            if (this.classList.contains("btn-outline")) {

                alert("You are being redirected to our Contact Us page.");

                window.location.href = "contact.html";

            } else {

                alert("You are being redirected to learn more about our school.");

                window.location.href = "about.html";

            }

        });

    });


    const readMore = document.querySelector(".read-more");

    if (readMore) {

        readMore.addEventListener("click", function (event) {

            event.preventDefault();

            alert("Opening more information about Iyunga Secondary School.");

            window.location.href = "about.html";

        });

    }


    const newsLinks = document.querySelectorAll(".news a");

    newsLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const title = this.parentElement.querySelector("h3");

            if (title) {
                alert("Opening: " + title.textContent);
            }

            window.location.href = "news-events.html";

        });

    });


    const actionButton = document.querySelector(".call-to-action a");

    if (actionButton) {

        actionButton.addEventListener("click", function (event) {

            event.preventDefault();

            alert("Explore more about Iyunga Secondary School.");

            window.location.href = "about.html";

        });

    }


    const footerLinks = document.querySelectorAll(".footer-box a");

    footerLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const page = this.getAttribute("href");

            if (page && page !== "#") {

                event.preventDefault();

                alert("Opening " + this.textContent);

                window.location.href = page;

            }

        });

    });


    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }


    const learnButton = document.getElementById("learnButton");

    const extraInfo = document.getElementById("extraInfo");

    if (learnButton && extraInfo) {

        learnButton.addEventListener("click", function () {

            if (extraInfo.style.display === "none") {

                extraInfo.style.display = "block";

                this.textContent = "Show Less";

                alert("More academic information is now displayed.");

            } else {

                extraInfo.style.display = "none";

                this.textContent = "Learn More";

                alert("Academic information has been hidden.");

            }

        });

    }


    const showSubjects = document.getElementById("showSubjects");

    const subjectContainer = document.getElementById("subjectContainer");

    const subjectSearch = document.getElementById("subjectSearch");


    const subjects = [

        {
            name: "Mathematics",
            category: "Science",
            description: "Develops mathematical and problem-solving skills."
        },

        {
            name: "Physics",
            category: "Science",
            description: "Studies matter, energy, forces and physical processes."
        },

        {
            name: "Chemistry",
            category: "Science",
            description: "Studies matter, chemical reactions and laboratory activities."
        },

        {
            name: "Biology",
            category: "Science",
            description: "Studies living organisms and life processes."
        },

        {
            name: "English",
            category: "Language",
            description: "Develops reading, writing, speaking and communication skills."
        },

        {
            name: "Kiswahili",
            category: "Language",
            description: "Develops communication and understanding of Kiswahili."
        },

        {
            name: "Geography",
            category: "Social Science",
            description: "Studies people, environment and geographical features."
        },

        {
            name: "History",
            category: "Social Science",
            description: "Studies historical events and human development."
        },

        {
            name: "Civics",
            category: "Social Science",
            description: "Teaches citizenship, rights, responsibilities and national values."
        },

        {
            name: "Computer Studies",
            category: "Technology",
            description: "Introduces students to computers and information technology."
        }

    ];


    function displaySubjects(data) {

        if (!subjectContainer) {
            return;
        }

        subjectContainer.innerHTML = "";

        data.forEach(function (subject) {

            const card = document.createElement("div");

            card.className = "content-box";

            card.innerHTML =
                "<h3>" + subject.name + "</h3>" +
                "<p><strong>Category:</strong> " + subject.category + "</p>" +
                "<p>" + subject.description + "</p>" +
                "<button class='subject-button'>View Details</button>";

            subjectContainer.appendChild(card);

        });


        const subjectButtons = document.querySelectorAll(".subject-button");

        subjectButtons.forEach(function (button) {

            button.addEventListener("click", function () {

                const subjectName =
                    this.parentElement.querySelector("h3").textContent;

                alert("You selected " + subjectName);

            });

        });

    }


    if (showSubjects) {

        showSubjects.addEventListener("click", function () {

            displaySubjects(subjects);

            alert("Subjects have been loaded successfully.");

        });

    }


    if (subjectSearch) {

        subjectSearch.addEventListener("input", function () {

            const searchValue = this.value.toLowerCase();

            const filteredSubjects = subjects.filter(function (subject) {

                return (
                    subject.name.toLowerCase().includes(searchValue) ||
                    subject.category.toLowerCase().includes(searchValue)
                );

            });

            displaySubjects(filteredSubjects);

        });

    }


    const staffCards = document.querySelectorAll(".staff-card");

    staffCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const name = this.querySelector("h3");

            if (name) {

                alert(
                    "You selected " + name.textContent +
                    ". More administration information will be available soon."
                );

            }

        });

    });


    const newsCards = document.querySelectorAll(
        ".news-page-card, .news-card, .new-card"
    );

    newsCards.forEach(function (card) {

        card.addEventListener("click", function () {

            const title = this.querySelector("h3");

            if (title) {

                alert(
                    "News selected: " + title.textContent
                );

            }

        });

    });


    const contactForm = document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const message =
                document.getElementById("message").value.trim();


            if (name === "" || email === "" || message === "") {

                alert("Please fill in all fields.");

                return;

            }


            alert(
                "Thank you " +
                name +
                ". Your message has been received successfully."
            );

            contactForm.reset();

        });

    }


    const studentItems = document.querySelectorAll(".student-list li");

    studentItems.forEach(function (item) {

        item.addEventListener("click", function () {

            alert(
                "Student responsibility: " +
                this.textContent
            );

        });

    });


    const contentBoxes = document.querySelectorAll(".content-box");

    contentBoxes.forEach(function (box) {

        box.addEventListener("mouseenter", function () {

            this.style.transform = "translateY(-5px)";

        });

        box.addEventListener("mouseleave", function () {

            this.style.transform = "translateY(0)";

        });

    });

});