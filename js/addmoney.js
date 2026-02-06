document.getElementById('add-money').addEventListener('click',
    function(event){
             event.preventDefault();
             const Amount = getInputValue('amount');
             const convertedPin =getInputValue('pin-number');
             const MainBalance = getInnerText('mainBalance');
            
             if(convertedPin===1234){
                  const sum = MainBalance+Amount;
                  document.getElementById('mainBalance').innerText=sum;
                  
             }
    }
)