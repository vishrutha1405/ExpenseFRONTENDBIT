import React from 'react';
import Form from './Form';
import {useState} from 'react';
import History from './History';
import {v4 as uid} from 'uuid';
import Balancecontainer from './Balancecontainer';
function Expensecontainer() {

// npm i uuid
  const EXPENSE=[{
    id:uid(),
    title:"Food",
    amount:50
  },
  {
    id:uid(),
    title:"Transport",
    amount:20,
  }
]

   const [expense,setExpense]=useState(EXPENSE);
      function addExpense(title,amount)
      {
        setExpense([...expense,{id:uid(),title,amount}])
        console.log(expense);
      }

  return (
    <div className='expense-container'>
            
         <Balancecontainer expense={expense}/>   
        <Form addExpense={addExpense}/>
        <History expense={expense}/>
    </div>
  )
}
export default Expensecontainer;