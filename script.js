function addMovie() {
    var movieTitle = document.getElementById("title").value;
    var movieYear = document.getElementById("year").value;
    var movieActors = document.getElementById("actors").value;

    if (movieTitle === "" || movieYear === "" || movieActors === "") {
        alert("All fields must be filled");
        return;
    }

    var li = document.createElement("li");
    li.innerHTML = "<input type='checkbox'> " + movieTitle + ", " + movieYear + ", " + movieActors;
    document.getElementById("moviesList").appendChild(li);

    console.log("Hello world: " + movieTitle + " " + movieYear +" "+ movieActors);

}

function deleteMovies() {
    var movieList = document.getElementById("moviesList");
    var checkedBoxes = movieList.querySelectorAll("input[type='checkbox']:checked");
    for (var i = 0; i < checkedBoxes.length; i++) {
        movieList.removeChild(checkedBoxes[i].parentNode);
    }
}
