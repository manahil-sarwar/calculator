let input = document.getElementById('inputbox');
let buttons = document.querySelectorAll('button');
let string = "";
let arr = Array.from(buttons);
isResultShown =false;
arr.forEach(button => {
    button.addEventListener('click', (e) => {
        if (e.target.innerHTML == '=') {
            try {
                string = eval(string);
            } catch {
                string = "Error";
            }
            input.value = string;
            isResultShown = true;
        } else if (e.target.innerHTML == 'AC') {
            string = '';
            input.value = string;
            isResultShown = true;
        } else if (e.target.innerHTML == 'DEL') {
            string = string.substring(0, string.length - 1);
            isResultShown = false;
            input.value = string;
        }  else {
            if (isResultShown) {
                string = '';
                isResultShown = false;
            }
            string += e.target.innerHTML;
            input.value = string;
        }
    });
});
