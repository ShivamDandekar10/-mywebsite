import React, { useState } from "react";
import "./App.css";

function App() {

  // State to store input value
  // const [value, setValue] = useState("");

  const [box1,setBox1]=useState("");
  const [box2,setBox2]=useState("");
  const [box3,setBox3]=useState("");
  const [box4,setBox4]=useState("");
  const [box5,setBox5]=useState("");
  const [box6,setBox6]=useState("");
  const [box7,setBox7]=useState("");
  const [box8,setBox8]=useState("");
  const [box9,setBox9]=useState("");

    const [isX,setIsX]=useState(true);

const[winner,setWinner]=useState("");

function handleClick(setBox,value){
  if(value !=="" || winner !=="") return;

  if(isX){
    setBox("X");
    setIsX(false);
  }
  else{
    setBox("O");
    setIsX(true);
  }
  checkWinner();
}
 function checkWinner(){
  //row
  if(box1 && box1 === box2 && box2===box3) setWinner(box1);
  else if(box4 && box4 === box5 && box5===box6) setWinner(box4);
     else if(box7 && box7 === box8 && box8===box9) setWinner(box7);

     //column
      else if(box1 && box1 === box4 && box4===box7) setWinner(box4);
      else if(box2 && box2 === box5 && box5===box8) setWinner(box8);
      else if(box3 && box3 === box6 && box6===box9) setWinner(box3);
//diagonal
      else if(box1 && box1 === box5 && box5===box9) setWinner(box1);
      else if(box3 && box3=== box5 && box5===box7) setWinner(box3);
 }
  return (
    <div className="container">
    <h1 className="heading">TIC TAK TOE</h1>
    <h2>NOW TURN IS :{isX ?"X" :"O"}</h2>
    
    <div className="board">
      <button onClick={()=>handleClick(setBox1,box1)}>{box1}</button>
      <button onClick={()=>handleClick(setBox2,box2)}>{box2}</button>
      <button onClick={()=>handleClick(setBox3,box3)}>{box3}</button>
      </div>

      <div className="board">
      <button onClick={()=>handleClick(setBox4,box4)}>{box4}</button>
      <button onClick={()=>handleClick(setBox5,box5)}>{box5}</button>
      <button onClick={()=>handleClick(setBox6,box6)}>{box6}</button>
      </div>

      <div className="board">
      <button onClick={()=>handleClick(setBox7,box7)}>{box7}</button>
     <button onClick={()=>handleClick(setBox8,box8)}>{box8}</button>
      <button onClick={()=>handleClick(setBox9,box9)}>{box9}</button>
      </div>
   <h1 className="winnerName"> {winner ? "congratulation you are winner---"+ winner : " "}</h1>
    </div>
    
  );
}

export default App;































// import { use, useState } from "react";
// import "./App.css";
// function App() {
// const [box1,setBox1]=useState("");
// const [box2,setBox2]=useState("");
// const [box3,setBox3]=useState("");
// const [box4,setBox4]=useState("");
// const [box5,setBox5]=useState("");
// const [box6,setBox6]=useState("");
// const [box7,setBox7]=useState("");
// const [box8,setBox8]=useState("");
// const [box9,setBox9]=useState("");

// const[isX,setIsX]=useState(true);

// const[winner,setWinner]=useState("");

//  function handleClick(setBox,value){
//  if(value !== "" || winner !=="")return;

//   if(isX){
//     setBox("X");
//     setIsX(false);
//   }
//   else{
//     setBox("O");
//     setIsX(true);
//   }
//    checkWinner();
//  }

//  function checkWinner(){
  
//   if(box1 &&  box1=== box2 && box2 === box3)setWinner(box1);
//   else if (box4 && box4 === box5 && box5 === box6) setWinner(box4);
//     else if (box7 && box7 === box8 && box8 === box9) setWinner(box7);

//     // Columns
//     else if (box1 && box1 === box4 && box4 === box7) setWinner(box1);
//     else if (box2 && box2 === box5 && box5 === box8) setWinner(box2);
//     else if (box3 && box3 === box6 && box6 === box9) setWinner(box3);

//     // Diagonals
//     else if (box1 && box1 === box5 && box5 === box9) setWinner(box1);
//     else if (box3 && box3 === box5 && box5 === box7) setWinner(box3);


//  }


//   return (
//     <div>
//   <h1>TIC TAK TOE</h1>
//   {/* <h3 >NOW TURN IS-{isX ? "X" :"O"}</h3> */}
//    <h3> {winner ? "Winner: " + winner : "Turn: " + (isX ? "X" : "O")}</h3>

 
// <div>
//   <button onClick={()=> handleClick(setBox1,box1)} >{box1}</button>
//   <button onClick={()=> handleClick(setBox2,box2)} >{box2}</button>
//   <button onClick={()=> handleClick(setBox3,box3)}>{box3}</button>
// </div>
//    <div>
//   <button onClick={()=> handleClick(setBox4,box4)}>{box4}</button>
//   <button onClick={()=> handleClick(setBox5,box5)}>{box5}</button>
//   <button onClick={()=> handleClick(setBox6,box6)}>{box6}</button>
// </div>
// <div>
//   <button onClick={()=> handleClick(setBox7,box7)}>{box7}</button>
//   <button onClick={()=> handleClick(setBox8,box8)}>{box8}</button>
//   <button onClick={()=> handleClick(setBox9,box9)}>{box9}</button>
// </div>
//   <h1>{winner ? "Wineer is "+winner+"congratulations you are the winner":"  "}</h1>

// </div>
//   );
// }

// export default App;

































// import { useState } from "react";

// function App() {

//   const [box1, setBox1] = useState("");
//   const [box2, setBox2] = useState("");
//   const [box3, setBox3] = useState("");
//   const [box4, setBox4] = useState("");
//   const [box5, setBox5] = useState("");
//   const [box6, setBox6] = useState("");
//   const [box7, setBox7] = useState("");
//   const [box8, setBox8] = useState("");
//   const [box9, setBox9] = useState("");

//   const [isX, setIsX] = useState(true);

//   // 👉 Winner state
//   const [winner, setWinner] = useState("");

//   function handleClick(setBox, value) {

//     if (value !== "" || winner !== "") return;

//     if (isX) {
//       setBox("X");
//       setIsX(false);
//     } else {
//       setBox("O");
//       setIsX(true);
//     }

//     setTimeout(checkWinner, 100); // wait for state update
//   }

//   function checkWinner() {

//     // Rows
//     if (box1 && box1 === box2 && box2 === box3) setWinner(box1);
//     else if (box4 && box4 === box5 && box5 === box6) setWinner(box4);
//     else if (box7 && box7 === box8 && box8 === box9) setWinner(box7);

//     // Columns
//     else if (box1 && box1 === box4 && box4 === box7) setWinner(box1);
//     else if (box2 && box2 === box5 && box5 === box8) setWinner(box2);
//     else if (box3 && box3 === box6 && box6 === box9) setWinner(box3);

//     // Diagonals
//     else if (box1 && box1 === box5 && box5 === box9) setWinner(box1);
//     else if (box3 && box3 === box5 && box5 === box7) setWinner(box3);
//   }

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>Basic Tic Tac Toe</h2>

//       <h3>
//         {winner ? "Winner: " + winner : "Turn: " + (isX ? "X" : "O")}
//       </h3>

//       <div>
//         <button onClick={() => handleClick(setBox1, box1)}>{box1}</button>
//         <button onClick={() => handleClick(setBox2, box2)}>{box2}</button>
//         <button onClick={() => handleClick(setBox3, box3)}>{box3}</button>
//       </div>

//       <div>
//         <button onClick={() => handleClick(setBox4, box4)}>{box4}</button>
//         <button onClick={() => handleClick(setBox5, box5)}>{box5}</button>
//         <button onClick={() => handleClick(setBox6, box6)}>{box6}</button>
//       </div>

//       <div>
//         <button onClick={() => handleClick(setBox7, box7)}>{box7}</button>
//         <button onClick={() => handleClick(setBox8, box8)}>{box8}</button>
//         <button onClick={() => handleClick(setBox9, box9)}>{box9}</button>
//       </div>
//     </div>
//   );
// }

// export default App;