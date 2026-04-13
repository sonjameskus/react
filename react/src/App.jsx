import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./views/Home";
import Navigation from "./components/Navigation";
import About from "./views/About";
import Login from "./views/Login";
import Profile from "./views/Profile";
import Single from "./views/Single";
import Upload from "./views/Upload";
import Layout from "./components/Layout";

const App = () => {
  return (
    <BrowserRouter>
          <Navigation />

        {/* Define the routes */}
        <Routes>
          <Route element={<Layout />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/single" element={<Single />} />
          <Route path="/upload" element={<Upload />} />
        </Routes>
    </BrowserRouter>
  );
};


export default App;
