import {
    OfficeStyled,
        OfficeContainerStyled,
            OfficeTitleStyled,
            OfficeWrapStyled,
            OfficeLeaveStyled
} from "./styled";
import OfficeInfo from "./OfficeInfo";
import OfficeOrders from "./OfficeOrders";

export default function Office() {
    return(
        <OfficeStyled>
            <OfficeContainerStyled>
                <OfficeTitleStyled>Кабінет</OfficeTitleStyled>
                <OfficeWrapStyled>
                        <OfficeInfo/>
                        <OfficeOrders/>
                </OfficeWrapStyled>
                <OfficeLeaveStyled type="button">Вийти з кабінету</OfficeLeaveStyled>
            </OfficeContainerStyled>
        </OfficeStyled>
    );
}