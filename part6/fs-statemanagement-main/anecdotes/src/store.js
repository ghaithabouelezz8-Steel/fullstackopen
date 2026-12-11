
import { create } from 'zustand'
import anecdoteService from './services/anecdoteService'




const useAnecdoteStore = create((set,get) => ({
  anecdotes: [],
  filter:'',
  message:null,
  notificationId:0,
  actions: {
    
    add:async(content)=>
      {const created= await anecdoteService.createNew(content)
        set(
        state=>
          ({
            anecdotes:state.anecdotes.concat(created)
          })
      )},
      setFilter:(value)=>set(()=>({
       filter:value
      })),
initialize:async()=>{const anecdotes=await anecdoteService.getAll()
  set(()=>({anecdotes}))},
  updateVotes:async(id)=>{
    const anecdote=get().anecdotes.find(a=>a.id===id)
    const updated=await anecdoteService.update(id,{...anecdote,votes:anecdote.votes+1})
    const notification=anecdote.content
    set(state=>({anecdotes:state.anecdotes.map(a=>a.id===id?updated:a),
      message:notification,
      notificationId:state.notificationId+1
    }))},
    
    clearNotification:()=>{
      set(()=>({message:null}))
    }
    ,

    remove:async(id)=>{
      await anecdoteService.remove(id)
      set(state=>({anecdotes:state.anecdotes.filter(a=>a.id!==id)}))
    }
}}))

export const useAnecdotes = () => useAnecdoteStore((state) => state.anecdotes)
export const useAnecdotesMessage=()=>useAnecdoteStore((state)=>state.message)
export const useAnecdotesActions=()=>useAnecdoteStore((state)=>state.actions)
export const useAnecdotesFilter=()=>useAnecdoteStore(state=>state.filter)
export const useAnecdoteNotificationId=()=>useAnecdoteStore(state=>state.notificationId)
export default  useAnecdoteStore
