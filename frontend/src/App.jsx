import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [form, setForm] = useState("")

  useEffect(() => {
    axios.get("http://localhost:3010/form")
      .then(res => setForm(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
     <button onClick={() => window.open("http://localhost:3010/register", "_blank")}>Register</button>
      
      <div dangerouslySetInnerHTML={{ __html: form }}></div>
    </div>
  )
}

export default App;
