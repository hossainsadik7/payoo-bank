document.getElementById('cahs-out').addEventListener('click',
    function(event){
             event.preventDefault();
             const addAmount = document.getElementById('Amount').value;
             const convertedAmount = parseFloat(addAmount);
             const pinnumber = document.getElementById('pinnumber').value;
             const convertedPin =parseFloat(pinnumber);
             const balance = document.getElementById('mainBalance').innerText;
             const convertedMainBalance = parseFloat(balance);
            
             if(convertedPin===1234){
                  const sum = convertedMainBalance-convertedAmount;
                  document.getElementById('mainBalance').innerText=sum;
                  
             }
    }
)