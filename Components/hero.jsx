import React from "react";
import * as S from"./hero_style"
import ImageAppleStore from "../assets/btn-apple-store.svg"
import ImageGooglePlay from "../assets/btn-google-play.svg"
import WomanImage from "../assets/woman.png"
import Arrow from "../assets/arrow-explorer.svg"


export default function HeroSite(){
    return(
     <S.Section>
        <S.Container>
            <S.DivLeft>
                <S.H1> Tenha Seu Banco na palma da mão</S.H1>
                <S.P>Todas as operações que você precisa em um só
                   lugar.Simples, completo e feito para você.
                </S.P>
                <S.DivButtons>
                    <S.Button>
                        <img src={ImageAppleStore} alt="ImageAppleStore"/>
                    </S.Button>
                    <S.Button>
                        <img src={ImageGooglePlay} alt="ImageGooglePlay"/>
                    </S.Button>
                </S.DivButtons>
                <S.ButtonExplorer>
                    <img src={Arrow} alt="Arrow"/>
                    <S.Span>Continue explorando</S.Span>
                </S.ButtonExplorer>
            </S.DivLeft>
            <S.ImagWoman src={WomanImage} alt="WomanImage"/>
        </S.Container>
     </S.Section>  
    )
}