var Colors;
(function (Colors) {
    Colors["green"] = "#ADFF2F";
    Colors["blue"] = "#ADD8E6";
    Colors["white"] = "#FFFFFF";
})(Colors || (Colors = {}));
var name1 = 'Олег';
var age1 = 29;
var name2 = 'Марина';
var age2 = 20;
// const hobbi: string = 'фотографія';
// const experience: number = 20
var startButton = document.querySelector('#scriptStartButton');
var resultDiv = document.querySelector('#resultDiv');
var select = document.querySelector('#selectColor');
var inputHobbi = document.querySelector('#inputHobbi');
var inputExperience = document.querySelector('#inputExperience');
select.addEventListener('change', function (event) {
    var target = event.target;
    var selectedColor = target.value;
    document.body.style.backgroundColor = selectedColor;
});
startButton.addEventListener('click', function (event) {
    resultDiv.innerHTML = '';
    var hobbiValue = inputHobbi.value;
    var experienceValue = Number(inputExperience.value);
    printTextInDiv(name1, age1, hobbiValue, experienceValue);
    renderColorsList();
});
function hello(name, age, hobbi, experience) {
    var textExperiense;
    if (experience >= 5) {
        textExperiense = "\u0412\u0430\u0443, \u0442\u0438 \u0441\u043F\u0440\u0430\u0432\u0436\u043D\u0456\u0439 \u0435\u043A\u0441\u043F\u0435\u0440\u0442 \u0443 ".concat(hobbi, "!");
    }
    else if (experience >= 1 && experience <= 5) {
        textExperiense = "\u0427\u0443\u0434\u043E\u0432\u043E, \u0442\u0438 \u0432\u0436\u0435 \u043C\u0430\u0454\u0448 \u0434\u043E\u0441\u0432\u0456\u0434 \u0443 ".concat(hobbi, ".");
    }
    else {
        textExperiense = "\u0412\u0441\u0435 \u043F\u043E\u043F\u0435\u0440\u0435\u0434\u0443! \u041F\u043E\u0447\u0438\u043D\u0430\u0442\u0438 \u043D\u043E\u0432\u0435 \u0445\u043E\u0431\u0456 \u2014 \u0446\u0435 \u0446\u0456\u043A\u0430\u0432\u043E.";
    }
    return "\u041F\u0440\u0438\u0432\u0456\u0442, ".concat(name, ", \u0442\u0432\u0456\u0439 \u0432\u0456\u043A: ").concat(age, ". \u0422\u0432\u043E\u0454 \u0445\u043E\u0431\u0456 \u2014 ").concat(hobbi, ". ").concat(textExperiense);
}
function printTextInDiv(name, age, hobbi, experience) {
    var text = hello(name, age, hobbi, experience);
    var p = document.createElement('p');
    p.textContent = text;
    resultDiv.appendChild(p);
}
function renderColorsList() {
    var colorsArray = Object.values(Colors);
    var ul = document.createElement('ul');
    for (var _i = 0, colorsArray_1 = colorsArray; _i < colorsArray_1.length; _i++) {
        var colorValue = colorsArray_1[_i];
        var li = document.createElement('li');
        li.textContent = "\u041A\u043E\u043B\u0456\u0440 \u0437 Enum: ".concat(colorValue);
        ul.appendChild(li);
    }
    resultDiv.appendChild(ul);
}
