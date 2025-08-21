   var istatus = document.querySelector(" h5");
  var btn = document.querySelector("button");
  var check = 0;
  btn.addEventListener("click", function(){
  if(check==0){
    istatus.innerHTML = "Friends";
    istatus.style.color = "green";
    btn.innerHTML = "Remove Friend ";
    check = 1;
  }else{
    istatus.innerHTML = "Stranger";
    istatus.style.color = "red";
    btn.innerHTML = "Add Friend ";
    check = 0;
  }
  
 });
 var car = document.querySelector(".card");
 var love = document.querySelector(".card i");
 
 car.addEventListener("dblclick", function() {
     love.style.transform = "translate(-50%, -50%) scale(1.5)";
     love.style.opacity = "1";
     setTimeout(function() {
         love.style.opacity = "0.8";
     }, 1000);
     setTimeout(function() {
         love.style.transform = "translate(-50%, -50%) scale(1)";
     }, 2000);
 });
 
   





