import List from './List.jsx'

function App() {
  const fruits = [{id: 1, name: "avocado", calories: "apple"}, 
                {id: 2, name: "dragon fruit", calories: 76}, 
                {id: 3, name: "elderberry", calories: 102}, 
                {id: 4, name: "cherry", calories: 46}, 
                {id: 5, name: "banana", calories: 105}];

  const vegetables = [{id: 6, name: "potatoes", calories: 100}, 
                {id: 7, name: "carrots", calories: 45}, 
                {id: 8, name: "squash", calories: 120}, 
                {id: 9, name: "bitter gourd", calories: 60}, 
                {id: 10, name: "string beans", calories: 86}];
  
  return(
    <>
      {fruits.length > 0 && <List items={fruits} category="Fruits"/>}
      {vegetables.length > 0 && <List items={vegetables} category="Vegetables"/>}
    </>
  )
}



export default App