import React from 'react'


function Expenseitem(props) {
    const{title,amount,id}=props.expense;
    const type=amount < 0 ? "expense" : "income";
  return (
    <div className={`expense-item ${type}`}>
        <div className='expense-title'>{title}</div>
        <div className='expense-amount'>${amount}</div>
    </div>
  );
}
export default Expenseitem;
