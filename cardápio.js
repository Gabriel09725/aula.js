let codigo = 2
let quantidade = 1
switch (codigo){ 
    case 1:
        console.log("Produto: Pizza")
        console.log("Pedido tradicional")
        break
    
    case 2:
        console.log("Produto: Hambúrguer")
        console.log("Pedido tradicional")
        break
     
    case 3:
        console.log("Produto: Salada")
        console.log("Pedido saudável")
        break
    
    case 4:
        console.log("Produto: Refrigerante")
        break
    
    default:
        console.log("Código inválido.")

console.log(
    codigo === 4
    ?"Bebida escolhida"
    :"Alimento escolhido"
)
console.log("Quantidade:", quantidade)
    }