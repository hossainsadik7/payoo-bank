document.getElementById('cashout-sec').style.display='none';

document.getElementById('addbtn').addEventListener('click',
    function(){
        document.getElementById('addmoney-sec').style.display='block';
        document.getElementById('cashout-sec').style.display='none';
    }
)
document.getElementById('cashoutbtn').addEventListener('click',
    function(){
        document.getElementById('addmoney-sec').style.display='none';
        document.getElementById('cashout-sec').style.display='block';
    }
)