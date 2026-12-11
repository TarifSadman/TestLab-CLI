function calculateGCD(num1, num2) {
    if (num1 < 1 || num2 < 1) {
        return 0;
    }
    var gcd = 1;
    for (var i = 0; i <= num1 && i <= num2; i++) {
        if (num1 % i == 0 && num2 % i == 0) {
            gcd = i;
        }
    }
    return gcd;
}

function getUniqeNumbers(arrayOfNum1, arrayOfNum2) {
    var all = arrayOfNum1.concat(arrayOfNum2);
    var listOfUnique = [];
    var indexToRemove = [];
    for (var i = 0; i < all.length; i++) {
        var itemIndex = listOfUnique.indexOf(all[i]);
        if (itemIndex == -1) {
            listOfUnique.push(all[i]);
        } else {
            indexToRemove.push(itemIndex);
        }
    }
    var result = [];
    for (var j = 0; j < listOfUnique.length; j++) {
        if (indexToRemove.indexOf(j) == -1) {
            result.push(listOfUnique[j]);
        }
    }
    return result;
}

function getGCD(num1, num2) {
    // divisors1 = [];
    // for (var i = 1; i <= Math.ceil(Math.sqrt(num1)); i++) {
    //     if (num1 % i == 0) {
    //         divisors1.push(i);
    //         divisors1.push(num1 / i);
    //     }
    // }

    // divisors2 = [];
    // for (var i = 1; i <= Math.ceil(Math.sqrt(num2)); i++) {
    //     if (num2 % i == 0) {
    //         divisors2.push(i);
    //         divisors2.push(num2 / i);
    //     }
    // }

    console.log(divisors1, divisors2);
    var divisorsToLoopThrough = divisors1.length > divisors2.length ? divisors2 : divisors1;
    var anotherOne = divisors1.length < divisors2.length ? divisors2 : divisors1;
    var commonDivisors = [];
    for (var i = 0; i < divisorsToLoopThrough; ) {
        var indexToAnotherOne = anotherOne.indexOf(divisorsToLoopThrough[i]);
        if (indexToAnotherOne != -1) {
            commonDivisors.push(divisorsToLoopThrough[i]);
        }
        divisorsToLoopThrough.splice(i, 1);
        anotherOne.splice(indexToAnotherOne, 1);
    }
    console.log(commonDivisors);
    var result = 1;
    for (var i = 0; i < commonDivisors.length; i++) {
        result *= commonDivisors[i];
    }
    return result;
}
