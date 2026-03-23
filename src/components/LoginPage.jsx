import axios from "axios"
import { useState } from "react"

function LoginPage() {
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [changeAmount, setChangeAmount] = useState("")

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

  }

  return (
    <div>
      {user ? (<div>
        <div>
          Täällä voi muokata asioita
        </div>

        <label>Muokkaa tuotteiden saldoa</label>
        <input name="Vaihda" onClick={(e) => {
          setChangeAmount(e.target.value)
        }} />
        <button onClick={changeProductAmount()}></button>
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
