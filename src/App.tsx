import { Route, Routes } from "react-router";
import "./App.css";
import MainLayout from "./Layout/MainLayout";
import HomePage from "./Pages/HomePage";
import Counter from "./components/Counter/Counter";

function App() {
  return <>
  <Routes>
    <Route element={<MainLayout/>}>
    <Route path="/" element={<HomePage/>}/>
    <Route path="/counter" element={<Counter/>}/>
    </Route>
    <Route path="*"/>
  </Routes>
    
  </>;
}

export default App;
