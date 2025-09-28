const proceedBtn = document.getElementById ("btnproceed")
const clickCheck = document.getElementById ("disclaimer")

function validateProceed(){
    if (clickCheck.checked === true){
        window.location.href="../Quiz/quiz.html"
    } else { alert("Devi accetare prima il dislcaimer")}
}
proceedBtn.addEventListener("click", validateProceed)