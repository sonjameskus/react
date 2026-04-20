import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./views/Home";
import Navigation from "./components/Navigation";
import About from "./views/About";
import Login from "./views/Login";
import Logout from "./views/Logout";
import Profile from "./views/Profile";
import Single from "./views/Single";
import Upload from "./views/Upload";
import Layout from "./components/Layout";
import { UserProvider } from "./contexts/UserContext";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <UserProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/single" element={<Single />} />
            <Route path="/upload" element={<Upload />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
          </Route>

          <Route path="/login" element={<Login />} />
          <Route path="/logout" element={<Logout />} />
        </Routes>
      </UserProvider>
    </BrowserRouter>
  );
};

export default App;
