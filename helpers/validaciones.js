// input no vacio

export const noVacio = (input) => {
    const value = input.value;

    if (!value){
        input.placeholder = "ESCRIBE TU MOMO."
        input.classList.add("error")
        return false
    }

    return true
}