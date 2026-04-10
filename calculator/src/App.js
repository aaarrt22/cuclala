import './App.css';
import { useState } from 'react'


const App = () => {
  const items = [
    { name: 'zero', val: 0 },
    { name: 'one', val: 1 },
    { name: 'two', val: 2 },
    { name: 'three', val: 3 },
    { name: 'four', val: 4 },
    { name: 'five', val: 5 },
    { name: 'six', val: 6 },
    { name: 'seven', val: 7 },
    { name: 'eight', val: 8 },
    { name: 'nine', val: 9 },
    { name: 'havasar', val: '=' },
    { name: 'bajanac', val: '/' },
    { name: 'angam', val: '*' },
    { name: 'gumarac', val: '+' },
    { name: 'hanac', val: '-' },
    {name: 'clear', val: 'C'},
    {name: 'allClear', val: 'AC'}
  ]

  const [display, setDisplay] = useState('');

  const myFunc = (item) => {
    if (item.val === '=') {
      setDisplay(eval(display))
    }else if(item.val === 'C') {
      setDisplay(display.substring(0,display.length-1))
    }else if(item.val === 'AC') {
      setDisplay('')
    }else {
      setDisplay(display + item.val)
    }
  }

  return (
    <section>
      <div className='box'> {display} </div>
      {items.map(item => {
        return (
          <button key={item.name} onClick={() => myFunc(item)}> {item.val} </button>
        )
      })}
    </section>
    
  )

}

export default App