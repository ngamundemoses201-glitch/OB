function searchBooks() {
    let input = document.getElementById("searchInput").value.toLowerCase();

    if (input === "programming") {
        window.location.href = "books.html";
    } else if (input === "math") {
        window.location.href = "books.html";
    } else {
        alert("Book not found");
    }
}