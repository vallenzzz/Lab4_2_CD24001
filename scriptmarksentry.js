class marksentry {

constructor(studentName, studentMarks){
    this.studentName = studentName.trim();
    this.studentMarks = studentMarks.trim();
}

feedback(){
    if (this.studentMarks >= 90) {
        return "Excellent";
    } else if (this.studentMarks >= 75) {
        return "Good";
    } else {
        return "Needs Improvement";
    }
}

validatename(studentName){
    const nameRegex = /^[a-zA-Z\s]+$/;
    return nameRegex.test(studentName);
}

validatemarks(studentMarks){
    const marksRegex = /^\d+$/;
    return marksRegex.test(studentMarks);
}
}


document.getElementById("marksForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent the default form submission

    const registration = new marksentry(
        document.getElementById("studentName").value,
        document.getElementById("studentMarks").value
    );

    document.getElementById("feedback").textContent = registration.feedback();
});