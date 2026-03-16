const display = document.getElementById('display');
const buttons = document.querySelectorAll('.buttons button');

let current = '';
let memory = 0;

buttons.forEach(btn => {
btn.addEventListener('click', () => {
const value = btn.textContent;

 switch (value) {
case 'C':
current = '';
break;

 case 'DEL':
current = current.slice(0, -1);
 break;

case '=':
try {
const expression = current
.replace("x", '*')
.replace("÷", '/')
 .replace("π", Math.PI)
.replace("e", Math.E);
current = eval(expression);
 } catch {
 current = 'خطأ';
 }
break;



      case '(-)':
        if (current.startsWith('-')) {
          current = current.slice(1);
        } else {
          current = '-' + current;
        }
        break;

      case '.':
        if (!current.includes('.')) {
          current += '.';
        }
        break;
case'Ans':
current+=memory;
break;

      default:
        current += value;
    }

    display.textContent = current || '0';
  });
});


