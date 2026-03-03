function Result() {

     let Name = (document.getElementById("Name").value);
    let Java = Number(document.getElementById("Java").value);
    let Python = Number(document.getElementById("Python").value);
    let Oracle = Number(document.getElementById("Oracle").value);
    let Web = Number(document.getElementById("Web").value);

    let total = Java + Python + Oracle + Web;
    let percentage = total / 4;
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 75) {
        grade = "A";
    }
    else if (percentage >= 60) {
        grade = "B";
    }
    else if (percentage >= 50) {
        grade = "C";
    }
    else {
        grade = "Fail";
    }

    document.getElementById("result").innerHTML =

         "<h3> Result :</h3>" +
         "Name: " +  Name + "<br>" +
        "Total: " + total + "<br>" +
        "Percentage: " + percentage + "%<br>" +
        "Grade: " + grade;
}