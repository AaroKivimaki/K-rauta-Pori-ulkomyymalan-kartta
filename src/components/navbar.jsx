function NavBar() {


  return (
    <ul id="navBar">
      <li onClick={async () => {
        await fetch('http://localhost:3000/')
          .then(res => res.json())
          .then(data => console.log(data))
      }}><a href="#">1</a></li>
      <li><a href="#">2</a></li>
      <li><a href="#">3</a></li>
      <li><a href="#">4</a></li>
      <li><a href="#">5</a></li>
      <li><a href="#">6</a></li>
    </ul>
  )
}

export default NavBar
