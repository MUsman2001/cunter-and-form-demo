
function Buttons({inc, dec, res}) {
  return (
    <div className="buttons-container">
      <button className="btn" onClick={inc}>Increment</button>
      <button className="btn" onClick={dec}>Decrement</button>
      <button className="btn" onClick={res}>Reset</button>
    </div>
  )
}

export default Buttons
