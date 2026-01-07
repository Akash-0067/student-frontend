import { BrowserRouter, Routes, Route } from "react-router-dom";
import Students from "./pages/Students";
import RegistrationForm from "./pages/Registration";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RegistrationForm />} />
        <Route path="/students" element={<Students />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
