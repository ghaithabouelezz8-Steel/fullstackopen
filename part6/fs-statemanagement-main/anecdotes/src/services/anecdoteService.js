const baseUrl='http://localhost:3001/anecdotes'

const getAll=async()=>{
    const response= await fetch(baseUrl)
    if(!response.ok)
    {throw new Error('not able to fetch')}
    return await response.json()
}

const createNew=async(content)=>{
    const response=await fetch(baseUrl,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({content,votes:0})

    })

    if(!response.ok){
        throw new Error('not able to create any')
    }

    return response.json()
}

const update=async(id,anecdote)=>{
const response=await fetch(`${baseUrl}/${id}`,{
    method:'PUT',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(anecdote)
})
if(!response.ok)
{throw new Error('can not update')}
return response.json()
}
const remove=async(id)=>{
const response=await fetch(`${baseUrl}/${id}`,{
    method:'DELETE',
    headers:{'Content-Type':'application/json'}
})
if(!response.ok)
{throw new Error('failed to delete')}

}
export default {getAll,createNew,update,remove}