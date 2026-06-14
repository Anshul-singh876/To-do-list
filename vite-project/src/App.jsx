import { useState } from 'react'
import React from 'react'
import Counter from './Counter'
import Togglebutton from './Togglebutton'
import InputApp from './InputApp'
import AddUser from './AddUser'
import DisplayUser from './DisplayUser'

const App = () =>{
    const [user , setUser] = useState('')
    return(
        <div>
            <Counter />
            {/* <Togglebutton /> */}
            {/* <InputApp /> */}
            {/* <AddUser setUser={setUser} /> */}
            {/* <DisplayUser user={user} /> */}

        </div>
    )
}
export default App