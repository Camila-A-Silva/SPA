import styles from "./formularioCadastro.module.css"
import Button from "../Button/Button"

function Cadastro(){
    return(
        <>
        <div className={styles.cadastro}>
            <p>Nome</p>
            <input type="text" placeholder="Digite seu nome" />
            <p>Email</p>
            <input type="email" placeholder="seuemail@exemplo.com" />
            <p>Senha</p>
            <input type="password" placeholder="Digite sua senha" />
        </div>

        <Button type="submit" />
        </>
    )
}
export default Cadastro