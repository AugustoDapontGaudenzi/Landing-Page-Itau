import Styled from "styled-components"

export const Header =Styled.header`
        display:flex;
        justify-content:center;
        width:100vw;
        height:80px;
        background-color:#ec7000;
    
`
export const Container =Styled.div
`
        width:100%;
`   

export const ContainerItens =Styled.div`
    display:flex;
    align-itens:center;
    justify-content:space-between;
    height:100%;
    max-width:1246px;
    padding: 0 15px;
    margin:0 auto;
    cursor:pointer;

` 
export const ContainerImg = Styled.img`
    display:flex;
    align-itens:center;
    margin:0 20px;
    cursor:pointer;
`

export const Ul = Styled.ul`
    display:flex;
    align-itens:center;
    justify-content:center;
    gap:40px;
    margin: 0 20px 0 0;
`
export const Li = Styled.li`
    list-style:none;
    cursor:pointer;
`

export const ButtonItemMenu = Styled.button`
    display:flex;
    align-itens:center;
    background-color:transparent;
    border:none;
    font-weight:bold;
    color:white;
    gap:10px;
    cursor:pointer;

`
export const DivButtonAccess = Styled.div`
        display: flex;
        align-itens:center;
        height:70%;
        padding: 0 20px;
        background-color:#106eb0;
        border-radius:3px;
        cursor:pointer;
`

export const ButtonAccess = Styled.button`
        display: flex;
        align-itens:center;
        background-color:transparent;
        border:none;
        gap:5px;
        color:white;
        font-size:25px;
        font-weight:bold;
        height:100%;
        cursor:pointer;
`