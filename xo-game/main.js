let turn="X";
let dash=document.querySelector('.dash');
  function game(id){
   let element=document.getElementById(id);
    if(turn==="X" && element.innerHTML =="")
    {
        element.innerHTML="X";
        turn="O";
        dash.innerHTML="O's turn"
       
    }
    else if(turn==="O" && element.innerHTML ==""){
        element.innerHTML="O";
        turn="X";
        dash.innerHTML="X's turn"
       
       
    }
     comp()
   
  
    }

    let squ=[];
function win(num1,num2,num3) { 
  if(dash.innerHTML=="X's turn"){
 dash.innerHTML=" O winner"
  }
  else{
    dash.innerHTML="X winner"
     }
 
  document.getElementById('item'+num1).style.backgroundColor='rgb(3, 6, 51)'    
  document.getElementById('item'+num2).style.backgroundColor='rgb(3, 6, 51)'
  document.getElementById('item'+num3).style.backgroundColor='rgb(3, 6, 51)' 
  setInterval(function()
      {
       dash.innerHTML +="."
} ,1000)


  setTimeout(function(){
   location.reload()
  },4000)
}
  function comp() {

let squ=[];
    for(let i=1;i<10;i++){
     
   squ[i]= document.getElementById('item'+i).innerHTML;
      
    }
    if(squ[1]==squ[2]&&squ[2]==squ[3]&&squ[3] !=""){
       win(1,2,3)
     
    }
    else if(squ[4]==squ[5]&&squ[5]==squ[6]&& squ[6]!=""){
   
      win(4,5,6)
    }

    else if(squ[7]==squ[8]&&squ[8]==squ[9]&& squ[7]!=""){
      win(7,8,9)
    }
    else if(squ[1]==squ[4]&&squ[4]==squ[7]&& squ[7]!=""){
      win(1,4,7)
    }
    
    else if(squ[2]==squ[5]&&squ[5]==squ[8]&& squ[8]!=""){
      win(2,5,8)
    }
    
    else if(squ[3]==squ[6]&&squ[6]==squ[9]&& squ[6]!=""){
      win(3,6,9)
    }
    
    else if(squ[1]==squ[5]&&squ[5]==squ[9]&& squ[5]!=""){
      win(1,5,9)
    }
    else if(squ[3]==squ[5]&&squ[5]==squ[7]&& squ[7]!=""){
      win(3,5,7)
    }
    else if(squ[7]!="" &&squ[8]!=""&&squ[9]!=""&&squ[6]!=""&&squ[5]!=""&&squ[4]!=""&&squ[3]!=""&&squ[3]!=""&&squ[1]!=""){
    
        dash.innerHTML="draw"
       
      setInterval(function()
          {
           dash.innerHTML +="."
    } ,1000)
    
    
      setTimeout(function(){
       location.reload()
      },4000)
    }
  }
 