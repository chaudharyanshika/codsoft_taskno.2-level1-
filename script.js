const display=document.querySelector('.calculator-display');
const buttons=document.querySelector('.calculator-buttons');


let firstOperand='';
let operator='';
let secondOperand='';
let shouldResetDisplay= false;

buttons.addEventListener('click',(e) =>{
    if (!e.target.matches('button')) return;

    const key = e.target;
    const keyValue = key.textContent;
    const action = key . dataset.action;

    if (action === 'clear'){
        display.value='';
        firstOperand = '';
        operator = '';
        secondOperand = '';
        shouldResetDisplay = false;
    }else if (action === 'decimal') {
        if (!display.value.includes('.')){
            display.value += '.';
        }
    } else if (action === 'calculate') {
        if (firstOperand && operator && display.value) {
            secondOperand = display.value;
            display.value = calculate( firstOperand,operator,secondOperand);
            firstOperand = display.value;
            operator = '';
            secondOperand ='';
            shouldResetDisplay =true;
        }
    } else if (key.classList.contains('operator') ) {
        if (firstOperand && operator && display.value && !shouldResetDisplay) {
            secondOperand= display.value;
            display.value = calculate (firstOperand,operator,secondOperand);
            firstOperand = display.value;
        }else if (!firstOperand) {
            firstOperand = display.value;
        }
        operator = action;
        shouldResetDisplay = true;
    } else {//number input
        if(display.value === '0' || shouldResetDisplay){
            display.value = keyValue;
            shouldResetDisplay = false;
        } else{
            display.value += keyValue;
        }
    }    
});    

function calculate(n1, operator, n2){
    let result = 0;
    const num1 = parseFloat(n1);
    const num2 = parseFloat(n2);

    if(operator === 'add'){
        result = num1 + num2;
    } else if (operator === 'subtract'){
        result = num1 - num2;
    } else if (operator === 'multiply'){
        result = num1 *num2;
    } else if (operator === 'divide'){
        result = num1/num2;
    }
    return result;
}
