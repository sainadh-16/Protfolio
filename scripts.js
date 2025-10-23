// let Num= prompt("enter a message:");
  
//   if(Num %5 ===0)
//   {
    
// console.log(Num,"is multiple if 5");
//   } else {
    
//     console.log(Num,"is not a multiple if 5");

//   }
//  let score=prompt("ente your score:");

//  if(score === 91 &&  score === 100){
   
//  } else if(score === 91 &&  score === 100)


// 
// let str="laptop";
//   for(let i of str){
//     console.log("i=",i);
  
//   }
  
//    let college= {
//          branch :"CSE",
//          department:"cse-c"

//    };
//    for(let key in college){
//     console.log("key=",key,"value=",college[key]);
//    }
//  for(let i=1;i<=100;i++){
//     if(i%2===0){  
//         console.log("i is even=",i);
//     }
//  }
// //practise no 2 28-9-25
//  let gameNum = 4;
//  let userNum = prompt("guesss the number:");
//  while(userNum != gameNum){
//     userNum = prompt("you enterd the wrong  number,guess it agian:");
    
//  }
//  console.log("NUMBER GUSSED IS CORRECT");
// ---template string ---
//  let std= {
//     sub:"maths",
//     score:98,
//  };
  
//  console.log("the sub:",std.sub,"the score:",std.score,"marks");
// so to avoid keeping strings again and again we templtestrigs in this way
//      let std= {
//     sub:"maths",
//     score:98,
//  };

//  let res=`the sub ${std.sub} is ${std.score} marks `;
//  console.log(res);

// let str = "Assv        sai";
// let Newstr=str.trim();
// console.log(Newstr)
//  let str1="AS";
//  let str2="SV";
//  let Newstr=str1.concat(str2);
//  console.log(Newstr);
// ---- replace---
//  let str="chaos";
// let res= str.replaceAll("hello");
// console.log(res);

// ---example of strings--- 11-10-25
// let str=prompt("enter your name");
// let Newstr="@"+str+str.length;
// console.log(Newstr);

//---ARRAYS---

// let marks =[87,93,45,67,89,23,43,100];
// let sum = 0;

// for(let val of marks){
//     sum =sum+val;
// }
//  let avg =sum/marks.length;

// console.log(`the avg marks = ${avg}`);
//ex-2
//   let items =[100,234,567,322,456,345];
//   for(let i=0;i<items.length;i++){

//  let offer = items[i]/ 10;
//  items[i]= items[i] - offer;
//   }
//   console.log(items);
//----methods-----
// let companies = ["Google","Microsoft","Samsung","uber","IBM"];

// companies.push("amazon");


// Arrow fuction---

// function mul(a,b) {
//     return a*b;
// }

// const val= (a,b)=>{
//     console.log(a*b);
// };

// function Vowels(str){
//     let count=0;
//     for(const char of str )
//     {
//         if(char==="a"|| char==="i" ||char==="e"|| char==="o"||char==="u"){
//             count++
//         }
//     }
//     return count;
// }

// Scroll Animations for Projects and Skills
window.addEventListener('scroll', function () {
  const projects = document.querySelectorAll('#projects .project');
  const skills = document.querySelectorAll('#skills ul li');
  
  function revealOnScroll(elements) {
      const triggerBottom = window.innerHeight * 0.85;

      elements.forEach(element => {
          const elementTop = element.getBoundingClientRect().top;
          if (elementTop < triggerBottom) {
              element.classList.add('visible');
          }
      });
  }

  revealOnScroll(projects);
  revealOnScroll(skills);
});

// Hover effect for project cards
const projectCards = document.querySelectorAll('.project');

projectCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
      card.style.transform = 'scale(1.05)';
      card.style.transition = 'transform 0.3s ease-in-out';
  });

  card.addEventListener('mouseleave', () => {
      card.style.transform = 'scale(1)';
  });
});

// Hover effect for navigation links
const navLinks = document.querySelectorAll('nav ul li a');

navLinks.forEach(link => {
  link.addEventListener('mouseenter', () => {
      link.style.color = '#ffd700';
      link.style.transition = 'color 0.3s ease-in-out';
  });

  link.addEventListener('mouseleave', () => {
      link.style.color = '#fff';
  });
});

// Hover effect for about details
const aboutDetails = document.querySelectorAll('.about-details li');

aboutDetails.forEach(detail => {
  detail.addEventListener('mouseenter', () => {
      detail.style.transform = 'scale(1.05)';
      detail.style.transition = 'transform 0.3s ease-in-out';
  });

  detail.addEventListener('mouseleave', () => {
      detail.style.transform = 'scale(1)';
  });
});

// Get the scroll down element
const scrollDown = document.getElementById("scrollDown");

// Smooth scroll functionality
scrollDown.addEventListener("click", function() {
  window.scrollTo({
    top: window.innerHeight,
    behavior: 'smooth'
  });
});

// Fade out the scroll down indicator when scrolling
window.addEventListener("scroll", function() {
  // Get the scroll position
  const scrollY = window.scrollY;

  // If the user scrolls down more than 50 pixels, start fading out
  if (scrollY > 50) {
    scrollDown.style.opacity = 0; // Fade out
  } else {
    scrollDown.style.opacity = 1; // Fade in
  }
});

  
  