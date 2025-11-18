function button(){
  let input = document.querySelector('.Input');
  let output = document.querySelector('.Output');
  input = input.value; 

  if (output !== ""){
    console.log("already clicked");
  } else {
    output = (new Date().getFullYear()) - (new Date(input).getFullYear());
    output = Math.floor(output);
    document.querySelector('.Output').innerHTML = `You are ${output} years old!`;
  }
    }


