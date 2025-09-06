import React from 'react'
import styled from 'styled-components'

interface HeaderProps {
    children?: React.ReactNode
}

function Header({ children }: HeaderProps) {
    return (
        <Container>
            {children}
        </Container>
    )
}

const Container = styled.div`
    background-color: #1E293B;
    height: 60px;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    color: white;
    padding-left: 20px;
    
    h1, h2, h3, h4, h5, h6 {
        margin: 0;
    }
`

export default Header