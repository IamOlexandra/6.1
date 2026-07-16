import {
    OfficeGroupStyled,
        OfficeSubtitleStyled,
        OfficeTableStyled,
            OfficeRowStyled,
                OfficeTextGroupStyled,
                    OfficeFancyTextStyled,
                    OfficeNormalTextStyled,
                    OfficeLittleTextStyled
} from "./styled";

export default function OfficeOrders({data}) {
    return(
        <OfficeGroupStyled>
            <OfficeSubtitleStyled>Мої замовлення</OfficeSubtitleStyled>
            <OfficeTableStyled>
                <OfficeRowStyled>
                    <OfficeTextGroupStyled>
                       <OfficeLittleTextStyled>29.08.2025</OfficeLittleTextStyled>
                       <OfficeFancyTextStyled>№12359652352</OfficeFancyTextStyled>
                    </OfficeTextGroupStyled>
                    <OfficeTextGroupStyled>
                       <OfficeFancyTextStyled>Сума:</OfficeFancyTextStyled>
                       <OfficeNormalTextStyled>1499 грн</OfficeNormalTextStyled>
                    </OfficeTextGroupStyled>
                    <OfficeTextGroupStyled>
                       <OfficeFancyTextStyled>Статус:</OfficeFancyTextStyled>
                       <OfficeNormalTextStyled>Комплектується</OfficeNormalTextStyled>
                    </OfficeTextGroupStyled>
                </OfficeRowStyled>
                <OfficeRowStyled>
                    <OfficeTextGroupStyled>
                       <OfficeLittleTextStyled>29.08.2025</OfficeLittleTextStyled>
                       <OfficeFancyTextStyled>№12359652352</OfficeFancyTextStyled>
                    </OfficeTextGroupStyled>
                    <OfficeTextGroupStyled>
                       <OfficeFancyTextStyled>Сума:</OfficeFancyTextStyled>
                       <OfficeNormalTextStyled>1499 грн</OfficeNormalTextStyled>
                    </OfficeTextGroupStyled>
                    <OfficeTextGroupStyled>
                       <OfficeFancyTextStyled>Статус:</OfficeFancyTextStyled>
                       <OfficeNormalTextStyled>Комплектується</OfficeNormalTextStyled>
                    </OfficeTextGroupStyled>
                </OfficeRowStyled>
                <OfficeRowStyled>
                    <OfficeTextGroupStyled>
                       <OfficeLittleTextStyled>29.08.2025</OfficeLittleTextStyled>
                       <OfficeFancyTextStyled>№12359652352</OfficeFancyTextStyled>
                    </OfficeTextGroupStyled>
                    <OfficeTextGroupStyled>
                       <OfficeFancyTextStyled>Сума:</OfficeFancyTextStyled>
                       <OfficeNormalTextStyled>1499 грн</OfficeNormalTextStyled>
                    </OfficeTextGroupStyled>
                    <OfficeTextGroupStyled>
                       <OfficeFancyTextStyled>Статус:</OfficeFancyTextStyled>
                       <OfficeNormalTextStyled>Комплектується</OfficeNormalTextStyled>
                    </OfficeTextGroupStyled>
                </OfficeRowStyled>
            </OfficeTableStyled>
        </OfficeGroupStyled>
    );
}