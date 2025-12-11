import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useDebounce } from './hoooks/useDebounce'

function App() {


    const [value, setValue] = useState('')
    
    const [apiRes, setApiRes] = useState(null)
    
    const getData = async () => {
        try {
            let res = await fetch('https://jsonplaceholder.typicode.com/users', {
                method: 'GET',
            })
            let result = await res.json()
            setApiRes(result)
        } catch (e) {
            console.log(e);
            setApiRes([])
            
        }
    }
    
    const { searchResults } = useDebounce(value, apiRes)

    useEffect(() => {
        getData()
    }, [])


    return (
        <>
            <div>
                <input type="text" value={value} onChange={(e) => setValue(e.target.value)} />
                <div>
                    
                    <ul>
                        {
                            searchResults?.map(curr => (
                                <li>{curr.name}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </>
    )
}

export default App
