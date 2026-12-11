
import { useEffect } from "react"
import useNotify from "../hooks/useNotify"

const Notification = () => {
 const { notification, setNotification } = useNotify()
  const style = {
    border: "solid",
    padding: 10,
    borderWidth: 1,
    marginBottom: 5,
  }
  useEffect(()=>{
    const timer=setTimeout(()=>{
      setNotification(null)
    },5000)
    return ()=>clearTimeout(timer)
  },[notification])

  if (!notification) return null

  return <div data-testid="notification" style={style}>{notification}</div>
}

export default Notification
