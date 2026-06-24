// ============================
// School Result Portal Script
// ============================


// -------- Admin Login --------

function login(){

let username = document.getElementById("username")?.value;
let password = document.getElementById("password")?.value;

if(username === "admin" && password === "12345")
{
    alert("Login Successful");

    window.location.href="admin-dashboard.html";
}
else
{
    document.getElementById("message").innerHTML=
    "<span style='color:red'>Invalid Username or Password</span>";
}

}


// -------- Student Result --------

function showResult(){

let roll=document.getElementById("rollNo")?.value;
let resultDiv=document.getElementById("result");

if(roll=="101")
{
resultDiv.innerHTML=`
<h3>Student Result</h3>
<p><b>Name:</b> Deepak</p>
<p><b>Class:</b> III B.Sc Computer Science</p>
<p><b>Total Marks:</b> 450/500</p>
<p><b>Percentage:</b> 90%</p>
<p><b>Grade:</b> A+</p>
`;
}

else if(roll=="102")
{
resultDiv.innerHTML=`
<h3>Student Result</h3>
<p><b>Name:</b> Rahul</p>
<p><b>Class:</b> III B.Sc Computer Science</p>
<p><b>Total Marks:</b> 400/500</p>
<p><b>Percentage:</b> 80%</p>
<p><b>Grade:</b> A</p>
`;
}

else
{
resultDiv.innerHTML=
"<p style='color:red'><b>Result Not Found</b></p>";
}

}


// -------- Upload Student Marks --------

function uploadMarks(){

let name=document.getElementById("name").value;
let roll=document.getElementById("roll").value;

let math=parseInt(document.getElementById("math").value);
let science=parseInt(document.getElementById("science").value);
let english=parseInt(document.getElementById("english").value);
let computer=parseInt(document.getElementById("computer").value);
let social=parseInt(document.getElementById("social").value);

let total=math+science+english+computer+social;

let percentage=(total/500)*100;

let grade="";

if(percentage>=90)
grade="A+";
else if(percentage>=80)
grade="A";
else if(percentage>=70)
grade="B+";
else if(percentage>=60)
grade="B";
else if(percentage>=40)
grade="C";
else
grade="Fail";

let result=document.getElementById("resultBox");

result.style.display="block";
result.className="success";

result.innerHTML=`
<h3>Marks Uploaded Successfully</h3>
<hr>
<p><b>Name:</b> ${name}</p>
<p><b>Roll No:</b> ${roll}</p>
<p><b>Total:</b> ${total}/500</p>
<p><b>Percentage:</b> ${percentage.toFixed(2)}%</p>
<p><b>Grade:</b> ${grade}</p>
`;

document.getElementById("marksForm").reset();

}


// -------- Logout --------

function logout(){

alert("Logged Out Successfully");

window.location.href="admin-login.html";

}