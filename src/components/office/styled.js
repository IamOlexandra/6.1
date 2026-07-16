import '@fontsource/inter';
import '@fontsource/nunito-sans';

import styled from 'styled-components';

export const OfficeStyled = styled.section`
    width: 100%;
    height: fit-content;
    background-color: #fef3db;
    font-family: "Inter", sans-serif;
    font-size: 14px;
    line-height: 150%;
`;
    export const OfficeContainerStyled = styled.div`
        box-sizing: border-box;
        width: 375px;
        padding: 64px 20px 48px;
        margin: 0 auto;
        @media (width > 744px) {
            width: 744px;        
        }
        @media (width > 1352px) {
            width: 1312px;
        }
    `;
        export const OfficeTitleStyled = styled.h1`
            font-family: "Nunito sans", sans-serif;
            font-size: 36px;
            text-align: center;
            line-height: 120%;
            letter-spacing: -1%;
            margin-bottom: 48px;
        `;
        export const OfficeWrapStyled = styled.div`
            @media (width > 1352px) {
                display: flex;
                flex-direction: row-reverse;
                gap: 32px;
            }
        `;
            export const OfficeGroupStyled = styled.div`
                &:nth-child(1) {
                    width: 100%;
                }
            `;
                export const OfficeSubtitleStyled = styled.h2`
                    font-size: 20px;
                    text-align: center;
                    line-height: 140%;
                    letter-spacing: -1%;
                    margin-bottom: 16px;
                `;
                export const OfficeFormStyled = styled.form`
                    padding-top: 8px;
                    padding-bottom: 32px;
                `;
                    export const OfficeFormContainerStyled = styled.div`
                        display: flex;
                        flex-direction: column;
                        gap: 24px;
                        width: 100%;
                        @media (width > 744px) {
                            display: grid;
                            grid-template-columns: repeat(2, 1fr);
                            grid-template-rows: repeat(3, 1fr);
                            grid-column-gap: 32px;
                            grid-row-gap: 24px;
                        }
                    `;
                    export const OfficeFormGroupStyled = styled.div`
                        display: flex;
                        flex-direction: column;
                        @media (width > 744px) {
                            &:nth-child(1) {
                                grid-area: 1 / 1 / 2 / 2;
                            }
                            &:nth-child(2) {
                                grid-area: 1 / 2 / 2 / 3;
                            }
                            &:nth-child(3) {
                                grid-area: 2 / 1 / 3 / 3;
                            }
                            &:nth-child(4) {
                                grid-area: 3 / 1 / 4 / 2;
                            }
                            &:nth-child(5) {
                                grid-area: 3 / 2 / 4 / 3;
                            }
                        }
                    `;
                        export const OfficeLabelStyled = styled.label`
                            font-size: 14px;
                            margin-bottom: 8px;
                        `;
                        export const OfficeInputStyled = styled.input`
                            font-size: 14px;
                            padding: 8px;
                            background-color: transparent;
                            border: solid 1px #00000026;
                            border-radius: 16px;
                            transition: all 100ms ease-in-out;
                            &:hover, &:focus {
                                border-color: #fbc74c;
                                outline: none;
                            }
                        `;
                    export const OfficeFormButtonStyled = styled.button`
                        display: block;
                        width: 100%;
                        padding: 6px 12px;
                        font-weight: 500;
                        background-color: #fbc74c;
                        border: solid 1px transparent;
                        border-radius: 100px;
                        cursor: pointer;
                        transition: all 100ms ease-in-out;
                        margin-top: 24px;
                        &:hover, &:focus {
                            background-color: #c89f3c;
                            border-color: #644f1e;
                        }
                        @media (width > 744px) {
                            width: fit-content;
                            height: fit-content;
                            margin: 24px auto 0;
                        }
                    `;
                export const OfficeTableStyled = styled.ul`
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                `;
                    export const OfficeRowStyled = styled.li`
                        display: flex;
                        height: 48px;
                        gap: 16px;
                    `;
                        export const OfficeTextGroupStyled = styled.div`
                            &:nth-child(1) {
                                width: 250px;
                            }
                            &:nth-child(3) {
                                display: none;
                            }
                            @media (width > 744px) {
                                &:nth-child(2) {
                                    width: 200px;
                                }
                                &:nth-child(3) {
                                    display: block;
                                    width: 158px;
                                }
                            }
                        `;
                            export const OfficeFancyTextStyled = styled.p`
                                font-size: 16px;
                                font-weight: 600;
                            `;
                            export const OfficeNormalTextStyled = styled.p`
                                
                            `;
                            export const OfficeLittleTextStyled = styled.p`
                                font-size: 12px;
                            `;
        export const OfficeLeaveStyled = styled.button`
            display: block;
            font-family: inherit;
            margin: 48px auto 0;
            background-color: #0000000d;
            border: solid 1px transparent;
            border-radius: 16px;
            font-weight: 500;
            padding: 6px 12px;
            cursor: pointer;
            transition: all 100ms ease-in-out;
            &:hover, &:focus {
                background-color: #00000026;
                border-color: #00000080;
            }
            @media (width > 1352px) {
                margin-top: 22px;
            }
        `;