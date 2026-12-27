import React from 'react'
import * as H from './Styles'
import lista from '../../assets/img/lista.webp'
import tarefa from '../../assets/img/tarefa.webp'

export const Home = () => {
  return (
    <H.home>
      <H.homeContainer>

        <div className="imgContainer">
          <img className="float esquerda" src={lista} alt="Imagem de uma tarefa" />
        </div>

        <div className="titles">
          <h1>Bem-vindo ao TaskMap</h1>
          <h2>Sua solução de gerenciamento de tarefas</h2>
        </div>

        <div className="description">
          <p>Organize suas tarefas de forma eficiente e produtiva.</p>
          <p>Gerencie seus projetos e alcance seus objetivos com facilidade.</p>
        </div>

        <div className="imgContainer">
          <img className="float direita" src={tarefa} alt="Imagem de uma lista de tarefas" />
        </div>

      </H.homeContainer>
    </H.home>
  )
}