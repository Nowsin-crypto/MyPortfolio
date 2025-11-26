'use client'

import React, { createContext, useState, useContext } from "react"

type DanceContextType = {
  isDancing: boolean
  setIsDancing: React.Dispatch<React.SetStateAction<boolean>>
}

const DanceContext = createContext<DanceContextType>({
  isDancing: false,
  setIsDancing: () => {},
})

export function useDance() {
  return useContext(DanceContext)
}

export default function DanceProvider({ children }: { children: React.ReactNode }) {
  const [isDancing, setIsDancing] = useState(false)

  return (
    <DanceContext.Provider value={{ isDancing, setIsDancing }}>
      {children}
    </DanceContext.Provider>
  )
}
