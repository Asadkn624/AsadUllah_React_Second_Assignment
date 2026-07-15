import React from 'react'

const DisplayName = () => {
  <div>
    const [name, setName] = useState("asad");

    function ChangeName() {
      setName("khan");
      }
    return(
    <div>
      <p>Name: {name}</p>
      <button onClick={ChangeName}>change name</button>
    </div>
    )
  </div>
}

export default DisplayName
