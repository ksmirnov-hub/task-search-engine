import { useState, useEffect  } from 'react'
import mockData from '../api/mockData.json';

const useProjects = (search = '') => {
    const [data, setData] = useState();
    const [isLoading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
            const data = await new Promise((resolve) => {
                setLoading(true);
                setTimeout(() => {
                    const fullData = search ? mockData.filter(item => item.name.toLowerCase().includes(search.toLowerCase())) : mockData
                    resolve(fullData);
                }, 1000)
            })
            setData(data)
            } catch (error) {
                setError(error)
            } finally {
                setLoading(false)
            }

        }
        fetchDetails();
    }, [search])

     return { data, isLoading, error };
}
const useDescription = (id) => {
    const [data, setData] = useState(null);
    const [isLoading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
            const data = await new Promise((resolve) => {
                setTimeout(() => {
                    const filtered = mockData.filter(item => item.id === id)[0]
                    
                    resolve(filtered);
                }, 1000)
            })
            setData(data)
            } catch (error) {
                setError(error)
            } finally {
                setLoading(false)
            }

        }
        fetchDetails();
    }, [])

     return { data, isLoading, error };
}

export {useProjects, useDescription};