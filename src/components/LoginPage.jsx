import axios from "axios"
import { useState, useEffect } from "react"

function LoginPage() {
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [changeInventoryAmountTo, setChangeInventoryAmountTo] = useState("")
  const [idNumber, setIdNumber] = useState("")
  const [puut, setPuut] = useState([])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post("http://localhost:3000/login/", { username, password })
      setUser(res.data)
    } catch (err) {
      console.log(err)
    }
  }

  const changeProductAmount = async () => {
    try {
      console.log(idNumber)
      await axios.put(`http://localhost:3000/update/${idNumber}`, { changeInventoryAmountTo })
    } catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    axios.get('http://localhost:3000/puut')
      .then(response => { setPuut(response.data), console.log(response) })
      .catch((err) => console.log(err))
  }, [])

  return (
    <div>
      {user ? (<div>
        <div>
          Täytä kaikki kentät, jotta kaikki toimisi oikein!
        </div>

        <label>Anna tuotteen id numero</label>
        <input name="TuoteId" onChange={(e) => {
          setIdNumber(e.target.value)
          console.log(idNumber)
        }} />

        <label>Muokkaa tuotteen saldoa</label>
        <input name="TuoteSaldo" onChange={(e) => {
          setChangeInventoryAmountTo(e.target.value)
        }} />

        <button onClick={changeProductAmount}>Lisää</button>

        <ul>
          {puut.map((puu) => (
            <li className="tuotteet" key={puu.id}>ID: {puu.id} <br /> Puu: {puu.puun_koko} Saldo: {puu.saldo}</li>
          ))}
        </ul>
      </div>)

        :

        (
          <div>
            <form onSubmit={handleSubmit} className="loginPage">
              <label>
                Käyttäjänimi <br />
                <input name="Käyttäjänimi" type="text" onChange={(e) => {
                  setUsername(e.target.value)
                }} />
              </label>

              <label>
                Salasana <br />
                <input name="Salasana" type="text" onChange={(e) => {
                  setPassword(e.target.value)
                }} />
              </label>

              <button type="submit">Kirjaudu</button>
            </form>
          </div>
        )}
    </div >
  )
}

export default LoginPage
