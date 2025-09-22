import React from 'react'
import type { Project } from '../data/types'


interface ProjectCardProps {
  project: Project
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {

  return (

    <div>
        
        <div key={project.id}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <img src={project.image} alt="" />
        </div>
   
    </div>

  )
}

export default ProjectCard