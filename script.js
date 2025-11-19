function checkEligibility(){
    let age = parseFloat(prompt('What is your age?'))
    let programmingLanguage = prompt('What programming language do you know?')

if(age >=18 && programmingLanguage.toLowerCase() === "javascript"){
  alert("You're eligible to apply! Welcome JavaScript Developer!");
} else if(age <18){
  alert('You must be at least 18');
} else{
  alert('We are only hiring JavaScript developers at the moment')
}
}