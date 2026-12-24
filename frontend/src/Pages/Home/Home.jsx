import React from 'react'
import * as H from './Styles'

export const Home = () => {
  return (
    <H.home>
      <H.homeContainer>
        <div className="titles">
          <h1>Bem-vindo ao TaskMap</h1>
          <h2>Sua solução de gerenciamento de tarefas</h2>
        </div>

        <div className="description">
          <p>Organize suas tarefas de forma eficiente e produtiva.</p>
          <p>Gerencie seus projetos e alcance seus objetivos com facilidade.</p>
        </div>
      </H.homeContainer>

    </H.home>
  )
}
