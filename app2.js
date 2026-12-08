const form = document.querySelector('.form');

form.addEventListener('submit', function (e){
    e.preventDefault();

    fetch('users-create.php', {
        method: 'POST', body: new FormData(form)
    })

    .then(res => res.text())
    .then(data => {
        document.getElementById('output').innerHTML = data;
    })
        
    
})