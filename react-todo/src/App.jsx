// import './App.css'
// import DebouncedSearch from './debounce/Debounce'
// import ExpensiveCalculationDashboard from './expensivecalculation/Dashboard'
// // import InputFocus from './inputFocus/InputFocus'
// // import StopWatch from './stopwatch/StopWatch'
// // import UseRefDemo from './useRef/UseRefDemo'
// // import FocusInput from './useRef/UseRefPractice'


// import Home from "./Pages/Home";

// import Cart from "./cart/Cart";
// import { CartProvider } from "./cart/CartProvider";
// import Navbar from "./cart/Navbar";
// import ProductList from "./cart/ProduceList";


// function App() {

//   return (
//     <>
//       {/* <StopWatch/> */}
//       {/* <UseRefDemo/> */}
//       {/* <FocusInput/> */}
//       {/* <InputFocus/> */}
//       <ExpensiveCalculationDashboard/>
//       {/* <DebouncedSearch/> */}
//     </>
//   )
// }

// export default App





import { TodoProvider } from "./todolist/TodoProvider";
import TodoFilter from "./todolist/TodoFilter"; 
import TodoList from "./todolist/TodoList";
import TodoInput from "./todolist/TodoInput";


const App = () => {
  return (

     <TodoProvider>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>✅ Todo App with Filters (useReducer + useContext)</h2>
        <TodoInput />
        <TodoList />
        <TodoFilter />
      </div>
    </TodoProvider>
  );

};

export default App;


// const App = () => {
//   return (
//     <CartProvider>
//       <Navbar />
//       <div className="grid grid-cols-2">
//         <ProductList />
//         <Cart />
//       </div>
//     </CartProvider>
//   );
// };

// export default App;

// const App = () => {

//   return (
//     <>
//     <Home/>
//     </>
//   );
// };

// export default App;