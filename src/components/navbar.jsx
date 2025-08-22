import React from "react"

function NavBar() {
  const zoom = (e) => {
    console.log(e)
  }
  return (
    <ul id="navBar">
      <li onClick={() => zoom("Toimii")}><a href="#">1</a></li>
      <li><a href="#">2</a></li>
      <li><a href="#">3</a></li>
      <li><a href="#">4</a></li>
      <li><a href="#">5</a></li>
      <li><a href="#">6</a></li>
    </ul>
  )
}

export default NavBar
