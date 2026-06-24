const p = new Promise(function(resolve,reject) {
   let app ="BMS";
   if(app==="BMS") {
      resolve();
   }
   else {
      reject(new Error("BMS not found"));
   }
});

p.then(()=>{
   return new Promise((resolve)=>{
   setTimeout(()=>{
      console.log("Open Book My show");
      resolve();
   },2000);
});
})
.then(()=>{
   return new Promise((resolve)=>{
   setTimeout(()=>{
      console.log("Select Movie");
      resolve();
   },3000);
});
})
.then(()=>{
   return new Promise((resolve)=>{
   setTimeout(()=>{
      console.log("Select Seats");
      resolve();
   },5000);
});
})
.then(()=>{
   return new Promise((resolve)=>{
   setTimeout(()=>{
      console.log("Make Payment");
      resolve();
   },2000);
});
})
.then(()=>{
   return new Promise((resolve)=>{
   setTimeout(()=>{
      console.log("Ticket Booked");
      resolve();
   },1000);
});
})
.catch((e) => {
   console.log("Error: ",e.message);
})
.finally(()=>{
   console.log("finally closed");
});