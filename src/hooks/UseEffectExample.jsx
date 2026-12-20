import React, { useEffect, useState } from 'react';

function UseEffectExample() {

  const [count, setCount] = useState(0);
  const [temp, setTemp] = useState(0);

  // This useEffect triggers for each and every render in the component
  useEffect(() => {
    console.log("This is normal useEffect");
  });

  // When component load at initial time, it triggers and run at once
  // useEffect(() => {
  //   console.log("This is Empty array useEffect");
  // }, []);


  // This useEffect triggers whenever count get updated.
  useEffect(() => {
    console.log("Count updated useEffect");
  }, [count]);

  return (
    <div>
      UseEffectExample count - {count} - temp - {temp}
      <button onClick={() => setCount(count + 1)}> Increase Button </button>
      <button onClick={() => setTemp(temp + 1)}> Increase Temp </button>
    </div>
  );
}

export default UseEffectExample;