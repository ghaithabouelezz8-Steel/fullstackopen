import { assert, beforeEach, describe, expect, it,vi,afterEach } from 'vitest'
import { renderHook, act, render,cleanup } from '@testing-library/react'
import useAnecdoteStore,{useAnecdotesActions,useAnecdotes,useAnecdotesFilter} from './store'
import anecdoteService from './services/anecdoteService'
import AnecdoteList from './components/AnecdoteList'
import userEvent from '@testing-library/user-event'


vi.mock('./services/anecdoteService',()=>({
    default:{
        getAll:vi.fn(),
        createNew:vi.fn(),
        update:vi.fn()
    }
}))
beforeEach(()=>{useAnecdoteStore.setState({anecdotes:[],filter:''})
vi.clearAllMocks()})

afterEach(() => {
    cleanup()
})


describe('useAnecdotesActions',()=>{
    it('the state is initialized with the anecdotes returned by the backend',async()=>{
        const mockAnecdotes=[{id:1,content:'Test',votes:0}]
        anecdoteService.getAll.mockResolvedValue(mockAnecdotes)
        const {result}=renderHook(()=>useAnecdotesActions())
        await act(async()=>{
        await  result.current.initialize()
        })

        const {result:anecdotesResult}=renderHook(()=>useAnecdotes())
        expect(anecdotesResult.current).toEqual(mockAnecdotes)

    })

    it('the component displaying anecdotes receives the anecdotes from the store sorted by votes.',
    async()=>{
        const mockAnecdotes=[{id:1,content:'test1',votes:0},
            {id:2,content:'test2',votes:2}]

            anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

            const {result}=renderHook(()=>useAnecdotesActions())
            await act(async()=>{
                await result.current.initialize()
            })
            
            const screen=render(<AnecdoteList/>)
            const showingAnecdotes=screen.getAllByText(/votes/)
            expect(showingAnecdotes[0].textContent).toContain('has 2 votes')
            expect(showingAnecdotes[1].textContent).toContain('has 0 votes')
           
            

    }
    )

    it('the correct React component receives a properly filtered list of anecdotes.',
        async()=>{
            const mockAnecdotes=[{id:1,content:'jimmy',votes:0},
            {id:2,content:'kim',votes:2}]

            anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

            const {result}=renderHook(()=>useAnecdotesActions())

            await act(async()=>{
                await result.current.initialize()
            })
            
            act(()=>{
                result.current.setFilter('jim')
            })

            const screen=render(<AnecdoteList/>)

            expect(screen.getByText('jimmy')).toBeTruthy()
            expect(screen.queryByText('kim')).toBeNull()

            
            

        }
    )
    it('voting increases the number of votes for an anecdote',
        async()=>{
            const mockAnecdotes=[{id:1,content:'jimmy',votes:0},
            {id:2,content:'kim',votes:2}]

            anecdoteService.getAll.mockResolvedValue(mockAnecdotes)

            const {result}=renderHook(()=>useAnecdotesActions())
                const user=userEvent.setup()
            await act(async()=>{
                await result.current.initialize()
            })

            const screen=render(<AnecdoteList/>)

            const votingButtons= screen.getAllByRole('button',{name:'vote'})
             await anecdoteService.update.mockResolvedValue({...mockAnecdotes[1],votes: mockAnecdotes[1].votes  +1})
            await user.click(votingButtons[0])
           
            const showingAnecdotes=screen.getAllByText(/votes/)
            expect(showingAnecdotes[0].textContent).toContain('has 3 votes')
            
        }
    )
})