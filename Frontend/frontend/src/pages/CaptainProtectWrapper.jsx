import React, {useContext, useEffect, useState} from 'react'
import { CaptainDataContext } from '../context/CaptainContext'
import { useNavigate } from 'react-router-dom'


const CaptainProtectWrapper = ({
    children
}) => {

   const token = localStorage.getItem("token");
    const navigate = useNavigate();
    const { captain, setCaptain } = useContext(CaptainDataContext);
    const [ isLoading, setIsLoading ] = useState(true);

    useEffect(() => {
        if(!token) {
            navigate("/captain-login");
        }
    }, [token, navigate]);

    axios.get(`${import.meta.env.VITE_API_URL}/captains/profile`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }).then(response => {
        if(response.status === 200) {
            setCaptain(response.data.captain);
            setIsLoading(false);
        }
    }).catch(error => {
        console.log(error);
        localStorage.removeItem('token')
        navigate('/captain-login');
        setIsLoading(false);
    })

    if(isLoading) {
        return (
            <div>Loading...</div>
        )
    }

  return (
    <>
        {children} 
    </>
  )
}

export default CaptainProtectWrapper
