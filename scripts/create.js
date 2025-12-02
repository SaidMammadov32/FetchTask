const form = document.getElementById('createForm');

const nameInput = document.getElementById('name');
const surnameInput = document.getElementById('surname');
const fatherNameInput = document.getElementById('fatherName');
const ageInput = document.getElementById('age');
const gradeInput = document.getElementById('grade');
const bioInput = document.getElementById('bio');
const photoInput = document.getElementById('profilophoto');

form.addEventListener('submit', (e) =>
{
    e.preventDefault();

    let name = nameInput.value;
    let surname = surnameInput.value;
    let fatherName = fatherNameInput.value;
    let age = parseInt(ageInput.value);
    let grade = gradeInput.value;
    let bio = bioInput.value;
    let profilePhoto = photoInput.value;

    fetch('http://gadimovsabir-001-site9.mtempurl.com/api/Students', {
        method: 'POST',
        body: JSON.stringify({
            name: name,
            surname: surname,
            fatherName: fatherName,
            age: age,
            grade: grade,
            bio: bio,
            profilePhoto: profilePhoto
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        }

    }).then(data =>
    {
        console.log('Success:', data);

        if (data.ok)
        {
            window.location.href = "/FetchTask/index.html";
        }
    }).catch((error) =>
    {
        console.error('Error:', error);
        alert('Error creating student.');
    });

})
