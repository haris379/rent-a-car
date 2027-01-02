import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Pages/Home";
import Aboutus from "./Pages/Aboutus";
import Ourdrivers from "./Pages/Ourdrivers";
import Rates from "./Pages/Rates";
import Services from "./Pages/Services";
import Notfound from "./Pages/Notfound";
import Fleet from "./Pages/Fleet";
import Tips from "./Pages/Tips";
import Blog from "./Pages/Blog";
import Contacts from "./Pages/Contacts";
import SinglePost from "./Pages/SinglePost";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/drivers" element={<Ourdrivers />} />
          <Route path="/rates" element={<Rates />} />
          <Route path="/services" element={<Services />} />
          <Route path="/fleet" element={<Fleet />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contacts" element={<Contacts />} />

          <Route path="/single-post" element={<SinglePost />} />
          <Route path="/aboutus/contacts" element={<Contacts />} />
          <Route path="/aboutus/blog" element={<Blog />} />
          <Route path="/tips/blog" element={<Blog />} />
          <Route path="*" element={<Notfound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
