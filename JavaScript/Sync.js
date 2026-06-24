// console.log("1.Open Book My Show");
// console.log("2.Select Movie");
// console.log("3.Select Seats");
// console.log("4.Make Payment");
// console.log("5.Ticket Booked");

//SetTimeout
// setTimeout(()=>{
//     console.log("1.Open Book My Show");
// },8000);
// setTimeout(()=>{
//    console.log("2.Select Movie"); 
// },3000);
// setTimeout(()=>{
//     console.log("3.Select Seats");
// },5000);
// setTimeout(()=>{
//     console.log("4.Make Payment");
// },1000);
// setTimeout(()=>{
//     console.log("5.Ticket booked");
// },2000);

//callback
setTimeout(()=>{
    console.log("1.Open Book My Show");
    setTimeout(()=>{
        console.log("2.Select Movie"); 
        setTimeout(()=>{
           console.log("3.Select Seats");
           setTimeout(()=>{
            console.log("4.Make Payment");
               setTimeout(()=>{
                console.log("5.Ticket booked");
               },2000);
           },1000);
        },5000);
    },3000);
},8000);
