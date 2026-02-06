document.getElementById('login-btn').addEventListener('click',
    function(event){
          event.preventDefault();
          const accountNumber = document.getElementById('account-number').value;
          const pinNumber = document.getElementById('pin-number').value;
          const pinConverteted = parseInt(pinNumber);
          if(accountNumber.length === 11){
               if(pinConverteted===1234){
                 window.location.href="./main.html"
               }else{
                  alert("Invalid PIN");
               }
          }else{
            alert("Incorrect Information");
          }
    })