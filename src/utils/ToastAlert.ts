import { toast, type ToastOptions } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

type TipoAlerta = "sucesso" | "erro" | "info";

export function ToastAlerta(mensagem: string, tipo: TipoAlerta) {
    const options: ToastOptions = {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        theme: "colored",
    };

    const toastMap: Record<TipoAlerta, (msg: string, opts?: ToastOptions) => void> = {
        sucesso: toast.success,
        erro: toast.error,
        info: toast.info,
    };

    toastMap[tipo](mensagem, options);
}
