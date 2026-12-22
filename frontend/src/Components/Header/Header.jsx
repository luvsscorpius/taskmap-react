import React, { useContext, useState } from 'react'
import * as H from './Styles'
import { TbLogout } from "react-icons/tb";
import { TaskContext } from '../../Context/Context';
import { IoMdMenu } from "react-icons/io";
import { IoClose } from "react-icons/io5";
import { IoHomeSharp } from "react-icons/io5";
import { AiFillQuestionCircle } from "react-icons/ai";
import { FcAbout } from "react-icons/fc";
import { FaUserCircle } from "react-icons/fa";

export const Header = () => {
  const { logoutUser } = useContext(TaskContext)

  const [open, setOpen] = useState(false)

  console.log(open)

  return (
    <H.Header>
      <H.logoContent>
        <p>TaskMap</p>
      </H.logoContent>

      <H.iconsContent>
        <IoMdMenu className='menuicon' size={32} onClick={() => setOpen(!open)} />
        <TbLogout className='logouticon' size={32} onClick={logoutUser} />
      </H.iconsContent>

      <H.nav open={open}>
        <div className="closeIcon">
          <IoClose size={32} onClick={() => setOpen(!open)} />
        </div>

        <hr />

        <ul>
          <li>
            <IoHomeSharp size={25} className="icon" />
            <a href="/">Início</a>
          </li>
          <li>
            <AiFillQuestionCircle size={25} className="icon" />
            <a href="/#">Como funciona</a>
          </li>
          <li>
            <FcAbout size={25} className="icon" />
            <a href="/sobre">Sobre o projeto</a>
          </li>
          <li>
            <FaUserCircle size={25} className="icon" />
            <a href="/login">Entrar</a>
          </li>
        </ul>
      </H.nav>
    </H.Header>
  )
}
