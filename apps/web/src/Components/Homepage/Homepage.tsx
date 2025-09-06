import React from 'react'
import styled from 'styled-components'
import Header from '../Modules/Header.tsx'
import skolepc from '../Images/skolepc.jpg'


function Homepage() {
  return (
    <Container>
      <Header>
        <h2>Rett-Ferdig</h2>
      </Header>
      <Content>
        <LeftSide>
          <h1>Velkommen til Rett-Ferdig</h1>
          <h3>Rask og rettferdig retting av prøver og oppgaver med AI.</h3>
          <h3>Spar tid og gi bedre tilbakemeldinger.</h3>
          <Button>Kom i gang</Button>
        </LeftSide>
        <RightSide>
          <img src={skolepc} alt="skolepc" />
        </RightSide>
      </Content>
    </Container>
  )
}

const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
`

const Content = styled.div`
  display: flex;
  flex: 1;
  width: 100%;
`

const LeftSide = styled.div`
  flex: 1;
  padding: 20px;
  background-color: #f0f0f0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

const RightSide = styled.div`
  flex: 1;
  padding: 20px;
  background-color: #f0f0f0;
  display: flex;
  justify-content: center;
  align-items: center;
  
  img {
    max-width: 100%;
    max-height: 300px;
    object-fit: contain;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  }
`

const Button = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 20px;

  width: 50%;
  &:hover {
    background-color: #0056b3;
  }
`

export default Homepage