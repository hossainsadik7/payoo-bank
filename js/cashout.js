document.getElementById('cahs-out').addEventListener('click',
    function(event){
             event.preventDefault();
             const convertedAmount = getInputValue('Amount');
             const convertedPin =getInputValue('pinnumber');
             const convertedMainBalance = getInnerText('mainBalance');
            
             if(convertedPin===1234){
                  const sum = convertedMainBalance-convertedAmount;
                  document.getElementById('mainBalance').innerText=sum;
                  
             }
    }
)