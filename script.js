let searchInputEl = document.getElementById("searchInput");
let searchResultsEl = document.getElementById("searchResults");
let spinnerEl = document.getElementById("spinner");
let searchBtnEl = document.getElementById("searchBtn");

function createAndAppendSearchResult(result) {

    let { link, title, description } = result;

    let resultItemEl = document.createElement("div");
    resultItemEl.classList.add("result-item");

    let titleEl = document.createElement("a");
    titleEl.href = link;
    titleEl.target = "_blank";
    titleEl.textContent = title;
    titleEl.classList.add("result-title");

    let urlEl = document.createElement("a");
    urlEl.href = link;
    urlEl.target = "_blank";
    urlEl.textContent = link;
    urlEl.classList.add("result-url");

    let descriptionEl = document.createElement("p");
    descriptionEl.textContent = description;
    descriptionEl.classList.add("link-description");

    resultItemEl.appendChild(titleEl);
    resultItemEl.appendChild(document.createElement("br"));
    resultItemEl.appendChild(urlEl);
    resultItemEl.appendChild(document.createElement("br"));
    resultItemEl.appendChild(descriptionEl);

    searchResultsEl.appendChild(resultItemEl);
}

function displayResults(results) {
    spinnerEl.classList.add("d-none");
    results.forEach(createAndAppendSearchResult);
}

function fetchWikiResults() {

    let searchInput = searchInputEl.value.trim();

    if (searchInput === "") return;

    spinnerEl.classList.remove("d-none");
    searchResultsEl.textContent = "";

    let url = "https://apis.ccbp.in/wiki-search?search=" + searchInput;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            displayResults(data.search_results);
        });
}

searchInputEl.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        fetchWikiResults();
    }
});

searchBtnEl.addEventListener("click", fetchWikiResults);