import React, { Component, useEffect, useState } from 'react';
import Todo from './components/todo';
import DogAxios from './DogAxios';
import { sum } from './components/fileJs';
import { DemoPromise} from './components/promiseservice';
import Card from './components/Card';


function App() {
  const [tasks, setTasks] = useState([]);

  
  //sum();

useEffect(()=> {

  //DemoPromise()
//.then(data => console.log(data))
//.catch(err => console.log(err));
},[]);
  return (
  <div>
 <Todo/>
 {/*<TextPreviwer/>*/}
    <Card name="Nim" age={22} />
    <br/>
    <Card name="Test" age={122} />
   {/*<DogAxios/>*/}
  </div>
  );
}

export default App;
