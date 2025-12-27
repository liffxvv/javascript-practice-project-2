//задание 1


var age = +prompt("введите ваш возраст")

if (age <= 18) {
    alert("вы молоды, вам надо учиться")
} else if (age <= 50) {
    alert("вам надо работать")
} else if (age <= 59) {
    alert("вам скоро на пенсию")
} else if (age <= 100) {
    alert("вы пенсионер")
} else {
    alert("что-то пошло не так")
}



//задание 2

var time = +prompt("введите время от 0 до 23")

switch (time) {
    case 0:
        alert("0 часов ночи")
        break
    case 1:
        alert("1 час ночи")
        break
    case 2:
        alert("2 часа ночи")
        break
    case 3:
        alert("3 часа ночи")
        break
    case 4:
        alert("4 часа ночи")
        break
    case 5:
        alert("5 часов ночи")
        break
    case 6:
        alert("6 часов ночи")
        break
    case 7:
        alert("7 часов утра")
        break
    case 8:
        alert("8 часов утра")
        break
    case 9:
        alert("9 часов утра")
        break
    case 10:
        alert("10 часов утра")
        break
    case 11:
        alert("11 часов дня")
        break
    case 12:
        alert("12 часов дня")
        break
    case 13:
        alert("1 час дня")
        break
    case 14:
        alert("2 часа дня")
        break
    case 15:
        alert("3 часа дня")
        break
    case 16:
        alert("4 часа дня")
        break
    case 17:
        alert("5 часов дня")
        break
    case 18:
        alert("6 часов вечера")
        break
    case 19:
        alert("7 часов вечера")
        break
    case 20:
        alert("8 часов вечера")
        break
    case 21:
        alert("9 часов вечера")
        break
    case 22:
        alert("10 часов вечера")
        break
    case 23:
        alert("11 часов вечера")
        break
    default:
        alert("Ошибка")
}



// задание 3


var X = +prompt("введите первое число")

var Y = +prompt("введите второе число")

var Z = +prompt("введите третье число")

if(X < Y && X > Z || X < Z && X > Y) {
    alert("среднее число: " + X)
} else if(Y < X && Y > Z || Y < Z && Y > X) {
    alert("среднее число: " + Y)
} else if(Z < X && Z > Y || Z < Y && Z > X) {
    alert("среднее число: " + Z)
}  else {
    alert("ошибка, попробуйте ввести разные числа.")
}

