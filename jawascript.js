  /* function showName() {
    // Input field se value lena
    let name = document.getElementById('userName').value;
    // Display paragraph me value dikhana
    document.getElementById('displayName').innerText = "User's name is: " + name;  
   }*/

   /*var a = 10;
   var b = 20;
   if(a > b){
   alert("A is greater ");
   }  
   else{
    alert("B is greater ")
  }*/

   /*var a = confirm("Do you like our website ? ");
   if(a){
    alert("Thanks");
   }else{
    alert('Sorry');
   }*/

    /*var a = prompt("what's your name ? ");
    alert(a);
    document.write(a);*/
   //sort annd reverse
   document.write(" <b>sort and reverse method </b> <br>")
    var a=["areeba","rabia"," irshad","rubab"];
    document.write(a +"<br>")
    a.sort();
    document.write(a +  "<br>")
    document.write("<br>")
    var a=["areeba","rabia"," irshad","rubab"];
    document.write(a +"<br>")
    a.reverse();
    document.write(a +  "<br>")
   document.write("<br> ")
    //push and pop
    document.write(" <b>push and pop method </b> <br>") 
   var a=["areeba","rabia"," irshad","rubab"];
    document.write(a +"<br>")
    a.pop();
    document.write(a +  "<br>")

    document.write("<br>")
    var a=["areeba","rabia"," irshad","rubab"];
    document.write(a +"<br>")
    a.push("iqra");
    document.write(a +  "<br>")

    document.write("<br> ")
   //shift and unshift
   document.write(" <b>shift and unshift method </b> <br>")
    var a=["areeba","rabia"," irshad","rubab"];
    document.write(a +"<br>")
    a.shift("iqra");
    document.write(a +  "<br>")

    document.write("<br>  ")

    var a=["areeba","rabia"," irshad","rubab"];
    document.write(a +"<br>")
    a.unshift("iqra");
    document.write(a +  "<br>")

    document.write("<br>")
  //concat and join
  document.write(" <b>concat and join method </b> <br>")
    var a=["areeba","rabia"," irshad","rubab"];
    var b = a.concat("iqra","sidra","<br>")
    document.write(b);

    var a=["areeba","rabia"," irshad","rubab" ];
    var b = ["iqra","sidra" ,"<br>"]
    var c = a.concat(b);
    document.write(c);

    var a=[  " areeba","rabia"," irshad","rubab" ];
    var b = ["iqra","sidra"]
    var c = a.concat(b);
    document.write(c + "<br> <br>");
    var d = c.join(" ");
    document.write(d);
 //slice and splice
  document.write("<br> <br>")
   document.write(" <b>slice and splice method </b> <br>")
    var a=[  " areeba","rabia"," irshad","rubab" ];
    document.write(a + " <br>");
    var b = a.slice(1,2);
    document.write(b + "<br> <br>");

    var a=[  " areeba","rabia"," irshad","rubab" ];
    document.write(a + "<br>");
    a.splice(2,1,"neha","kiran");
    document.write(a + "<br> <br>");
  //isArray
  document.write(" <b>isArray method </b> <br>")
     var a=[  " areeba","rabia"," irshad","rubab" ];
    //var a = "rabia";
    document.write(a + "<br>");
    if (Array.isArray(a)){
      document.write("This is an array")
    }else{
      document.write("This is not an array ")
    }
    document.write("<br>")
   //inlude funtion
   document.write(" <b>include function method </b> <br>")
   var a=[  " areeba","rabia"," irshad","rubab" ];
   document.write(a + "<br>");
    var b = a.includes("rubab");
     document.write(b + "<br>")
    //some funtion
    document.write(" <b>some function method </b> <br>")
    var ages = [10,13,18,20];
    document.write(ages + "<br>")
    var b = ages.some(checkadult);
    document.write(b + "<br>")
    function checkadult(age){
      return age >= 18;
    }
     //every funtion
     document.write(" <b>every function method </b> <br>")
     var ages = [55,41,18,20];
     document.write(ages + "<br>")
     var b = ages.every(checkadult);
     document.write(b + "<br>")
     function checkadult(age){
       return age >= 18;
     }
      //find funtion
      document.write(" <b>find function method </b> <br>")
      var ages = [10,23,19,20];
      document.write(ages + "<br>")
      var b = ages.find(checkadult);
      document.write(b + "<br>")
      function checkadult(age){
        return age >= 18;
      }
       //findindex funtion
       document.write(" <b>findindex function method </b> <br>")
       var ages = [10,23,19,20];
       document.write(ages + "<br>")
       var b = ages.findIndex(checkadult);
       document.write(b + "<br>")
       function checkadult(age){
         return age >= 18;
       }
       //Array filter funtion
       document.write(" <b>Array filter function method </b> <br>")
       var ages = [10,23,19,20];
       document.write(ages + "<br>")
       var b = ages.filter(checkadult);
       document.write(b + "<br>")
       function checkadult(age){
         return age >= 18;
       }
  //tostring funtion
  document.write(" <b>toString function method </b> <br>")
  var a=[  " areeba","rabia"," irshad","rubab" ];
  a.toString();
   document.write(a +"<br>");
  //fill function
  document.write(" <b>fill function method </b> <br>")
  var a=[  " areeba","rabia"," irshad","rubab" ];
  a.fill("ahmad");
   document.write(a + "<br>");
     //foreach  loop funtion
  document.write(" <b>forEach loop method </b> <br>")
  var a=[  " areeba","rabia"," irshad","rubab" ];
  a.forEach(function(value, index){
    document.write(index + " : " + value + "<br>")
  });
  //object
  document.write(" <b>object </b> <br>")
   var a = {
    fname : 'Irshad',
    lname : 'Ahmad',
    age : 18,
    email : 'ahmad@786gmail.com',
    favMovies : ['Dhoom','Sholay','Hum'] ,
    salary : function (){
      return 25000;
    },
    fullname : function(){
      return this.fname + " " + this.lname; 
    }
   }
   document.write(a.fullname() + "<br>");

   var person = new Object();
    person.firstName = 'irshad';
    person.lastName = 'ahmad';
    age = 25;
    document.write(person.firstName);
  // Array and object
    document.write("<b>Array & object </b> <br>")
    var student = [
      {name : 'ahmad ',age : 17, },
      {name : 'Ali ',age : 19, },
      {name : 'Ahsan ',age : 20, },
  ];
   for (var a = 0;a<student.length;a++){
    document.write(student[a].name + "    "+ student[a].age + "<br>");
   }
 //for in loop 
   document.write("<b>for in loop </b> <br>")
   var a = {
    name : 'irshad',
    age : 18,
    email: "ahmad@768gmail.com"
   };
   for (var key in a){
    document.write(key + " : " + a[key] + "<br>")
   }
    //map method
    // document.write("<b>map method </b> <br>")
    // var a = [11,2,4,6];
    // var b = a.map(test);
    // document.write(b);
    // function test(x){
    //   return x*10;
    // }
    document.write("<b>map method object in Array </b> <br>")
    var ary = [
      {name : 'ahmad ',age : 17, },
      {name : 'Ali ',age : 19, },
      {name : 'Ahsan ',age : 20, },
  ];
  var b = ary.map(test);
  document.write(b);
  function test(x){
  return x.name + "   " + x.age + "<br>";
  }
  //string methods
  document.write("<b> <h1> string methods  </h1> </b>")
  //lenght propert
  document.write("<b> (1) length </b> <br>")
  var str = "Javascript is a Great Language";
  var a = str.length;
  document.write(a + " <br>");
   //to  lowercase property
   document.write("<b> (2) toLowerCase </b> <br>")
   var str = "Javascript is a Great Language";
   var a = str.toLowerCase();
   document.write(a + "<br>");
     //to  uppercase property
     document.write("<b> (3) toUpperCase </b> <br>")
     var str = "Javascript is a Great Language";
     var a = str.toUpperCase();
     document.write(a + "<br>");
      //includes property
      document.write("<b> (4) includes </b> <br>")
      var str = "Javascript is a GREAT Language";
    var a = str.includes("is");
      document.write(a + "<br>");
       //startsWith property
       document.write("<b> (5) startswith </b> <br>")
       var str = "Javascript is a GREAT Language";
       var a = str.startsWith("Javascript");
       document.write(a + "<br>");
         //endsWith property
         document.write("<b> (6) endswith </b> <br>")
         var str = "Javascript is a GREAT Language";
         var a = str.endsWith("age");
         document.write(a + "<br>");
     //search property
     document.write("<b> (7) search function </b> <br>")
     var str = "Javascript is a GREAT Language";
    var a = str.search("age");
     document.write(a + "<br>");
      //match property
      document.write("<b> (8) match function </b> <br>")
      var str = "Javascript is a GREAT is Language";
     var a = str.match(/is/g);
      document.write(a + "<br>");
     // indexof property
     document.write("<b> (9) indexof function </b> <br>")
     var str = "Javascript is a GREAT is Language";
     var a = str.indexOf("is");
    document.write(a + "<br>");
    //lastIndexOf property
    document.write("<b> (10) lastIndexOf function </b> <br>")
    var str = "Javascript is a GREAT is Language";
    var a = str.lastIndexOf("is");
    document.write(a + "<br>");
   //replace property
   document.write("<b> (11) replace function </b> <br>")
   var str = "Javascript is a GREAT is Language";
   var a = str.replace("Javascript" , "PHP");
   document.write(a + "<br>");
   //trim property
   document.write("<b> (12) trim function </b> <br>")
   var str = "        Javascript is a GREAT is Language";
   var a = str.trim();
   document.write(a + "<br>");
   //charAt property
   document.write("<b> (13) charAt function </b> <br>")
   var str = "Javascript is a GREAT is Language";
   var a = str.charAt(22);
   document.write(a + "<br>");
      //charCodeAt property
      document.write("<b> (14) charCodeAt function </b> <br>")
      var str = "Javascript is a GREAT is Language";
      var a = str.charCodeAt(1);
      document.write(a + "<br>");
      //fromCharCode property
      document.write("<b> (15) fromCharCode function </b> <br>")
      var str = "Javascript is a GREAT is Language";
      var a = String.fromCharCode(65)
      document.write(a + "<br>");
    //concat property
    document.write("<b> (16)concat function </b> <br>")
    var str = "Javascript is a GREAT is Language";
    var str2 = "Hello";
    var a = str.concat(str2);
    document.write(a + "<br>");
     //split property
     document.write("<b> (17)split function </b> <br>")
     var str = "Javascript is a GREAT is Language";
     var a = str.split(" ");
     document.write(a + "<br>");
       //repeat property
       document.write("<b> (18)repeat function </b> <br>")
       var str = "Javascript is a GREAT is Language" + " . " ;
       var a = str.repeat(3);
       document.write(a  + "<br>");
      //slice property
      document.write("<b> (19)slice function </b> <br>")
      var str = "Javascript is a GREAT is Language" + " . " ;
      var a = str.slice(3);
      document.write(a  + "<br>");
      //substring property
      document.write("<b> (20)substring function </b> <br>")
      var str = "Javascript is a GREAT is Language" + " . " ;
      var a = str.substring(3,5);
      document.write(a  + "<br>");
        //tostring property
    document.write("<b> (21)tostring function </b> <br>")
    // var str = "Javascript is a GREAT is Language" + " . " ;
    var str = 50;
    var a = str.toString();
    document.write(a  + "20 " +"<br>");
     //valueOf property
     document.write("<b> (22) valueOf function </b> <br>")
     var str = "Javascript is a GREAT is Language" + " . " ;
     var a = str.valueOf();
     document.write(a)

     //Number Methods
     document.write("<b> <h1> Number  Methods  </h1> </b>")
     document.write("<b> (1) Number function </b> <br>")
     var a = "99" ;
     var num  = Number(a);
     document.write(num + 10 + "<br>")
    //parseInt Methods
    document.write("<b> (2) parseInt function </b> <br>")
    var a = "99" ;
    var num  = parseInt(a);
    document.write(num + 10 +"<br>")
      //parseFloat Methods
      document.write("<b> (3) parseFloat function </b> <br>")
      var a = "99.33" ;
      var num  = parseFloat(a);
      document.write(num + "<br>")
     //isFinite Methods
     document.write("<b> (4)isFinite function </b> <br>")
     var a = "hello";
     var num  = isFinite(a);
     document.write(num + "<br>")
      //isinteger Methods
      document.write("<b> (5)isInteger function </b> <br>")
      var a = 100;
      var num  =Number.isInteger(a);
      document.write(num + "<br>")
      //toFixed Methods
      document.write("<b> (6)toFixed function </b> <br>")
     var a = 5.56789;
     var num  =a.toFixed(3);
     document.write(num + "<br>")
      //toPrecision Methods
      document.write("<b> (7)toPrecision function </b> <br>")
      var a = 5.56789;
      var num  =a.toPrecision(2);
      document.write(num + "<br>")
      //Math Methods
      document.write("<b> <h1> Math  Methods  </h1> </b>")
   //ceil Methods  
    document.write("<b> (1)ceil function </b> <br>")
    var a = Math.ceil(1.45);
    document.write(a + "<br> ");
    //floor Methods  
    document.write("<b> (2)floor function </b> <br>")
    var a = Math.floor(1.45);
    document.write(a + "<br> ");
    //round Methods  
    document.write("<b> (3)round function </b> <br>")
    var a = Math.round(1.45);
    document.write(a + "<br> ");
    //trunc Methods  
    document.write("<b> (4)trunc function </b> <br>")
    var a = Math.trunc(2.45);
    document.write(a + "<br> ");
    //Max Methods  
    document.write("<b> (5)Max function </b> <br>")
    var a = Math.max(1,2,34,5,7);
    document.write(a + "<br> ");
    //Min Methods  
    document.write("<b> (6)Min function </b> <br>")
    var a = Math.min(1,2,34,5,7);
    document.write(a + "<br> ");
    //sqrt Methods  
    document.write("<b> (7)sqrt function </b> <br>")
    // var a = Math.cbrt(125);
    var a = Math.sqrt(64); 
    document.write(a + "<br> ");
   //pow Methods  
   document.write("<b> (8)pow function </b> <br>")
   var a = Math.pow(2,3); 
   document.write(a + "<br> ");
      //random Methods  
   document.write("<b> (9)random function </b> <br>")
   var a =Math.floor (Math.random()*10)+ 1; 
   document.write(a + "<br> ");
  //abs Methods  
   document.write("<b> (10)abs function </b> <br>")
   var a =Math.abs(5.25); 
   document.write(a + "<br> ");
   //Pi Methods  
   document.write("<b> (11)PI function </b> <br>")
   var a =Math.PI; 
   document.write(a + "<br> ");
   //Date Methods
   document.write("<b> <h1> Date  Methods  </h1> </b>")
   //date Methods  
  document.write("<b> (1)stringDate function </b> <br>")
      var now = new Date();
      document.write(now.toDateString() + "<br> ");
    //getdate Methods  
    document.write("<b> (2)getDate function </b> <br>")
    var now = new Date();
    document.write(now.getDate() + "<br> ");
  //getdate Methods  
  document.write("<b> (3)getfullyear function </b> <br>")
  var now = new Date();
  document.write(now.getFullYear() + "<br> ");
    //getmonth Methods  
    document.write("<b> (4)getmonth function </b> <br>")
    var now = new Date();
    document.write(now.getMonth() + "<br> ");
      //getday Methods  
  document.write("<b> (5)getday function </b> <br>")
  var now = new Date('january 12 2006');
  document.write(now.getDay() + "<br> ");
       //gethours Methods  
  document.write("<b> (6)gethours function </b> <br>")
  var now = new Date();
  document.write(now.getHours() + "<br> ");
       //getmintues Methods  
  document.write("<b> (7)getminutes function </b> <br>")
  var now = new Date();
  document.write(now.getMinutes() + "<br> ");
       //getseconds Methods  
  document.write("<b> (8)getsecond function </b> <br>")
  var now = new Date();
  document.write(now.getSeconds() + "<br> ");
       //getmiliseconds Methods  
  document.write("<b> (9)getmilisecond function </b> <br>")
  var now = new Date();
  document.write(now.getMilliseconds() + "<br> ");
     //setDate Methods  
     document.write("<b> (10)setDate function </b> <br>")
     var now = new Date();
     now.setDate(20);
     document.write(now + "<br> ");
      //setfullyear Methods  
      document.write("<b> (11)setfullyear function </b> <br>")
      var now = new Date();
      now.setFullYear(2020);
      document.write(now + "<br> ");
      //setfullyear Methods  
      document.write("<b> (12)setmonth function </b> <br>")
      var now = new Date();
      now.setMonth(2020);
      document.write(now + "<br> ");
   //sethours Methods  
   document.write("<b> (13)sethours function </b> <br>")
   var now = new Date();
   now.setHours(14);
   document.write(now + "<br> ");
   //date Methods  
   document.write("<b> (14)date function </b> <br>")
   var now = new Date();
   document.write(now.getDate() +"/" + now.getMonth() + "/" + now.getFullYear() + "<br> ");
  // addeventlistener method
  document.getElementById("div").addEventListener("mouseenter",abc);
  document.getElementById("div").addEventListener("click",function(){
    this.style.border = "10px solid red";
  });
   function abc(){
    document.getElementById("div").style.background = "green";
  }
   // remove mid element from array
   document.write("<b>Remove mid element from Array </b><br>")
  let arr = [1, 2, 3, 4, 5, 6];
  let midIndex = Math.floor(arr.length / 2) - 1;

   arr.splice(midIndex, 1);

   document.write(arr); // Output: [1, 2, 3, 5, 6]


   
   let multiply = (a, b) => {
  let product = a * b;
  return product;
  }
  document.write(multiply(3, 4)); // Output: 12