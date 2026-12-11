
import AnecdoteForm from './components/AnecdoteForm'
import Notification from './components/Notification'
import { useAnecdotes } from './hooks/useAnecdotes'
import { useContext } from 'react'
import NotificationContext from './NotificationContext'


const AnecdoteApp=()=>{
    const {setNotification}=useContext(NotificationContext)
  const {anecdotes,isPending,isError,handleVotes}=useAnecdotes()

 


  if(isPending)
    return <div>loading data...</div>

    if(isError)
    return <div>anecdote service not available due to problems in server</div>


    return(

            <div>
      <h3>Anecdote app</h3>

      <Notification />
      <AnecdoteForm />

      {anecdotes.map((anecdote) => (
        <div key={anecdote.id}>
          <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes}
            <button onClick={() => {
              handleVotes(anecdote)
              setNotification(`anecdote ${anecdote.content} was voted`)
            }}>vote</button>
          </div>
        </div>
      ))}
    </div>
    )
}
export default AnecdoteApp