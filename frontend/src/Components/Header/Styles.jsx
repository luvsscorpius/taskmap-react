import styled from "styled-components";

export const Header = styled.header`
    background-color: ${(props) => props.theme.colors.maincolor};
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-direction: row;
    box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.4);
    position: relative;

    .menuicon, .logouticon {
        &:hover {
            opacity: 0.8;
            cursor: pointer;
        }  
    }

    @media (min-width: 1024px) {    
        position: relative;
        width: 90%;
        z-index: 100000;
        display: flex;  
        flex-direction: row;
        align-items: center;
        padding: 0 20px;
        border-radius: 0px 0px 20px 20px;
        margin: 0 auto;
        
        .menuicon, .logouticon {
            display: none;
        }
    }

`

export const nav = styled.nav`
    position: fixed;
    top: 0px;
    right: ${({ open }) => (open ? "0" : "-280px")};
    width: 50%;
    height: 300px;
    border-radius: 10px 0 0 10px;
    background-color: ${({ theme }) => theme.colors.maincolor};
    box-shadow: rgba(0, 0, 0, 0.15) 1.95px 1.95px 2.6px 2px;
    overflow: hidden;
    z-index: 10000;
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: space-between;

    .closeIcon {
        padding: 5px;
        color: ${(props) => props.theme.colors.headerFontColor};

        &:hover {
            opacity: 0.8;
            cursor: pointer;
        }  
    }

    hr {
        width: 100%;
    }

    transform: ${({ open }) => (open ? "translateX(0)" : "translateX(100%)")};
    opacity: ${({ open }) => (open ? "1" : "0")};
    transition: right 1990ms ease, transform 500ms ease, opacity 500ms ease;
    
    ul {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
        justify-content: center;  
        height: 100%;
  
        li {
            list-style: none;
            padding: 8px;
            display: flex;
            align-items: center;
            gap: 10px;
        
            a {
                text-decoration: none;
                color: ${(props) => props.theme.colors.headerFontColor};
                width: 100%;
                font-size: 16px;
                font-weight: bold;
            }

            .icon {
                color: ${(props) => props.theme.colors.headerFontColor};
            }
        }

        li:hover {
            opacity: 0.9;
            cursor: pointer;
        }   
    }

    @media (min-width: 1024px) {
        position: static;
        width: 100%;
        height: 100%;
        overflow: visible;
        opacity: 1;
        max-height: none;
        background: transparent;
        box-shadow: none;
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-end;

        transform: ${({ open }) => (open ? "translateX(100%)" : "translateX(0)")};
        opacity: ${({ open }) => (open ? "0" : "1")};

        .closeIcon, hr {
            display: none;
        }

        ul {
            flex-direction: row;
            align-items: center;
            justify-content: flex-end;
            gap: 10px;
            padding: 50px;
            width: 100%;

        li {
            list-style: none;
            display: flex;
            align-items: center;
            gap: 10px;
        
                a {
                    text-decoration: none;
                    color: ${(props) => props.theme.colors.headerFontColor};
                    width: 100%;
                    font-size: 18px;
                    font-weight: bold;
                }

                .icon {
                    display: none;
                    color: ${(props) => props.theme.colors.headerFontColor};
                }
            }
        }
    }
`

export const logoContent = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    padding: 10px;

    p {
     font-weight: bold;
     font-size: 1.5rem;
     color: ${(props) => props.theme.colors.headerFontColor}
    }

    @media (min-width: 1024px) {
        width: 10%;
        justify-content: start;
    }
`

export const iconsContent = styled.div`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: end;
    padding: 10px;

    .logouticon, .menuicon {
        color: ${(props) => props.theme.colors.headerFontColor};
    }

    .logouticon:hover {
        opacity: 0.9;
        cursor: pointer;
    }

    @media (min-width: 1024px) {    
        display: none;
    } 
`