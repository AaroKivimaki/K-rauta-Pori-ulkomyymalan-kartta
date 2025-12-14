function LoginPage() {
  return (
    <div className="loginPage">
      <label>
        Käyttäjänimi <br />
        <input name="Käyttäjänimi" />
      </label>

      <label>
        Salasana <br />
        <input name="Salasana" />
      </label>

      <button>Kirjaudu</button>
    </div>
  )
}

export default LoginPage
