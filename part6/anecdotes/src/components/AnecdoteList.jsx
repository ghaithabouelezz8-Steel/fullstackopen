import { useAnecdotes,useAnecdotesActions,useAnecdotesFilter } from "../store"

const AnecdoteList=()=>{
const anecdotes=useAnecdotes()
const {updateVotes}=useAnecdotesActions()
const filter=useAnecdotesFilter()
const {remove}=useAnecdotesActions()
return(
    <div>
          
      {anecdotes.filter(a=>a.content.includes(filter)).toSorted((a,b)=>b.votes-a.votes).map((anecdote) => (
        <div key={anecdote.id}>
        <div>{anecdote.content}</div>
          <div>
            has {anecdote.votes} votes
            <button onClick={() => updateVotes(anecdote.id)}>vote</button>
            {anecdote.votes===0 && <button onClick={()=>remove(anecdote.id)} >delete</button>}
          </div>
        </div>
      ))}
    </div>
)

}
export default AnecdoteList