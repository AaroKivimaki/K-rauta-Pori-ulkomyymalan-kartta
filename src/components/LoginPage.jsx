import axios from "axios"
import { useState } from "react"

function LoginPage() {
  const [user, setUser] = useState(null)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [changeInventoryAmountTo, setChangeInventoryAmountTo] = useState("")
  const [product, setProduct] = useState("")
  const [idNumber, setIdNumber] = useState("")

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

    console.log(idNumber)
    try {
      await axios.post("http://localhost:3000/query/", { product, changeInventoryAmountTo, idNumber })
    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div>
      {user ? (<div>
        <div>
          Täytä molemmat kentät, jotta kaikki toimisi oikein!
        </div>

        <label>Anna tuotteen id numero</label>
        <input name="TuoteId" onClick={(e) => {
          setIdNumber(e.target.value)
        }} />

        <label>Anna muokattavan tuotteen nimi</label>
        <input name="TuoteNimi" onClick={(e) => {
          setProduct(e.target.value)
        }} />

        <label>Muokkaa tuotteen saldoa</label>
        <input name="TuoteSaldo" onClick={(e) => {
          setChangeInventoryAmountTo(e.target.value)
        }} />

        <button onClick={changeProductAmount}>Lisää</button>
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
