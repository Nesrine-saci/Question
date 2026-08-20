const q = document.querySelectorAll(".q");




q.forEach((question) => {
    question.addEventListener("click", function () {
        question.classList.toggle("checked");
        question.nextElementSibling.classList.toggle("checked");
       
    });
});
