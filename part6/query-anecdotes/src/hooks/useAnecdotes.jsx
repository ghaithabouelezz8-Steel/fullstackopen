import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getAnecdotes,createAnecdote,updateAnecdote } from '../requests'
import useNotify from './useNotify'

export const useAnecdotes=()=>{
  const {  setNotification } = useNotify()
     const queryClient=useQueryClient()

     const result = useQuery(
    {
      queryKey:['anecdotes'],
      queryFn:getAnecdotes,
      refetchOnWindowFocus: false
    }
  )

   const updateAnecdoteMutation=useMutation({
    mutationFn:updateAnecdote,
    onSuccess:async()=>{
     await queryClient.invalidateQueries({queryKey:['anecdotes']})
    }
  })

  const newAnecdoteMutation=useMutation(
        {mutationFn:createAnecdote,
          onSuccess:async()=>{
         await queryClient.invalidateQueries({queryKey:['anecdotes']})
          },
          onError:()=>{
            setNotification(`too short anecdote, must have length 5 or more`)
          }
        }
      )

      return{
        anecdotes:result.data,
        isPending:result.isPending,
        isError:result.isError,
        addAnecdote:(content)=>newAnecdoteMutation.mutate({content,votes:0}),
        handleVotes:(anecdote)=>updateAnecdoteMutation.mutate({...anecdote,votes:anecdote.votes+1})
      }
}