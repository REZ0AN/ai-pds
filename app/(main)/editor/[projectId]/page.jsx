'use client'
import React from 'react'
import { useParams } from 'next/navigation'
const Editor = async () => {
    const { projectId } = await useParams();
  return (
    <div>Editor for project {projectId}</div>
  )
}

export default Editor