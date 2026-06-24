function wait(ms) {
    return new Promise((resolve)=>setTimeout(resolve,ms));
}

async function BookTicket(){
   await wait(8000);
   console.log("Open Book My Show");
   await wait(3000);
  console.log("Search Movie");
   await wait(5000);
   console.log("Select Seats");
   await wait(1000);
   console.log("Make Payment");
   await wait(2000);
   console.log("Ticket Booked"); 
}
BookTicket();