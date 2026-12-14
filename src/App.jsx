
import { Routes, Route } from "react-router-dom";

import CustomThemeProvider from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import ArtworkForm from "./components/ArtworkForm";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Artworks from "./pages/Artworks";
import AddArtwork from "./pages/AddArtwork";
import Artists from "./pages/Artists";
import Categories from "./pages/Categories";
import Calendar from "./pages/Calendar";
import Pnf from "./pages/Pnf";
import EditArtwork from "./components/EditArtwork";

function App() {


  return (
    <CustomThemeProvider>
      
        <Routes>
          <Route path="/navbar" element={<Navbar />} />
          <Route path="/sidebar" element={<Sidebar />} />
          
          <Route path="/artworkform" element={<ArtworkForm />} />
          <Route path="/layout" element={<Layout />} />
          <Route path="/editartwork" element={<EditArtwork/>}/>

          <Route path="/" element={<Layout><Dashboard/></Layout>} />
          <Route path="/artworks/:id" element={<Layout><Artworks/></Layout>} />
          <Route path="/addartwork" element={<Layout><AddArtwork/></Layout>} />
           <Route path="/artists" element={<Layout><Artists/></Layout>} />
           <Route path="/categories" element={<Layout><Categories/></Layout>} />
             <Route path="/calendar" element={<Layout><Calendar/></Layout>} />

             <Route path="*" element={<Layout><Pnf/></Layout>} />

        </Routes>
      
    </CustomThemeProvider>
  )
}

export default App
