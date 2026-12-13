
var replaceDigits = function(s) {
    let result = "";

    for (let i = 0; i < s.length; i++) {
        if (i % 2 === 0) {
            result += s[i];
        } else {
            let shift = Number(s[i]);
            let charCode = s.charCodeAt(i - 1) + shift;

            result += String.fromCharCode(charCode);
        }
    }

    return result;
};
