import { useState } from 'react';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

function App() {
  const [mode,setMode] = useState('light');
  const [alert,setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg : message,
      type : type 
    })
    setTimeout(() => {
      setAlert(null)
    }, 2000);
  }

  const toggleMode = () => {
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor = '#06031e';
      showAlert("Dark Mode is Enabled","success");
    }
    else{
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light Mode is Enabled","success");
    }
  }
  return (
  <>
  <Router>
  {/*<Navbar title="TextUtils1" aboutText="About us" />*/}
  <Navbar title='TextUtils' mode={mode} toggleMode={toggleMode}/>
  <Alert alert={alert} />
  <div className="container my-3">
         <Routes>
          <Route exact path="/about" element={<About />}/>
            
          <Route exact path="/" element={<TextForm showAlert={showAlert} heading="Enter Text to Analyze below" mode={mode} />} />
         
        </Routes>
  {/*<About />*/}
  {/*<TextForm showAlert={showAlert} heading="Enter Text to Analyze below" mode={mode} />*/}
  </div>
  </Router>
  </>
  );
}

export default App;
