import { useEffect } from "react"
import { useAnecdotesMessage } from "../store"
import { useAnecdotesActions } from "../store"
import { useAnecdoteNotificationId } from "../store"
const Notification = () => {
  const message=useAnecdotesMessage()
  const {clearNotification}=useAnecdotesActions()
  const notificationId=useAnecdoteNotificationId()
  const style = {
    border: "solid",
    padding: 10,
    borderWidth: 1,
    marginBottom: 10,
  }
  useEffect(()=>{
     if(!message)
    return 

    const timer=setTimeout(() => {
    clearNotification()
  }, 5000)
 return ()=> clearTimeout(timer)
},[message,clearNotification,notificationId])

if (!message)
  return null
 
  return (
    <div style={style} data-testid="notification" >you voted '{message}'</div>
  )
}

export default Notification
