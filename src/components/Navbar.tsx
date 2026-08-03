import Image from "next/image"
import ordoRealitas from "../assets/ordo_logo.webp"

import "../stylesheets/Navbar.css"
import { useRouter } from "next/navigation"

const Navbar = () => {

    const router = useRouter();
    
    return <>
        <nav>
            <Image src={ordoRealitas} alt="" height={64}/>

            <div className="menu">
                <button onClick={() => {router.push("/tabela")}}>Tabela</button>
                <button onClick={() => {router.push("/")}}>Ficha de Criatura</button>
            </div>
        </nav>


    </>

}

export default Navbar