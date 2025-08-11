import React from "react";
import * as S from "./service_styles"
import PhoneIcon from "../assets/icon-phone.svg"
import ItemList from "./itemList";
import SolutionIcon from"../assets/icon-solutions.svg"
import OptionsIcon from "../assets/icon-options.svg"
import CardIcon from "../assets/icon-card.svg"
import CellPhone from "../assets/phone.png"


export default function SectionService(){
    return(
        <S.Section>
            <S.Container>
                <S.DivLeft>
                    <S.Span>Serviços Exclusivos</S.Span>
                    <S.H2>Gerencie suas finanças sem sair de casa</S.H2>
                    <S.P>Veja como você pode cuidar das suas finanças pelo app Itaú
                        de forma segura, rápida e o melhor, no conforto da sua casa.
                    </S.P>
                        <S.Ul>
                            <S.Li>
                             <ItemList 
                             img={PhoneIcon} 
                             alt={"IconPhone"} 
                             p={"Acompanhar sua conta,fazer transferências e pagamentos de onde estiver."}/>
                            </S.Li>

                            <S.Li>
                                <ItemList 
                                img={SolutionIcon} 
                                alt={"IconSolution"} 
                                p={"Soluções de empréstimos e negociações para organizar suas finanças."}/>
                            </S.Li>

                            <S.Li>
                                <ItemList 
                                img={OptionsIcon} 
                                alt={"IconOptions"} 
                                p={"Diversas opções de investimento, de acordo com o seu perfil de investidor."}/>
                            </S.Li>

                            <S.Li>
                                <ItemList
                                    img={CardIcon}
                                    alt={"IconCard"}
                                    p={"Acompanhe a fatura do seu cartão de crédito e faça compras online com o seu cartão virtual."}/>
                            </S.Li>
                        </S.Ul>
                </S.DivLeft>
            </S.Container>
            <S.DivRight>
                <S.Img src={CellPhone} alt="CellPhoneImg"/>
            </S.DivRight>
        </S.Section>
    )
}