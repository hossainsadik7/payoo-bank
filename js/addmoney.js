document.getElementById('add-money').addEventListener('click',
    function(event){
             event.preventDefault();
             const addAmount = document.getElementById('amount').value;
             const convertedAmount = parseFloat(addAmount);
             const pinNumber = document.getElementById('pin-number').value;
             const convertedPin =parseFloat(pinNumber);
             const balance = document.getElementById('mainBalance').innerText;
             const convertedMainBalance = parseFloat(balance);
            
             if(convertedPin===1234){
                  const sum = convertedMainBalance+convertedAmount;
                  document.getElementById('mainBalance').innerText=sum;
                  
             }
    }
)