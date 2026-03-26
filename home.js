
var input = document.getElementById("submit2")

function yahoo() {

  alert("Registeration Succesfull")
} 

var input = document.getElementById("submit")
function facebook() {

  alert("Login is Succesfull")
}

var input = document.getElementById("submit3")
function hearing() {

  alert("Logged out succesfully")
}

var button = document.getElementById("real")
function shower() {
  alert(" Your Room is BOOKED")
}
var button = document.getElementById("real")
function showers() {
  alert("OOPS! this Room is full")

}


window.onload = function opening() {
  const currentpath = window.location.pathname;

  if (currentpath.includes("register.html")) {
    let response = prompt("Are you a hometel member ? ");
    if (response && response.toLowerCase() === "yes") { alert("hello Family !"); }
    else {

      alert("Its ok join below ! ");
    }
  }


}


function opencard() {
  document.getElementById("cardpopup").style.display = "flex";
}

function closecard() {
  document.getElementById("cardpopup").style.display = "none";
}



document.getElementById('membershipbtn').addEventListener("click", function () {

  document.getElementById("cardpopup").style.display = "none";
  document.getElementById("loading").style.display = "block";

  setTimeout(function () {

    document.getElementById("loading").style.display = "none";

    document.getElementById("cardpopup").style.display = "block";
  }, 5000);
});


function calculateTotal() {
  const roomprice = parseFloat(document.getElementById('roomprice').value);
  const goods = parseFloat(document.getElementById('goods').value);

  if (isNaN(roomprice) || isNaN(goods)) {
    document.getElementById('output').innerText = "please enter valid price and GST.";
    return;

  }
  const goodsAmount = goods;
  const total = roomprice + goodsAmount;


  document.getElementById('output').innerHTML = `Total Price: ₹${total.toFixed(2)}`;
};

function proceed() {
  const roomnothing = document.getElementById('roomnothing').value;
  const roomprice = document.getElementById('roomprice').value;
  const goods = document.getElementById('goods').value;

  if (!roomnothing || !roomprice || !goods) {
    alert("please fill all fields before proceeding.");
    return;
  }
  alert(`proceeding with roomnothimg ;$ {roomnothing}\nAmount:  ₹${Price}+goods:$ {goods}%`);
}


function generateQRCode() {
  const roomprice = parseFloat(document.getElementById("roomprice").value) || 0;
  const goods = parseFloat(document.getElementById("goods").value) || 0;
  const total = roomprice + goods;

  document.getElementById("display").innerText = total.toFixed(2);

  const upiID = "yourupiid@okaxis";
  const name = "Hotel Payment"

  const upiLink = `upi://pay?pa=${upiID} &pn=${name}&am=${total.toFixed(2)}&cu=INR`;

  console.log("QR Data:", upiLink);
  QRCode.toDataURL(upiLink, { width: 200, margin: 2, height: 200 },

    function (err, url) {

      if (err) {
        console.error("QR Code Error:", err);
        return;
      }
      const img = document.createElement("img");
      img.src = url;
      img.alt = "UPI QR Code";
      img.style.width = 200;
      img.style.height = 200


      const qrDiv = document.getElementById("qrcode");
      qrDiv.innerHTML = "";


      qrDiv.appendChild(img);
    });

}
let nextPageUrl = "confirm.html";
function showPopup(event) {
  event.preventDefault();

  let transactionId = Math.floor(100000 + Math.random() * 900000);
  document.getElementById("txnId").textContent = transactionId;
  document.getElementById("popup").style.display = "flex";
}
function goNextPage() {
  document.getElementById("popup").style.display = "none";



window.location.href = "confirm.html";
 }

function generateSlip() {


  setTimeout(()=>{

  
  const name = document.getElementById("name").value;
  const roomno = document.getElementById("roomno").value;

  const amount = document.getElementById("amount").value;
  const rooms = document.getElementById("rooms").value;
  const date = new Date().toLocaleDateString();



  document.getElementById("rname").textContent = name;
  document.getElementById("rroom").textContent = roomno;

  document.getElementById("ramount").textContent = amount;
  document.getElementById("rrooms").textContent = rooms;
  document.getElementById("rdate").textContent = date;

  document.getElementById("overlay").style.display = "flex";
  }, 3000);
}



function closeSlip() {
  document.getElementById("overlay").style.display = "none"
}





window.onload = function () {
  document.getElementById("down-btn").addEventListener("click", function () {

    const slipElement = document.getElementById("slip");
    html2canvas(slipElement).then(canvas => {
      const imgData = canvas.toDataURL("image/png")
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("confirmationSlip.pdf");
    });
  });
};


function showAndDownload() {

  const slip = document.getElementById("slip");
  slip.style.display = "block";

  const content=slip.outerHTML;
  const  blob = new Blob([content],
    {type:"text/html"});
    const link=document.createElement("a")
     link.href=URL.createObjectURL(blob);
     link.download="slip.html";
    link.click(); 
  
}

 let rating = 0;

        document.querySelectorAll(".stars").forEach(star => {
            star.addEventListener("click", function () {
                rating = this.getAttribute("data-value");
                document.getElementById("ratingValue").value = rating;

                document.querySelectorAll(".stars").forEach(s => s.classList.remove("selected"));
                for (let i = 0; i < rating; i++) {
                    document.querySelectorAll(".stars")[i].classList.add("selected");
                }
            });
        });

   document.getElementById("reviewForm").addEventListener("submit", function (e) {
            e.preventDefault();

            fetch("http://localhost:3000/add-review", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    rating: rating,
                    review: document.getElementById("reviewText").value
                })
            })
            .then(res => res.text())
            .then(data => {
                alert("Review submitted!");
                window.location.href = "index.html"; // go back to product page
            });
        });


function login(event) {
  event.preventDefault();

  let username = document.getElementById("username").value.trim();
  let password = document.getElementById("password").value.trim();

  if (username === "admin" && password === "jawa0903") {

    alert("Login Successfull ! Welcome to Home'tel Paradise ");

    
    setTimeout(() => {
      window.location.href = "form.html";
    }, 100);

  } else {
    alert("Wrong Username or Password");
  }
}



 function  reg()
 {
  window.location.href="register.html";
 }
window.onload=function(){          

     let response = confirm("Are you a Hometel member?");
       

       if(response){
         alert("Welcome,family member!");
       }
         else{
          alert("please register below.")
         }
};



function showAndDownload() {

  const slip = document.getElementById("slip");
  slip.style.display = "block";

  const content=slip.outerHTML;
  const  blob = new Blob([content],
    {type:"text/html"});
    const link=document.createElement("a")
     link.href=URL.createObjectURL(blob);
     link.download="register.html";
    link.click(); 
  
}

function closedSlip() {
  document.getElementById("cardpopup").style.display = "none"
}






