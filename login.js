!DOCTYPE html>
<html>
<head>
<title>RentEase Login</title>
<style>
body{
margin:0;
font-family:Arial;
background:linear-gradient(135deg,#2c3e50,#3498db);
height:100vh;
display:flex;
justify-content:center;
align-items:center;
}

h2{
    margin-bottom:20px;
}

input{
width:50%;
padding:10px;
margin:10px;
border-radius:6px;
border:1px solid #ccc;
font-size:15px;
}

button{
width:50%;
padding:12px;
margin:10px;
background:#3498db;
border:none;
color:white;
border-radius:6px;
font-size:16px;
cursor:pointer;
}
</style>
</head>
<body>

<div class="box">

<h2> Login</h2>

<form onsubmit="goDashboard(event)">
<input type="text" placeholder="Username" required>
<input type="password" placeholder="Password" required>
<button type="submit">Login</button>
</form>

</div>

<script>
function goDashboard(e){
e.preventDefault(); 
window.location.href="dashboard.html";
}
</script>

</body>
</html>

 



 * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: Arial, sans-serif;
}

body {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(to right, #4e73df, #1cc88a);
}

.login-box {
    background: white;
    width: 350px;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
    text-align: center;
}

.login-box h1 {
    color: #4e73df;
    margin-bottom: 10px;
}

.input-group {
    text-align: left;
    margin-bottom: 15px;
}

.input-group input {
    width: 100%;
    padding: 8px;
    margin-top: 5px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

.login-btn {
    width: 100%;
    padding: 10px;
    background: #4e73df;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
}

.login-btn:hover {
    background: #2e59d9;
}


   
