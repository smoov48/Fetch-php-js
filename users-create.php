<?php

require'db.php';


$firstname = $_POST['firstname'];
$lastname = $_POST['lastname'];
$email = $_POST['email'];

$sql = "INSERT INTO users (firstname, lastname, email) VALUES ( '$firstname','$lastname','$email');";

mysqli_query($conn,$sql);

    

