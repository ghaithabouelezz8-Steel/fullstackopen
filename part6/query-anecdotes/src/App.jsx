import { useState } from 'react'
import AnecdoteApp from './AnecdoteApp'

import NotificationContext from './NotificationContext'
const App = () => {

  const [notification,setNotification]=useState(null)
  return (
    
      <NotificationContext.Provider value={{notification,setNotification}}>
        <AnecdoteApp/>
    </NotificationContext.Provider>
  )
}

export default App