
const timeButton = document.getElementById(`timeButton`);


timeButton.onclick = function () {
    const d = new Date();

    const space = `<p>${d}</p>`;

    console.log(space);

    document.querySelector(`.button`).innerHTML = space;


}
