<?php

require'db.php';

// REQUEST METHOD: 

//REQUEST = asking for something (German: Anfrage)
//METHOD = What should it be inside (Art / Methode)
//POST = sending something to phpmyadmin (schicken)
       
    
if($_SERVER['REQUEST_METHOD'] === 'POST'){ 

    $firstname = $_POST['firstname'];
    $lastname = $_POST['lastname'];
    $email = $_POST['email'];

    $sql = "INSERT INTO users (firstname, lastname, email) VALUES ( '$firstname','$lastname','$email');";

    mysqli_query($conn,$sql);

    
}
