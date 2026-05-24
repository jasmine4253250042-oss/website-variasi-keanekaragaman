function cekQuiz(){

  let score = 0;

  if(document.querySelector('input[name="q1"]:checked')?.value === "b"){
    score++;
  }

  if(document.querySelector('input[name="q2"]:checked')?.value === "a"){
    score++;
  }

  if(document.querySelector('input[name="q3"]:checked')?.value === "b"){
    score++;
  }

  document.getElementById("hasil").innerHTML =
  "Nilai Kamu : " + (score * 100/3).toFixed(0);

}