// let heading = document.querySelector("#title");

// heading.innerHTML = "leraning Dom";
// heading.style.color = "red";

// let para = document.querySelectorAll(".info");

// for(let p of para){
// p.style.backgroundColor = "yellow";
// }

// let btn = document.querySelector("#btn");

// btn.innerHTML = "Submit";

// let btn = document.querySelectorAll("button");

// for(let b of btn){
//     b.style.backgroundColor = "blue";
//     b.style.color = "white";
// }

// //

// let img = document.querySelector("#photo");

// // Get attribute
// console.log(img.getAttribute("src"));

// // Change attribute
// img.setAttribute("src", "new.jpg");

// // Remove attribute
// img.removeAttribute("alt");

// // Check attribute
// console.log(img.hasAttribute("alt"));

// let link = document.querySelector("#link");

// console.log(link.getAttribute("href"));

// link.setAttribute("href", "https://github.com");


// link.innerHTML = "github";

// let inp = document.querySelector("#username");

// inp.setAttribute("placeholder","Enter your name");

// inp.setAttribute("type", "password");

// let title = document.querySelector("#title");

// title.classList.add("red");
// title.classList.remove("heading");
// console.log(title.classList.contains("red"));
// title.classList.toggle("red");
// console.log(title.classList.contains("red"));

// let para = document.querySelector("p");

// let parent = para.parentElement;

// parent.style.backgroundColor = "pink";

// let heading = para.previousElementSibling;
// heading.innerHTML = "Javascript DOM";

// let btn = para.nextElementSibling;

// btn.style.backgroundColor = "green";


// console.log(parent.childElementCount);
// console.log(parent.children);


// let ul  = document.querySelector("ul");

// let li1 = document.createElement("li");
  
// li1.innerText = "JavaScript";

// ul.appendChild(li1);

// let li2 = document.createElement("li");
// li2.innerText = "Web Development";
// ul.prepend(li2);

// let heading = document.querySelector("h1");


// let btn = document.querySelector("button");
// btn.onclick = function(){
//  heading.innerHTML = "Learning DOM Events";
// heading.style.color = "blue";
// btn.style.backgroundColor = "green"
// };

// let heading = document.querySelector("h1");
// let btn = document.querySelector("button");

// btn.addEventListener("click", function(){
//     heading.innerHTML = "JavaScript is Fun";
//     heading.style.color = "purple";
//     btn.style.backgroundColor = "yellow";
//     console.log("Button Clicked");
    
// })

// let btn = document.querySelectorAll("button");

// for(let b of btn){
// b.addEventListener("click", function(){
//     console.log(" button clicked");
//           b.style.backgroundColor = "green";
    
// })
// }

// let para = document.querySelectorAll("p");

// for(let p of para){
//     p.addEventListener("click", function(){
//         p.style.backgroundColor = "red";
//         console.log("clicked");
        
//     })
// }


// let body = document.querySelectorAll("h1, p , button");

// for(let i of body){
//     i.addEventListener("click", function(){
//         this.style.backgroundColor = "yellow";
//         console.log(this.innerText);
        
//     })
// }

// let inp = document.querySelector("input");

// inp.addEventListener("keydown", function(event){
//     console.log(event.key);
    
// })
// inp.addEventListener("keyup", function(){
//     console.log("Key released");
    
// })

// inp.addEventListener("keydown", function(){
//     console.log("Key pressed");
    
// })

// inp.addEventListener("keyup", function(e){
//     console.log(e.key);
    
// })

// let form = document.querySelector("form");
// let h1 = document.querySelector("h1");

// form.addEventListener("submit", function(event){
//     event.preventDefault();
//     h1.style.color = "green";
//     h1.innerHTML= "Registration successful";
// })

// let form = document.querySelector("form");
// let inp = document.querySelectorAll("input");
// let h1 = document.querySelector("h1");
// form.addEventListener("submit",function(e){
//     e.preventDefault();
//     for(let i of inp){
//     console.log(i.value);
//     }
//     h1.innerHTML = "Welcome " + inp[0].value;
   
//     for(let i of inp ){
//         i.value = " ";
//     }
// })

// let form = document.querySelector("form");
// let inp = document.querySelector("input");
// let h2 = document.querySelector("h2");

// form.addEventListener("submit", function(e){
//     e.preventDefault();
//       h2.innerHTML = inp.value;
//       console.log(inp.value);

//       inp.value = " ";
      
// })


// let inp = document.querySelector("input");

// let h2 = document.querySelector("h2");

// inp.addEventListener("input", function(){
//     h2.innerHTML = inp.value;
//     h2.style.color = "blue";

// })
// inp.addEventListener("change", function(){
//     console.log("Editing completed");
    
// })

// let btn = document.querySelector("button");

// btn.addEventListener("mouseenter",function(){
//     btn.style.backgroundColor = "green";
// })
// btn.addEventListener("mouseleave",function(){
//     btn.style.backgroundColor = "white";
// })

// btn.addEventListener("dblclick",function(){
//   console.log("Double clicked");
  
// })