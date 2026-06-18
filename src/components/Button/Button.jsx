import styles from './button.module.css'
import Swal from 'sweetalert2'

function Button({type='button', text='', onClick}){

   const sweet = (texto) => {
    return(
        Swal.fire({
        title: 'Sucesso!',
        text: texto,
        icon: 'sucess',
        confirmButtonText: 'Cool'
    })
)
   }

    return(
        <button type='type' onClick={onClick} className={styles.customButton} >{text}</button>
    )
}

export default Button