import { useEffect } from 'react'
import AnecdoteForm from './components/AnecdoteForm'
import AnecdoteList from './components/AnecdoteList'
import Filter from './components/Filter'
import { useAnecdotesActions } from './store'
import anecdoteService from '../services/anecdoteService'
import Notification from "./components/Notification"

const App = () => {
  const {initialize}=useAnecdotesActions()
  useEffect(()=>{
   initialize()
  },[initialize])
  return (
    <div>
      <Notification />
      <h2>Anecdotes</h2>
      <Filter/>
      <AnecdoteList />
      <AnecdoteForm />
    </div>
  )
}

export default App