//
//
// const Carrinho = () => {
//     const { carrinho, removerDoCarrinho, limparCarrinho } = useCarrinho();
//
//     const total = carrinho.reduce(
//         (acc, item) => acc + item.quantidade * parseFloat(item.preco.replace("R$", "").replace(",", ".")),
//         0
//     );
//
//     return (
//         <div className="max-w-4xl mx-auto p-6">
//             <h2 className="text-2xl font-bold mb-4" style={{ color: "#fa7143ff" }}>
//                 Meu Carrinho
//             </h2>
//
//             {carrinho.length === 0 ? (
//                 <p>Seu carrinho está vazio 🛒</p>
//             ) : (
//                 <>
//                     <ul className="space-y-4">
//                         {carrinho.map((item) => (
//                             <li
//                                 key={item.id}
//                                 className="flex justify-between items-center bg-white p-4 rounded-xl shadow"
//                             >
//                 <span>
//                   {item.nome} — {item.quantidade}x
//                 </span>
//                                 <button
//                                     onClick={() => removerDoCarrinho(item.id)}
//                                     className="text-red-500 hover:underline"
//                                 >
//                                     Remover
//                                 </button>
//                             </li>
//                         ))}
//                     </ul>
//
//                     <div className="mt-6 font-semibold text-lg">
//                         Total: R${total.toFixed(2).replace(".", ",")}
//                     </div>
//
//                     <button
//                         onClick={limparCarrinho}
//                         className="mt-4 px-4 py-2 bg-amber-800 text-white rounded-lg hover:bg-amber-900"
//                     >
//                         Finalizar pedido
//                     </button>
//                 </>
//             )}
//         </div>
//     );
// };
//
// export default Carrinho;
