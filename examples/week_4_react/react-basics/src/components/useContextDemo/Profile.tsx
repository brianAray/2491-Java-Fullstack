import React, { useContext } from 'react'
import type { User } from './useContextDemo'
import { DashboardContext } from './context'

interface ProfileProps {

}

function Profile({}: ProfileProps) {
    const user = useContext(DashboardContext);
  return (
    <>
        {user?.name}
    </>
  )
}

export default Profile