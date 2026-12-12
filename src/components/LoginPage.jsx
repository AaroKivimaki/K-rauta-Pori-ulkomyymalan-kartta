import axios from "axios";
import { useState, useEffect } from "react";

function LoginPage() {
  const [user, setUser] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [puut, setPuut] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:3000/login/", {
        username,
        password,
      });

      setUser(res.data);
    } catch (err) {
      console.error(err);
      alert("Kirjautuminen epäonnistui.");
    }
  };

  const changeProductAmount = async (e, id) => {
    e.preventDefault();

    const form = e.currentTarget;
    const newAmount = Number(form.elements.saldo.value);

    try {
      await axios.put(`http://localhost:3000/update/${id}`, {
        changeInventoryAmountTo: newAmount,
      });

      setPuut((previousPuut) =>
        previousPuut.map((puu) =>
          puu.id === id ? { ...puu, saldo: newAmount } : puu,
        ),
      );

      form.reset();
    } catch (err) {
      console.error(err);
      alert("Saldon päivittäminen epäonnistui.");
    }
  };

  useEffect(() => {
    axios
      .get("http://localhost:3000/puut")
      .then((response) => {
        (setPuut(response.data), console.log(response));
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="adminPage">
      {user ? (
        <main className="dashboard">
          <header className="dashboardHeader">
            <div>
              <span className="subtitle">K-Rauta Pori</span>
              <h1>Varastonhallinta</h1>
            </div>

            <button className="logoutButton" onClick={() => setUser(null)}>
              Kirjaudu ulos
            </button>
          </header>

          <section className="inventory">
            <h2>Höylätyt puutavarat</h2>

            <div className="tableContainer">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Tuotteen mitat</th>
                    <th>Varastossa</th>
                    <th>Muokkaa saldoa</th>
                  </tr>
                </thead>

                <tbody>
                  {puut.map((puu) => (
                    <tr key={puu.id}>
                      <td>#{puu.id}</td>

                      <td className="productName">
                        {puu.puun_koko.replace(/x/gi, " × ")} mm
                      </td>

                      <td>
                        <span
                          className={`stockBadge ${
                            Number(puu.saldo) === 0
                              ? "outOfStock"
                              : puu.saldo < 10
                                ? "lowStock"
                                : "inStock"
                          }`}
                        >
                          {puu.saldo} kpl
                        </span>
                      </td>

                      <td>
                        <form
                          className="updateForm"
                          onSubmit={(e) => changeProductAmount(e, puu.id)}
                        >
                          <input
                            type="number"
                            name="saldo"
                            placeholder="Uusi saldo"
                            aria-label={`Uusi saldo tuotteelle ${puu.puun_koko}`}
                            min="0"
                            step="1"
                            required
                          />

                          <button type="submit">Tallenna</button>
                        </form>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      ) : (
        <div className="loginContainer">
          <form onSubmit={handleSubmit} className="loginPage">
            <div className="loginHeader">
              <span className="subtitle">K-Rauta Pori</span>
              <h1>Varastonhallinta</h1>
              <p>Kirjaudu ylläpitoon</p>
            </div>

            <label>
              Käyttäjänimi
              <input
                type="text"
                placeholder="Syötä käyttäjänimi"
                autoComplete="username"
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </label>

            <label>
              Salasana
              <input
                type="password"
                placeholder="Syötä salasana"
                autoComplete="current-password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </label>

            <button type="submit">Kirjaudu sisään</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default LoginPage;
