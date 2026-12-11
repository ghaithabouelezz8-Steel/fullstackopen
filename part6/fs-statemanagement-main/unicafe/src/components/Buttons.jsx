import { useUnicafeButtons } from "../unicafe"
const Buttons = () => {
  const {goodButton,badButton,neutralButton}=useUnicafeButtons()
  return (
    <div>
      <h2>give feedback</h2>
      <button onClick={goodButton}>good</button>
      <button onClick={neutralButton}>neutral</button>
      <button onClick={badButton}>bad</button>
    </div>
  )
}

export default Buttons
