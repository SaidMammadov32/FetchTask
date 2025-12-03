fetch('http://gadimovsabir-001-site9.mtempurl.com/api/Students').then(response => response.json()).then(data =>
{
    var cardsDiv = document.querySelector(".cards")
    data.forEach(student =>
    {
        cardsDiv.innerHTML += `
    <div class="col">
                <div class="card" style="width: 18rem;">
  <img src="${student.profilePhoto}" class="card-img-top" alt="..." style="width: 100%; height: 230px;>
  <div class="card-body">
    <h5 class="card-title">name:${student.name}</h5>
    <p class="card-text">surname:${student.surname}</p>
  </div>
  <ul class="list-group list-group-flush">
    <li class="list-group-item">fatherName: ${student.fatherName}</li>
    <li class="list-group-item">Age: ${student.age}</li>
    <li class="list-group-item">Grade: ${student.grade}</li>
    <li class="list-group-item">Bio: ${student.bio}</li>
  </ul>

  <div class="card-body">
            <a href="./update.html?id=${student.id}" class="btn btn-outline-primary btn-sm">
    <i class="bi bi-pen"></i> Edit
</a>

            <button data-id="${student.id}" class="btn btn-danger delete-btn">Delete</button>
        </div>
</div>
            </div>
            `
    });

    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button =>
    {
        button.addEventListener('click', () =>
        {
            let id = button.getAttribute('data-id');
            fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${id}`, {
                method: 'DELETE'
            }).then(response =>
            {
                if (response.ok)
                {
                    window.location.reload();
                } else
                {
                    alert('Error deleting student.');
                }
            }).catch(error =>
            {
                console.error('Error:', error);
                alert('Error deleting student.');
            });
        })
    });



    console.log(data);
}).catch(error => console.error(error));

