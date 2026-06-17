enum Colors {
    green = '#ADFF2F',
    blue = '#ADD8E6',
    white = '#FFFFFF',
}

const name1: string = 'Олег';
const age1: number = 29;

const name2: string = 'Марина';
const age2: number = 20;

// const hobbi: string = 'фотографія';
// const experience: number = 20

const startButton = document.querySelector(
    '#scriptStartButton',
) as HTMLButtonElement;

const resultDiv = document.querySelector('#resultDiv') as HTMLDivElement;
const select = document.querySelector('#selectColor') as HTMLSelectElement;
const inputHobbi = document.querySelector('#inputHobbi') as HTMLInputElement;
const inputExperience = document.querySelector(
    '#inputExperience',
) as HTMLInputElement;

select.addEventListener('change', (event) => {
    const target = event.target as HTMLSelectElement;
    const selectedColor = target.value;

    document.body.style.backgroundColor = selectedColor;
});

startButton.addEventListener('click', (event) => {
    resultDiv.innerHTML = '';

    const hobbiValue = inputHobbi.value;
    const experienceValue = Number(inputExperience.value);

    printTextInDiv(name1, age1, hobbiValue, experienceValue);

    renderColorsList();
});

function hello(name: string, age: number, hobbi: string, experience: number) {
    let textExperiense: string;

    if (experience >= 5) {
        textExperiense = `Вау, ти справжній експерт у ${hobbi}!`;
    } else if (experience >= 1 && experience <= 5) {
        textExperiense = `Чудово, ти вже маєш досвід у ${hobbi}.`;
    } else {
        textExperiense = `Все попереду! Починати нове хобі — це цікаво.`;
    }

    return `Привіт, ${name}, твій вік: ${age}. Твоє хобі — ${hobbi}. ${textExperiense}`;
}

function printTextInDiv(
    name: string,
    age: number,
    hobbi: string,
    experience: number,
) {
    const text = hello(name, age, hobbi, experience);
    const p = document.createElement('p');
    p.textContent = text;
    resultDiv.appendChild(p);
}

function renderColorsList(): void {
    const colorsArray = Object.values(Colors);

    const ul = document.createElement('ul');

    for (const colorValue of colorsArray) {
        const li = document.createElement('li');
        li.textContent = `Колір з Enum: ${colorValue}`;
        ul.appendChild(li);
    }

    resultDiv.appendChild(ul);
}
