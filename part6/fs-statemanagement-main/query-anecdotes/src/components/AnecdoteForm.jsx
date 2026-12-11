
import useNotify from '../hooks/useNotify'
import { useAnecdotes } from '../hooks/useAnecdotes'

const AnecdoteForm = () => {
    const {addAnecdote}=useAnecdotes()
    const { setNotification } = useNotify()


  return (
    <div>
      <h3>create new</h3>
      <form onSubmit={(e)=>{
        e.preventDefault()
      
        addAnecdote(e.target.anecdote.value)
        setNotification(`anecdote ${e.target.anecdote.value} created`)
        e.target.reset()}}>
        <input name="anecdote" />
        <button type="submit">create</button>
      </form>
    </div>
  )
}

export default AnecdoteForm