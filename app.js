const output = document.getElementById('output');

document.getElementById('btn-sql-fetch').addEventListener('click', () =>{

    fetch('users-fetch.php')
        .then(r => { 
            return r.json(); 
        })
        .then(users => getUsers(users))
})


  
function getUsers(users) {

  let mysqliTable = `
    <table border="1" style="display: flex; justify-content: center; ">
      <tr>
        <td>ID</td>
        <td>Firstname</td>
        <td>Lastname</td>
        <td>E-Mail</td>
      </tr> 
    </table>
  `;

  for (let i = 0; i < users.length; i++) {
    mysqliTable += `
      <table border="1" style="display: flex; justify-content: center;">
        <tr>
          <td>${users[i].id}</td>
          <td>${users[i].firstname}</td>
          <td>${users[i].lastname}</td>
          <td>${users[i].email}</td>
        </tr>
      </table>
    `;

  }

  mysqliTable += `</table>`;
  output.innerHTML = mysqliTable;
  
}
    