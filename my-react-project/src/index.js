import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { myCall } from '../src/MyProject/index';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
Function.prototype.MyCall = myCall

const person = {
  name:'Mark'
}
function callName (value1,value2){
  console.log('name',this.name);
  return value1 + value2;
}
const result = callName.MyCall(person,1,2);
console.log('callName',result)
