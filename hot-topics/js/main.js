// main.js — Hot Topics Ajax Content Loader

// GET THE REFERENCES
const container = document.getElementById('main-content');
const links = document.querySelectorAll('.nav-link');
let url = './partials/home.html';

// CREATE THE FUNCTION THAT WILL LOAD THE REQUESTED PARTIAL
const loadContent = (urlFeed) => {
    /*
    IMPORTANT NOTES:
    loadContent RUNS EVERY TIME A LINK IS CLICKED.
    loadContent REQUIRES THE INPUT. THIS INPUT IS
    THE VALUE OF href ATTRIBUTE OF THE CLICKED LINK.
    EVERY TIME A LINK IS CLICKED, urlFeed WILL GET
    THE UPDATED PATH TO THE REQUESTED CONTENT.
    */

    // RUN THE fetch(urlFeed).then().then().catch()
    fetch(urlFeed)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.text();
        })
        .then((html) => {
            container.innerHTML = html;

            // Update masthead background based on active page
            updateMasthead(urlFeed);
        })
        .catch((error) => {
            container.innerHTML = `<p style="padding:2rem; color:#C45C2E;">Content could not be loaded. Please try again. (${error.message})</p>`;
        });
}; // CLOSE YOUR FUNCTION loadContent HERE

// CALL loadContent WITH THE CURRENT VALUE OF url
loadContent(url);

// CREATE THE FUNCTION THAT WILL SELECT A PARTIAL:
const selectContent = (event) => {
    // PREVENT DEFAULT BEHAVIOUR OF A LINK TAG
    event.preventDefault();

    // GET THE VALUE OF href ATTRIBUTE OF THE CLICKED LINK
    const href = event.currentTarget.getAttribute('href');

    // Update active state on nav links
    links.forEach((link) => link.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // CALL THE FUNCTION loadContent PROVIDING THE href
    // VALUE OF THE CLICKED LINK AS THE VALUE FOR THE PARAMETER
    // OF loadContent FUNCTION.
    loadContent(href);
}; // CLOSE YOUR FUNCTION selectContent HERE

// REGISTER links FOR CLICK EVENT WITH selectContent AS EVENT HANDLER!
links.forEach((link) => {
    link.addEventListener('click', selectContent);
});

// Helper: update masthead background image based on loaded page
const updateMasthead = (loadedUrl) => {
    const masthead = document.getElementById('masthead');
    if (loadedUrl.includes('portfolio')) {
        masthead.style.backgroundImage = "url('img/masthead-pf.jpg')";
    } else {
        masthead.style.backgroundImage = "url('img/masthead-bg.jpg')";
    }
};
