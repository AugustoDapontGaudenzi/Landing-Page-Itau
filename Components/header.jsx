import React from "react";
import LogoItau from "../assets/logo.svg"
import ItemMenu from "./itemMenu";
import IconUser from "../assets/icon-user.svg"
import * as S from "./Styles"

export default function Header(){
    return(
        <S.Header>
            <S.Container>
             <S.ContainerItens>
                    <div>
                        <S.ContainerImg src={LogoItau} alt="logo-itau"/>
                    </div>
                    <S.Ul>
                        <S.Li>
                            <ItemMenu name="Para você"/>            
                        </S.Li>
                        <S.Li>
                            <ItemMenu  name="Para empresas"/>            
                        </S.Li>
                        <S.Li>
                            <ItemMenu  name="Serviços"/>            
                        </S.Li>
                        <S.Li>
                            <ItemMenu  name="Ajuda"/>            
                        </S.Li>
                    </S.Ul>
                    <S.DivButtonAccess>
                        <S.ButtonAccess>
                            <img src={IconUser} alt="Icon-User"/>
                            <span>Acessar Conta</span>
                        </S.ButtonAccess>
                    </S.DivButtonAccess>
                </S.ContainerItens>
            </S.Container>.
        </S.Header>
        )}