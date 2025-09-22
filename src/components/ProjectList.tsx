import React, { useState } from 'react'
import { initialProjects } from '../data/projects'
import type { Project } from '../data/types'
import ProjectCard from './ProjectCard'
import FilterButton from './FilterButton'

const ProjectList:React.FC = () => {

    const [category, setCategory] = useState<string>('')


    const projects: Project[] = initialProjects

    const filteredProjects = projects.filter(project => project.code === category)
    

  return (

    <>
    <h1>My Projects</h1>   

    <FilterButton category={category} setCategory={setCategory} />

    {filteredProjects.map((project: Project) => (
        <ProjectCard project={project}  />
    ))}

    </>

  )
}

export default ProjectList