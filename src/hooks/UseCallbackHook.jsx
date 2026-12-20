import React, { useCallback, useEffect } from 'react'

const UseCallbackHook = () => {

    // const checkNetworkConnectivityStatus = () => {
    //     console.log("The system is connected to online");
    // }
    const checkNetworkConnectivityStatus = useCallback(() => {
        console.log("The system is connected to online");
    }, [])

    useEffect(() => {
        const timer = setInterval(() => {
            checkNetworkConnectivityStatus();
        }, 3000)

        return () => {
            clearInterval(timer);
        }
    }, [checkNetworkConnectivityStatus])




    return (
        <div>UseCallback


        </div>
    )
}

export default UseCallbackHook