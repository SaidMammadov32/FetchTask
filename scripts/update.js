const urlParms = new URLSearchParams(window.location.search);
const studentId = urlParms.get('id');

const form = document.getElementById('updateForm');

const nameInput = document.getElementById('name');
const surnameInput = document.getElementById('surname');
const fatherNameInput = document.getElementById('fatherName');
const ageInput = document.getElementById('age');
const gradeInput = document.getElementById('grade');
const bioInput = document.getElementById('bio');
const photoInput = document.getElementById('profilophoto');
const existImage = document.getElementById('existImage');

fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${studentId}`)
    .then(response => response.json())
    .then(data =>
    {
        nameInput.value = data.name;
        surnameInput.value = data.surname;
        fatherNameInput.value = data.fatherName;
        ageInput.value = data.age;
        gradeInput.value = data.grade;
        bioInput.value = data.bio;
        photoInput.value = data.profilePhoto;

        existImage.src = data.profilePhoto;
    });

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

    fetch(`http://gadimovsabir-001-site9.mtempurl.com/api/Students/${studentId}`, {
        method: 'PUT',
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
    }).then(res =>
    {
        if (res.ok)
        {
            window.location.href = "/FetchTask/index.html";
        }
    })
})