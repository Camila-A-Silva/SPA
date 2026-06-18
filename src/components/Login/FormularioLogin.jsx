import Button from "../Button/Button"
import styles from "./formularioLogin.module.css"
import Swal from "sweetalert2"

function Login(){

    return(
        <div className={styles.login}>
            <p>Email</p>
            <input type="email" placeholder="seuemail@exemplo.com" />
            <p>Senha</p>
            <input type="password" placeholder="Digite sua senha" />
        </div>
    )
    
}
export default Login