import { useEffect, useState } from "react"


let timeout;

export const useDebounce = (inputValue, searchData) => {

    const [searchResults, setResults] = useState([])


    const searchedResults = () => {
        setResults(searchData.map(curr => {
            if (curr.name.includes(inputValue)) {
                console.log(curr)
                return curr
            }
        }))
    }


    useEffect(() => {
        timeout && clearTimeout(timeout)
        if (!timeout) {
            timeout = setTimeout(() => {
                setResults(searchedResults())
            }, 200)
        }

    }, [inputValue])



    return {
        searchResults
    }

}