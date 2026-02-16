import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [form, setForm] = useState("")
  const [showForm, setShowForm] = useState(false)

  const loadForm = () => {
    axios.get("http://localhost:3010/form")
      .then(res => {
        setForm(res.data)
        setShowForm(true)
      })
      .catch(err => console.log(err))
  }

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>

      <button onClick={loadForm}>Register</button>
      <button onClick={() => setShowForm(false)}>Clear</button>

      {showForm && (
        <div dangerouslySetInnerHTML={{ __html: form }}></div>
      )}

    </div>
  )
}

export default App
