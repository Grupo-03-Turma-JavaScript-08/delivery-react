import CardCategoria from "../components/categoria/cardcategoria/CardCategoria";

// Nome de função com a primeira letra maiúscula (por convenção React)
function ListaCategoria() {
  return (
    <div className="ml-32 flex justify-center items-center mt-10">
      <CardCategoria/>
    </div>
  );
}

export default ListaCategoria;


