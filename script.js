document.getElementById("appointmentForm").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let doctor = document.getElementById("doctor").value;
let date = document.getElementById("date").value;
let time = document.getElementById("time").value;

let message = "Appointment booked successfully!\n\n";
message += "Patient: " + name + "\n";
message += "Doctor: " + doctor + "\n";
message += "Date: " + date + "\n";
message += "Time: " + time;

alert(message);

document.getElementById("message").innerHTML="Appointment Confirmed!";
});