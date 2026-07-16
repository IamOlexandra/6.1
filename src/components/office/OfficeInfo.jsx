import {
    OfficeGroupStyled,
        OfficeSubtitleStyled,
        OfficeFormStyled,
            OfficeFormContainerStyled,
                OfficeFormGroupStyled,
                    OfficeLabelStyled,
                    OfficeInputStyled,
            OfficeFormButtonStyled
} from "./styled";

export default function OfficeInfo() {
    return(
        <OfficeGroupStyled>
            <OfficeSubtitleStyled>Особиста інформація</OfficeSubtitleStyled>
            <OfficeFormStyled>
                <OfficeFormContainerStyled>
                    <OfficeFormGroupStyled>
                        <OfficeLabelStyled htmlFor="name">Імʼя*</OfficeLabelStyled>
                        <OfficeInputStyled name="name" placeholder="Ваше імʼя"/>
                    </OfficeFormGroupStyled>
                    <OfficeFormGroupStyled>
                        <OfficeLabelStyled htmlFor="secondName">Прізвище*</OfficeLabelStyled>
                        <OfficeInputStyled name="secondName" placeholder="Ваше прізвище"/>
                    </OfficeFormGroupStyled>
                    <OfficeFormGroupStyled>
                        <OfficeLabelStyled htmlFor="tel">Номер телефону*</OfficeLabelStyled>
                        <OfficeInputStyled name="tel" placeholder="+38 (0__) ___-__-__"/>
                    </OfficeFormGroupStyled>
                    <OfficeFormGroupStyled>
                        <OfficeLabelStyled htmlFor="town">Місто доставки*</OfficeLabelStyled>
                        <OfficeInputStyled name="town" placeholder="Ваше місто"/>
                    </OfficeFormGroupStyled>
                    <OfficeFormGroupStyled>
                        <OfficeLabelStyled htmlFor="novaPoshta">Номер відділення Нової Пошти*</OfficeLabelStyled>
                        <OfficeInputStyled name="novaPoshta" placeholder="1"/>
                    </OfficeFormGroupStyled>
                </OfficeFormContainerStyled>
                <OfficeFormButtonStyled type="submit">Зберегти зміни</OfficeFormButtonStyled>
            </OfficeFormStyled>
        </OfficeGroupStyled>
    );
}